/*
  Every project on the site lives in this file.
  Photos and videos go in media/<project id>/ and are listed in `media`.

  To add a project, copy this template inside the [ ] below:

  {
    id: 'my-project',
    title: 'My Project Name',
    summary: 'One-line summary',
    featured: true,
    block: {
      Tools: 'Fusion 360',
    },
    cover: 'cover.png',
    media: [
      'photo1.png', 'photo2.png',
    ],
    sections: [
      { h: 'Overview', p: ['Write about the project here.'] },
    ],
    links: [
      { label: 'Video', url: 'https://...' },
    ],
  },
*/
window.PROJECTS = [
  {
    id: 'mrl-gokart',
    title: 'Go-Kart Redesign',
    summary: 'MRL Open \u2014 Mechatronics Research Laboratory, Bergen County Academies',
    featured: true,
    block: {
      Program: 'MRL Open',
      Year: '2025',
    },
    cover: 'kart-1.jpg',
    media: [
      { file: 'kart-1.jpg', caption: 'Anisa in the finished go-kart' },
      { file: 'kart-before.jpg', caption: 'The original go-kart in the MRL lab, before the redesign' },
      { file: 'kart-engine.jpg', caption: 'Engine replacement work on the original kart' },
      { file: 'kart-frame.jpg', caption: 'Working on the kart\u2019s steering linkage' },
      { file: 'kart-team.jpg', caption: 'The MRL Open team with the finished go-kart' },
    ],
    sections: [
      { h: 'Overview', p: ['Selected as one of ten freshmen to participate in Bergen County Academies\u2019 Mechatronics Research Laboratory (MRL Open), collaborating on the redesign and mechanical optimization of a go-kart. Contributed to the design and prototyping of a rear diffuser and front spoiler to enhance aerodynamic performance, alongside engine replacement, structural modifications, and hands-on fabrication. Applied principles of mechanical engineering, aerodynamics, and iterative design to address real-world engineering challenges.'] },
    ],
    links: [],
  },
  {
    id: 'robotics-robot',
    title: 'FTC DECODE Robot',
    summary: 'Titanium Knights Robotics, Team 15891 \u00b7 Sub-team: Knightmares \u00b7 2025\u201326 season',
    featured: true,
    block: {
      Team: 'Titanium Knights Robotics, 15891',
      'Sub-team': 'Knightmares',
      Role: 'CAD Designer & Build Team',
      Season: 'DECODE, 2025\u201326',
      Focus: 'Drivetrains (swerve, mecanum) and the color-sorting system',
    },
    cover: 'robot-field.jpg',
    media: [
      { file: 'robot-field.jpg', caption: 'The finished robot on the field' },
      { file: 'robot-front.jpg', caption: 'Front view: intake rollers and turret' },
      { file: 'robot-top.jpg', caption: 'The robot loaded with game elements' },
      { file: 'robot-bench.jpg', caption: 'The robot on the workbench' },
      { file: 'robot-build.jpg', caption: 'Chassis and intake during the build' },
      { file: 'robot-turret.jpg', caption: 'Turret gear and motor close-up' },
      { file: 'robot-outreach.jpg', caption: 'Outreach event at Edith Bogert School' },
    ],
    sections: [
      { h: 'Overview', p: ['DECODE is an archaeology-themed game where robots harvest \u201cartifacts\u201d (5-inch balls) from the field, sort them by color, and shoot them into their alliance\u2019s goal.'] },
      { h: 'My Work', p: ['I joined the high school-level competition as a freshman, as a CAD designer and member of the technical and build team, working across CAD, electronics, and 3D printing. I specialized in the drivetrains, swerve and mecanum, and focused on the robot\u2019s sorting system: I designed the color-sorting system that separates artifacts by color, and designed how artifacts move from the intake to the outtake, so they\u2019re ready to shoot into the goal.'] },
      { h: 'Outreach', p: ['I was the only girl on the build team in my year, which is part of why I organized outreach events to help younger kids gain more access to robotics.'] },
    ],
    links: [],
  },
  {
    id: 'bwsi',
    title: 'BWSI - Applied Engineering, AI & Future Tech Spring 2026',
    summary: 'BWSI Spring Program',
    featured: true,
    kind: 'program',
    block: {
      Program: 'BWSI',
      Term: 'Spring 2026',
    },
    media: [],
    sections: [
      { h: 'Overview', p: ['Details coming soon.'] },
    ],
    links: [],
  },
  {
    id: 'bwsi-remote-sensing',
    title: 'BWSI - Remote Sensing for Disaster Response',
    summary: 'BWSI Summer Institute',
    featured: true,
    kind: 'program',
    block: {
      Program: 'BWSI Summer Institute',
      Teams: 'Planning, Ships',
    },
    cover: 'storm-impact.mp4',
    coverClip: true,
    media: [
      { file: 'wind-maps-1.png', caption: 'Planning update: wind maps for tropical storm, strong tropical storm, and hurricane-force winds' },
      { file: 'wind-maps-2.png', caption: 'Planning update: the three wind maps, one for each type of wind' },
      { file: 'storm-impact.mp4', caption: 'Storm impact region for the model hurricane' },
      { file: 'team.jpg', caption: 'Remote Sensing for Disaster Response: Public Information, Logistics, Planning, and Operations teams' },
      { file: 'ships-team.jpg', caption: 'Ships team: Anisa Park, Ray Zhang, Ben Lao, Cleo Balaranjith, and Johannes Jangam' },
    ],
    sections: [
      { h: 'Overview', p: ['I was on two teams in this program: the Planning team and the Ships team.'] },
      { h: 'Planning Team', p: ['I created the wind maps for the model hurricane our program was simulating. I buffered each predicted storm path by wind type: tropical storm (39\u201373 mph), strong tropical storm (50\u201373 mph), and hurricane-force (74+ mph). I made three graphics, one for each type of wind, and calculated where the buffered paths overlapped, including both the overlap area and the overlap percentage.'] },
      { h: 'Ships Team', p: ['I was also a member of the Ships team, with Ray Zhang, Ben Lao, Cleo Balaranjith, and Johannes Jangam.'] },
      { h: 'What I Learned', list: [
        'Python, Git, and GitHub',
        'NumPy, pandas, and geopandas',
        'Geographic information systems (GIS) and geospatial data sources',
        'Spatial analysis and networks',
        'Feature extraction from raw data',
        'Image processing: image fundamentals, metadata, and multispectral imaging',
        'Satellite and aerial imagery analysis, from drones, airplanes, helicopters, and satellites',
        'Machine learning and image classification',
        'Web services and real-world datasets, including Civil Air Patrol data, USGS landslide assessment, and the Zanzibar Mapping Initiative',
        'Optimization and data-driven decision making',
        'Turning data into products decision makers can act on during a disaster or humanitarian response',
        'Forming research questions, hypotheses, and objectives',
      ] },
    ],
    links: [],
  },
];
