const BASE_URL = import.meta.env.BASE_URL;

export const ASSETS = {
  zaneVideo: `${BASE_URL}zane.mp4`,
  zaneLogo: `${BASE_URL}zane_logo.png`,
  profilePic: `${BASE_URL}me.jpg`,
};

export const PROFILE = {
  name: 'Kimie Lorine P. Escamos',
  shortName: 'Kimie',
  subtitle: 'BS Information Technology | Asia Pacific College',
  role: 'IT Student • Developer • Digital Artist',
  brandTagline: 'Where technology meets creativity.',
  heroIntro:
    'I enjoy bringing ideas to life through technology and creativity. From building web applications and exploring cloud technologies to designing interfaces and creating digital illustrations, I like working on projects that combine problem-solving with imagination.',
  tagline:
    'I explore different ways to turn ideas into something people can interact with, whether through software, technology, interface design, or digital art.',
  bio: "I'm an Information Technology student at Asia Pacific College who enjoys both the technical and creative sides of building things. Whether I'm developing web applications, configuring cloud infrastructure, working with databases, wiring Arduino hardware, or illustrating characters and animating in 3D, I love turning ideas into interactive experiences.",
  birthday: 'January 31, 2006',
  gender: 'Female',
  location: 'North Signal Village, Taguig City, 1630',
  phone: '+639982693588',
  email: 'kimielorineescamos@gmail.com',
  emailComposeUrl:
    'https://mail.google.com/mail/?view=cm&fs=1&to=kimielorineescamos@gmail.com',
  messengerUrl: 'https://m.me/kimielorinepornesescamos',
  linkedinUrl: 'https://www.linkedin.com/in/kimie-lorine-e-15973828b/',
  musicUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ&list=RDdQw4w9WgXcQ',
  githubUsername: 'realclasslassie',
  githubUrl: 'https://github.com/realclasslassie',
};

export const ZANE_CHAT_OPTIONS = [
  {
    id: 'greeting',
    question: 'What can I do here?',
    reply:
      '"You look familiar... No matter, I\'m very pleased you\'re here! Feel free to explore Kimie\'s projects, digital art, and creative experiments below!"',
  },
  {
    id: 'whoAreYou',
    question: 'Who are you?',
    reply:
      '"Pleased to meet you! My name is Zane Fender, I am actually my author\'s persona. My job here is to assist you, kind user."',
  },
  {
    id: 'aboutAuthor',
    question: 'Tell me about Kimie!',
    reply:
      '"That\'s Kimie for you! :3 She\'s an IT student at Asia Pacific College who loves blending code with art—she builds web & cloud apps, wires Arduino circuits, animates in 3D, and even won an award for NAMRIA\'s official mascot!"',
  },
];

export const EDUCATION = [
  {
    id: 'apc',
    school: 'Asia Pacific College',
    program: 'Bachelor of Science in Information Technology (IT251)',
    period: 'Present • College',
    location: 'Makati City, Metro Manila',
    honors: [
      'Software & Cloud Computing',
      'Databases & OutSystems',
      'Embedded Systems & Research',
    ],
  },
  {
    id: 'tcms',
    school: 'Thy Covenant Montessori School',
    program: 'Senior High School',
    period: '2022 – 2024',
    location: 'Phase 2, AFPOVAI, Taguig, 1630 Metro Manila',
    honors: [
      'GPA: 3.7',
      'Top 4 in 1st Semester',
      'Best in Organization & Management Class',
    ],
  },
];

export const EXPERIENCE = [
  {
    id: 'namria',
    company: 'NAMRIA',
    badgePrimary: 'OJT / Intern',
    badgeAward: '🏆 Awarded',
    role: 'Graphic Designer & Illustrator',
    bullets: [
      "Designed and illustrated NAMRIA's official mascot character.",
      'Received formal recognition and award for outstanding mascot design contribution.',
    ],
  },
  {
    id: 'creative-achievements',
    company: 'Multimedia, 3D & Illustration Highlights',
    badgePrimary: 'Creative Works',
    badgeAward: null,
    role: 'Character Artist, Animator & Video Editor',
    bullets: [
      'Completed character concept design commissions, earning strong client trust and positive feedback.',
      'Animated virtual characters in Roblox Studio and built 3D character rigs in Blender.',
      'Led a team in editing a dance production video and co-produced a short film advocating gender equality.',
    ],
  },
];

