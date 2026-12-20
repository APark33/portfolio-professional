/* LiDAR point-cloud hero — Anisa's own interactive top section.
   A rover and a building wall as 3D points, projected on a 2D canvas.
   Drag to rotate, move the mouse to scatter points, click for a scan pulse. */
(function () {
  'use strict';
  var canvas = document.getElementById('lidar-canvas');
  if (!canvas || !canvas.getContext) return;
  var ctx = canvas.getContext('2d');
  var status = document.getElementById('lidar-status');
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Build the point cloud ---------- */
  var pts = [];
  function add(x, y, z) { pts.push({ x: x, y: y, z: z, ox: 0, oy: 0, b: 0 }); }
  function box(cx, cy, cz, w, h, d, step) {
    for (var x = -w / 2; x <= w / 2; x += step) for (var y = -h / 2; y <= h / 2; y += step) {
      add(cx + x, cy + y, cz - d / 2); add(cx + x, cy + y, cz + d / 2);
    }
    for (var x2 = -w / 2; x2 <= w / 2; x2 += step) for (var z = -d / 2; z <= d / 2; z += step) {
      add(cx + x2, cy - h / 2, cz + z); add(cx + x2, cy + h / 2, cz + z);
    }
    for (var y2 = -h / 2; y2 <= h / 2; y2 += step) for (var z2 = -d / 2; z2 <= d / 2; z2 += step) {
      add(cx - w / 2, cy + y2, cz + z2); add(cx + w / 2, cy + y2, cz + z2);
    }
  }
  function wheel(cx, cy, cz) {
    for (var a = 0; a < Math.PI * 2; a += 0.35) {
      add(cx + Math.cos(a) * 0.26, cy + Math.sin(a) * 0.26, cz);
      add(cx + Math.cos(a) * 0.13, cy + Math.sin(a) * 0.13, cz);
    }
    add(cx, cy, cz);
  }
  // Ground plane
  for (var gx = -3.2; gx <= 3.2; gx += 0.22) for (var gz = -2.6; gz <= 2.6; gz += 0.22) {
    if (Math.random() < 0.55) add(gx, 0, gz);
  }
  // Building wall behind (the thing being scanned), with a window gap
  for (var wx = -3.0; wx <= 0.4; wx += 0.17) for (var wy = 0; wy <= 2.3; wy += 0.17) {
    if (wx > -1.9 && wx < -1.0 && wy > 1.0 && wy < 1.8) continue; // window
    add(wx, wy, -2.0);
  }
  // Second, nearer block on the right
  box(2.1, 0.65, -1.2, 1.1, 1.3, 1.1, 0.18);
  // Rover: body, mast, sensor head, wheels
  box(0.3, 0.55, 0.4, 1.5, 0.45, 0.95, 0.15);
  box(0.3, 1.05, 0.4, 0.12, 0.6, 0.12, 0.09);
  box(0.3, 1.45, 0.4, 0.34, 0.18, 0.34, 0.09);
  wheel(-0.25, 0.26, 0.92); wheel(0.85, 0.26, 0.92);
  wheel(-0.25, 0.26, -0.12); wheel(0.85, 0.26, -0.12);

  // Colour by height, in her palette: Night low, through Turtle and
  // Lilac, to Hot Pink at the top
  var stops = [[22, 53, 80], [184, 182, 93], [200, 187, 216], [240, 150, 173]];
  function colour(y, bright) {
    var t = Math.max(0, Math.min(1, y / 2.3));
    var seg = t * (stops.length - 1), i = Math.min(stops.length - 2, Math.floor(seg)), f = seg - i;
    var r = Math.round(stops[i][0] + (stops[i + 1][0] - stops[i][0]) * f);
    var g = Math.round(stops[i][1] + (stops[i + 1][1] - stops[i][1]) * f);
    var b = Math.round(stops[i][2] + (stops[i + 1][2] - stops[i][2]) * f);
    var a = 0.6 + 0.4 * bright;
    return 'rgba(' + r + ',' + g + ',' + b + ',' + a.toFixed(2) + ')';
  }

  /* ---------- View / interaction state ---------- */
  var yaw = -0.6, pitch = 0.38, tYaw = yaw, tPitch = pitch;
  var dragging = false, lastX = 0, lastY = 0;
  var mouse = { x: -9999, y: -9999 };
  var sweep = 0, pulse = -1, W = 0, H = 0, raf = 0, running = true;

  function resize() {
    var dpr = Math.min(devicePixelRatio || 1, 2);
    W = canvas.clientWidth; H = canvas.clientHeight;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  addEventListener('resize', resize);

  canvas.addEventListener('pointerdown', function (e) {
    dragging = true; lastX = e.clientX; lastY = e.clientY;
    pulse = 0; canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener('pointermove', function (e) {
    var r = canvas.getBoundingClientRect();
    mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
    if (dragging) {
      tYaw += (e.clientX - lastX) * 0.008;
      tPitch = Math.max(-0.1, Math.min(1.1, tPitch + (e.clientY - lastY) * 0.005));
      lastX = e.clientX; lastY = e.clientY;
    }
  });
  function endDrag() { dragging = false; }
  canvas.addEventListener('pointerup', endDrag);
  canvas.addEventListener('pointercancel', endDrag);
  canvas.addEventListener('pointerleave', function () { mouse.x = -9999; mouse.y = -9999; endDrag(); });

  /* ---------- Draw ---------- */
  function draw() {
    ctx.fillStyle = '#bcd7db'; ctx.fillRect(0, 0, W, H);
    if (!dragging && !reduce) tYaw += 0.0016; // slow idle rotation
    yaw += (tYaw - yaw) * 0.08; pitch += (tPitch - pitch) * 0.08;
    sweep = (sweep + 0.021) % (Math.PI * 2);
    if (pulse >= 0) { pulse += 0.045; if (pulse > 1.6) pulse = -1; }

    var cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
    var scale = Math.min(W, H) * 0.34, cx = W / 2, cz = H * 0.58, f = 5.2;
    var sensorAz = Math.atan2(0.4 - 0, 0.4 - 0); // rover head is the scan origin in model space

    // Sensor sweep line on the ground
    ctx.strokeStyle = 'rgba(22,53,80,0.35)'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(cx, cz - scale * 1.35);
    ctx.lineTo(cx + Math.cos(sweep) * scale * 2.6, cz + Math.sin(sweep) * scale * 0.9);
    ctx.stroke();

    for (var i = 0; i < pts.length; i++) {
      var p = pts[i];
      var x = p.x * cy - p.z * sy, z = p.x * sy + p.z * cy;
      var y = p.y * cp - z * sp; z = p.y * sp + z * cp;
      var s = f / (f + z + 3.4);
      var sx = cx + x * scale * s, syy = cz - y * scale * s;

      // Brighten when the sweep passes this point's angle around the rover head
      var az = Math.atan2(p.z - 0.4, p.x - 0.3);
      var d = Math.abs(((az - sweep) % (Math.PI * 2) + Math.PI * 3) % (Math.PI * 2) - Math.PI);
      var bright = Math.max(0, 1 - d * 2.2);
      // Click pulse: a ring expanding from the centre
      if (pulse >= 0) {
        var dist = Math.hypot(sx - cx, syy - (cz - scale * 0.5)) / (scale * 3);
        bright = Math.max(bright, Math.max(0, 1 - Math.abs(dist - pulse) * 5) * 0.9);
      }
      p.b += (bright - p.b) * 0.12;

      // Mouse scatter: points near the cursor drift away, then spring back
      var mdx = sx + p.ox - mouse.x, mdy = syy + p.oy - mouse.y;
      var md = Math.hypot(mdx, mdy);
      if (md < 70 && md > 0.01) { p.ox += (mdx / md) * (70 - md) * 0.06; p.oy += (mdy / md) * (70 - md) * 0.06; }
      p.ox *= 0.90; p.oy *= 0.90;

      var rad = Math.max(1.2, 2.7 * s * (0.75 + p.b * 0.55));
      ctx.fillStyle = colour(p.y, 0.25 + p.b * 0.75);
      ctx.beginPath(); ctx.arc(sx + p.ox, syy + p.oy, rad, 0, Math.PI * 2); ctx.fill();
    }
    if (status) {
      var deg = String(Math.round(sweep * 180 / Math.PI)).padStart(3, '0');
      status.textContent = 'LiDAR point cloud \u00B7 ' + pts.length.toLocaleString('en-US') + ' points \u00B7 sweep ' + deg + '\u00B0';
    }
    if (running && !reduce) raf = requestAnimationFrame(draw);
  }
  // Pause when the hero is off screen
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) {
      var on = es[0].isIntersecting;
      if (on && !running) { running = true; raf = requestAnimationFrame(draw); }
      if (!on) { running = false; cancelAnimationFrame(raf); }
    }, { threshold: 0.05 }).observe(canvas);
  }
  draw();
  if (reduce) draw(); // one static frame
})();