export const SKILLS = [
  {
    id: 'technical',
    title: 'Development, Cloud & Hardware',
    items: [
      'Java, Python & JavaScript',
      'React, HTML & CSS',
      'Microsoft Azure & AWS',
      'MySQL & Oracle SQL',
      'OutSystems 11',
      'Arduino & Hardware Prototyping',
      'Quantitative Research',
    ],
  },
  {
    id: 'creative',
    title: 'UI/UX, Digital Art & 3D',
    items: [
      'UI/UX Design & Prototyping',
      'Digital Illustration & Character Design',
      'Graphic Design & Color Theory',
      'Blender 3D Rigging',
      'Roblox Studio Animation',
      'Canva & CapCut',
    ],
  },
  {
    id: 'soft',
    title: 'How I Work',
    items: [
      'Visual Storytelling',
      'Attention to Detail',
      'Adaptability',
      'Time Management',
      'Collaboration & Communication',
      'Patience',
    ],
  },
];

export const PROJECTS = [
  {
    id: 'kimie-portfolio',
    title: 'Personal Developer Portfolio',
    category: 'Software & Cloud',
    subtitle: 'WebProg Midterm SPA • React + Vite + Tailwind CSS',
    summary:
      'A personal creative and technical portfolio showcasing my journey in IT alongside an interactive visual-novel style virtual assistant.',
    details:
      'Built with React, Vite, and Tailwind CSS featuring persistent dark/light mode, category filtering, keyword search, interactive project modals, and GitHub Pages deployment.',
    tags: ['WebProg', 'React', 'Vite', 'Tailwind CSS', 'UI/UX Design'],
    highlights: [
      'Visual-novel style Zane Fender assistant with interactive dialogue choices',
      'Multi-hue crimson and black dark mode + full light mode support',
      'Dynamic project filtering across software, cloud, hardware, and research',
    ],
    repoUrl: 'https://github.com/realclasslassie/KimiePortfolio',
  },
  {
    id: 'disaster-relief-portal',
    title: 'Disaster Relief Portal & Azure Infrastructure',
    category: 'Software & Cloud',
    subtitle: 'Full-Stack Web & Microsoft Azure Cloud Deployment',
    summary:
      'Web application for disaster preparedness and relief operations allowing users to download emergency guides and upload field damage photos to Azure Blob Storage.',
    details:
      'Engineered with Node.js, Express, and Multer, backed by full Microsoft Azure cloud infrastructure including Resource Groups, Storage Accounts, private Blob containers, SAS URLs, lifecycle management rules, and Azure App Service deployment.',
    tags: ['Node.js', 'Express', 'Multer', 'Azure App Service', 'Azure Blob Storage'],
    highlights: [
      'Configured Azure Resource Group, Storage Account, Blob containers, and SAS permissions',
      'Implemented automated storage lifecycle rules and secure environment variables',
      'Enabled emergency guide downloads and field damage photo uploads via Multer',
    ],
    repoUrl: 'https://github.com/realclasslassie',
  },
  {
    id: 'zanes-desk',
    title: "Zane's Desk — Interactive Character Website",
    category: 'Software & Cloud',
    subtitle: 'Character-Driven Web Experience',
    summary:
      'Personal website featuring Zane as a virtual character with interactive dialogue choices and a custom dark-themed interface.',
    details:
      'Designed around an engaging, character-centered user experience with structured dialogue prompts, responsive layout grids, and custom dark visual styling.',
    tags: ['HTML', 'CSS', 'Bootstrap', 'JavaScript'],
    highlights: [
      'Interactive virtual character dialogue experience',
      'Custom dark-themed visual interface built with HTML, CSS, Bootstrap & JS',
    ],
    repoUrl: 'https://github.com/realclasslassie',
  },
  {
    id: 'zane-ai',
    title: 'Zane AI — Character Productivity App',
    category: 'Software & Cloud',
    subtitle: 'USERDES Prototype • AI-Inspired Productivity Companion',
    summary:
      'An AI-inspired productivity application designed to help users organize thoughts, tasks, notes, and reminders through an interactive character companion.',
    details:
      'Inspired by tools like Character.AI and Replika, combining task/note organization with character customization, custom themes, and interactive UI elements.',
    tags: ['USERDES', 'Application Development', 'UI/UX Design', 'Interactive Design'],
    highlights: [
      'Combines notes, tasks, and reminders with an interactive character companion',
      'Features character customization, theme switching, and conversational flows',
    ],
    repoUrl: 'https://github.com/realclasslassie',
  },
  {
    id: 'aws-vpc-lab',
    title: 'AWS VPC Network Infrastructure Lab',
    category: 'Software & Cloud',
    subtitle: 'Cloud Networking & Security Architecture',
    summary:
      'Configured a multi-tier AWS cloud network environment with isolated public and private subnets, NAT Gateway routing, and Bastion Host access.',
    details:
      'Built a Virtual Private Cloud (VPC) spanning Availability Zones with public and private subnets, NAT Gateway, EC2 Web Server instance, Bastion Host, and layered Security Groups.',
    tags: ['AWS VPC', 'EC2', 'Subnets & NAT Gateway', 'Security Groups'],
    highlights: [
      'Architected public and private subnets across Availability Zones',
      'Secured EC2 Web Server access via Bastion Host, NAT Gateway, and Security Groups',
    ],
    repoUrl: null,
  },
  {
    id: 'cup-of-dan-outsystems',
    title: 'Cup of Dan — Cafe Inventory App',
    category: 'OutSystems',
    subtitle: 'OutSystems 11 Database-Driven Application',
    summary:
      'A database-driven cafe inventory management application built in OutSystems 11 with structured database entities and stock tracking workflows.',
    details:
      'Developed reactive screens, relational data entities, stock-status filtering, and item history logs using OutSystems 11.',
    tags: ['OutSystems 11', 'Low-Code', 'Database Entities'],
    highlights: [
      'Designed database entities and reactive CRUD workflows in OutSystems 11',
      'Implemented stock-status filtering and detailed item history logs',
    ],
    repoUrl: null,
  },
  {
    id: 'employee-dashboard-outsystems',
    title: 'Employee Dashboard — Management App',
    category: 'OutSystems',
    subtitle: 'OutSystems 11 Low-Code Application',
    summary:
      'An employee management web application built in OutSystems 11 featuring an interactive employee dashboard and structured data workflows.',
    details:
      'Built an organized management interface in OutSystems 11 for viewing employee records, metrics, and related operational data.',
    tags: ['OutSystems 11', 'Low-Code', 'Dashboard UI'],
    highlights: [
      'Interactive employee overview dashboard with structured data records',
      'Streamlined low-code workflows for managing employee information',
    ],
    repoUrl: null,
  },
  {
    id: 'puregold-sql-database',
    title: 'Puregold Price Club Inc. — Relational Database',
    category: 'SQL',
    subtitle: '3NF Database Schema, ERD & SQL DDL/DML Suite',
    summary:
      'Designed a Third Normal Form (3NF) relational database schema, Entity-Relationship Diagram (ERD), and SQL query suite.',
    details:
      'Modeled normalized entities, primary/foreign key constraints, and SQL DDL/DML scripts in MySQL Workbench & Oracle SQL to ensure data integrity and structured reporting.',
    tags: ['MySQL & Oracle SQL', 'MySQL Workbench', 'ERD & 3NF'],
    highlights: [
      'Normalized database structure up to Third Normal Form (3NF)',
      'Complete Entity-Relationship Diagram (ERD) and SQL DDL/DML script suite',
    ],
    repoUrl: null,
  },
  {
    id: 'arduino-dc-motor',
    title: 'Arduino DC Motor Controller & Embedded Labs',
    category: 'Embedded',
    subtitle: 'Arduino C/C++ • PWM Motor Speed Control',
    summary:
      'Arduino-based DC motor control prototype using a potentiometer, motor driver connections, and PWM signals to regulate motor speed.',
    details:
      'Developed in Arduino C/C++ integrating analog potentiometer readings, digital output pins, motor driver wiring, and Pulse Width Modulation (PWM) speed control across embedded hardware exercises.',
    tags: ['Arduino C/C++', 'PWM Control', 'Motor Driver', 'Hardware Prototyping'],
    highlights: [
      'Real-time DC motor speed control via analog potentiometer and PWM output',
      'Hands-on circuit wiring with motor drivers, digital/analog pins, and sensors',
    ],
    repoUrl: null,
  },
  {
    id: 'ac-energy-research',
    title: 'Air-Conditioning Energy Consumption Research',
    category: 'Research',
    subtitle: 'Quantitative Research • Asia Pacific College (July 2025–June 2026)',
    summary:
      'Analysis of Historical Energy Consumption Patterns of Air-Conditioning Units in Selected Floors in Asia Pacific College.',
    details:
      'Quantitative, non-experimental, descriptive-comparative research examining historical air-conditioning energy consumption across selected campus floors, analyzing hourly, daily, and monthly temporal consumption trends.',
    tags: ['Quantitative Research', 'Temporal Analysis', 'Python & Data Analysis'],
    highlights: [
      'Analyzed hourly, daily, and monthly AC energy trends from July 2025 to June 2026',
      'Conducted descriptive-comparative analysis across selected APC building floors',
    ],
    repoUrl: null,
  },
];

export const CREATIVE_WORKS = [
  {
    id: 'namria-mascot-creative',
    title: 'NAMRIA Official Mascot Character',
    category: '🏆 Awarded Illustration',
    subtitle: 'OJT / Internship • Official Agency Mascot',
    summary:
      "Designed and illustrated NAMRIA's official mascot character during my internship, earning formal recognition and an award.",
    details:
      'Created original character concept art, color studies, and final mascot illustrations adopted by NAMRIA, receiving an official award for outstanding creative contribution.',
    tags: ['Character Design', 'Digital Illustration', 'Color Theory'],
    highlights: [
      "Adopted as NAMRIA's official mascot character",
      'Awarded formal recognition for outstanding mascot design contribution',
    ],
    repoUrl: 'https://www.linkedin.com/in/kimie-lorine-e-15973828b/',
  },
  {
    id: 'ui-ux-design-creative',
    title: 'UI/UX & Character-Centered Interface Design',
    category: 'UI/UX Design',
    subtitle: 'Mobile-First Concepts & Interactive Layouts',
    summary:
      'Interface design, layout planning, mobile-first application concepts, and character-centered interactive user experiences.',
    details:
      'Focused on clear visual hierarchy, responsive grid systems, and expressive character-driven interfaces across web and mobile prototypes.',
    tags: ['UI/UX Design', 'Mobile-First', 'Wireframing & Prototyping'],
    highlights: [
      'Mobile-first application layouts and accessible contrast systems',
      'Character-centered interface concepts blending visual storytelling with usability',
    ],
    repoUrl: null,
  },
  {
    id: 'digital-art-graphic-design',
    title: 'Digital Art, Character Commissions & Graphic Design',
    category: 'Illustration & Design',
    subtitle: '2D Character Art & Visual Compositions',
    summary:
      'Original digital drawings, commissioned character concept art, 2D pixel art, and creative graphic design compositions.',
    details:
      'Produced original character designs, commissioned concept pieces, presentation templates, and cohesive visual layouts applying color theory and composition.',
    tags: ['Digital Illustration', '2D Pixel Art', 'Graphic Design', 'Canva'],
    highlights: [
      'Delivered commissioned character concept designs with strong client feedback',
      'Created cohesive graphic layouts, templates, and digital character illustrations',
    ],
    repoUrl: null,
  },
  {
    id: 'roblox-studio-animation',
    title: 'Roblox Studio Character Animation',
    category: '3D / Animation',
    subtitle: 'Virtual Character Motion & Scene Animation',
    summary:
      'Character animation and expressive motion sequences created inside Roblox Studio.',
    details:
      'Animated virtual character rigs, keyframe poses, and smooth action sequences using Roblox Studio animation tools.',
    tags: ['Roblox Studio', 'Character Animation', 'Keyframe Posing'],
    highlights: [
      'Animated virtual characters with expressive posing and smooth timing',
      'Experienced with Roblox Studio animation workflows and scene staging',
    ],
    repoUrl: null,
  },
  {
    id: 'blender-3d-rigging',
    title: 'Blender 3D Character Rigging',
    category: '3D / Animation',
    subtitle: 'Armature Setup & Animation Preparation',
    summary:
      '3D character rigging and skeletal structure setup in Blender to prepare models for animation.',
    details:
      'Constructed character armatures, joint hierarchies, and animation-ready rig controls in Blender.',
    tags: ['Blender 3D', '3D Rigging', 'Character Structures'],
    highlights: [
      'Built clean 3D character bone structures and joint hierarchies in Blender',
      'Prepared 3D character models for smooth posing and animation',
    ],
    repoUrl: null,
  },
];