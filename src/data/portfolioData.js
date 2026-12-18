export const PROFILE = {
  name: 'Sahil Sunil Shinde',
  shortName: 'Sahil Shinde',
  monogram: 'SS.',
  roleLine: 'Computer Science student, developer and creative thinker',
  heroEyebrow: "HELLO, I'M SAHIL SHINDE",
  heroBio:
    'I enjoy exploring ideas, solving meaningful problems, and turning them into experiences that make a difference.',
  location: 'Pune, Maharashtra',
  email: 'sahilshinde352007@gmail.com',
  github: 'https://github.com/sahilss-3',
  linkedin: 'https://www.linkedin.com/in/sahilsunilshinde/',
  resumeUrl: '/Sahil_Shinde_Resume.pdf',
  portraitWebp: '/assets/sahil-portrait.webp',
  portraitFallback: '/assets/sahil-portrait.jpg',
  availabilityLabel: 'Available for Opportunities',
  stats: [
    { id: 'cgpa', value: '8.81', label: 'CGPA' },
    { id: 'degree', value: 'B.Tech CSE', label: 'MIT ADT University' },
    { id: 'grad', value: '2029', label: 'Class of 2029' },
  ],
};

export const ABOUT = {
  summary:
    'I am a B.Tech Computer Science and Engineering student at MIT ADT University, Pune, with a CGPA of 8.81. My work spans Python, HTML, FastAPI, SQL/MySQL, REST APIs, React, and Git/GitHub.',
  detail:
    'I enjoy turning practical problem statements into structured software—from independently designing and building SkillVerify across frontend and backend components to collaborating on team-based applications like CareerOS and AWSense, as well as user-centered UI/UX prototyping for TechSaathi.',
  highlights: [
    { label: 'Focus', value: 'Full-Stack Web Apps & REST APIs' },
    { label: 'Academic Standing', value: '8.81 CGPA (Sem 1: 8.71 · Sem 2: 8.91)' },
    { label: 'Approach', value: 'Clean Backend Logic + Thoughtful UI/UX' },
    { label: 'Based In', value: 'Pune, Maharashtra, India' },
  ],
};

export const EDUCATION = {
  institution: 'MIT ADT University, Pune',
  degree: 'B.Tech, Computer Science and Engineering',
  period: '2025 — 2029 (Expected Graduation: 2029)',
  cgpa: '8.81',
  semesters: [
    { label: 'Cumulative CGPA', score: '8.81' },
    { label: 'Semester 1 SGPA', score: '8.71' },
    { label: 'Semester 2 SGPA', score: '8.91' },
  ],
  coursework: [
    'Python Programming',
    'Data Structures & Algorithms',
    'Object-Oriented Programming (C++)',
    'Database Management (SQL & MySQL)',
    'Software Engineering',
    'Design Thinking & UI/UX Prototyping',
  ],
};

export const SKILL_GROUPS = [
  {
    id: 'programming',
    category: 'Programming',
    description: 'Core languages used across backend services and academic problem solving.',
    items: [
      { name: 'Python', level: 'Primary' },
      { name: 'C++', level: 'Coursework' },
    ],
  },
  {
    id: 'web',
    category: 'Web & Frontend',
    description: 'Semantic markup, responsive layouts, and component-driven interfaces.',
    items: [
      { name: 'HTML', level: 'Core' },
      { name: 'React', level: 'Projects' },
      { name: 'TypeScript', level: 'Projects' },
      { name: 'CSS', level: 'Responsive UI' },
    ],
  },
  {
    id: 'backend',
    category: 'Backend & APIs',
    description: 'Designing structured endpoints, request validation, and service integration.',
    items: [
      { name: 'FastAPI', level: 'Core' },
      { name: 'REST APIs', level: 'Core' },
    ],
  },
  {
    id: 'database',
    category: 'Database',
    description: 'Relational data modeling, querying, and lightweight local persistence.',
    items: [
      { name: 'SQL', level: 'Core' },
      { name: 'MySQL', level: 'Core' },
      { name: 'SQLite', level: 'Projects' },
    ],
  },
  {
    id: 'tools',
    category: 'Tools & Workflow',
    description: 'Version control, collaborative branching, and repository management.',
    items: [
      { name: 'Git', level: 'Core' },
      { name: 'GitHub', level: 'Core' },
    ],
  },
  {
    id: 'design',
    category: 'Design & Prototyping',
    description: 'Low-fidelity wireframes, user flows, and accessible interface systems.',
    items: [
      { name: 'Figma', level: 'Core' },
      { name: 'UI/UX Prototyping', level: 'Core' },
      { name: 'Wireframing', level: 'Design Thinking' },
    ],
  },
];

export const PROJECTS = [
  {
    id: 'awsense',
    title: 'AWSense',
    subtitle: 'Weather Station Data Reliability Platform',
    category: 'deployed',
    badge: 'Smart India Hackathon (SIH) 2026',
    roleBadge: 'Team Project · Deployed',
    featuredStyle: 'forest',
    summary:
      'An AI/ML-based weather anomaly detection system for Automatic Weather Stations (AWS). It analyses weather parameters to identify abnormal observations and potential sensor faults.',
    contribution:
      'Contributed across multiple parts of a team project focused on detecting abnormal Automatic Weather Station readings and supporting sensor-health monitoring using Python, FastAPI, SQLite, and REST APIs.',
    capabilities: [
      { id: 'anomaly', label: 'Anomaly Detection' },
      { id: 'sensor', label: 'Sensor Health' },
      { id: 'reliability', label: 'Data Reliability' },
    ],
    techStack: ['Python', 'FastAPI', 'SQL / SQLite', 'Machine Learning'],
    liveUrl: 'https://awsense.vercel.app/',
    githubUrl: 'https://github.com/sahilss-3/AWSense',
    spotlightImage: '/assets/projects/awsense-highlighted.webp',
    coverImage: '/assets/projects/awsense-dashboard.webp',
    coverAlt:
      'AWSense Command and Telemetry Control Center dashboard displaying station status, active anomalies, data reliability trend chart, and sensor health distribution',
    highlights: [
      'Weather anomaly detection across Temperature, Atmospheric Pressure, and Relative Humidity',
      'Sensor health monitoring and data reliability tracking across synoptic stations',
      'Backend powered by Python, FastAPI, SQL/SQLite, and scikit-learn anomaly detection',
    ],
    gallery: [
      {
        src: '/assets/projects/awsense-dashboard.webp',
        caption: 'Command & Telemetry Control Center — network reliability trend & sensor health distribution',
      },
      {
        src: '/assets/projects/awsense-live.webp',
        caption: 'AWSense portal sign-in & overview landing screen (awsense.vercel.app)',
      },
    ],
  },
  {
    id: 'careeros',
    title: 'CareerOS',
    subtitle: 'AI-Powered Career Companion',
    category: 'deployed',
    badge: 'Team Project · Deployed',
    roleBadge: 'Collaborative Team Project · Deployed',
    featuredStyle: 'light',
    summary:
      'An AI-powered career companion for students, combining career guidance, resume analysis, skill assessment and job recommendations.',
    contribution:
      'Collaborative team project built with a teammate—combining a React frontend with FastAPI, Python, SQLite, and integrated LLM capabilities.',
    techStack: ['React', 'FastAPI', 'Python', 'SQLite', 'LLM'],
    liveUrl: 'https://career-os-lemon-seven.vercel.app',
    githubUrl: 'https://github.com/rudra-1157/CareerOS',
    coverImage: '/assets/projects/careeros-dark.webp',
    coverAlt:
      'CareerOS dark-mode student dashboard showing onboarding steps, learning XP, skill confidence, and AI Mentor advice',
    highlights: [
      'Collaborative team build with student dashboard, AI Mentor, Coding Arena, and Skill Passport modules',
      'Resume ATS analysis, skill assessment, and job recommendations backed by FastAPI and SQLite',
      'Supports both dark-mode and light-mode dashboard themes',
    ],
    gallery: [
      {
        src: '/assets/projects/careeros-dark.webp',
        caption: 'Primary preview: CareerOS Student Dashboard (Dark Mode)',
      },
      {
        src: '/assets/projects/careeros-light.webp',
        caption: 'Secondary preview: CareerOS Student Dashboard (Light Mode)',
      },
    ],
  },
  {
    id: 'skillverify',
    title: 'SkillVerify',
    subtitle: 'AI-Powered Skill Verification & Candidate Ranking Platform',
    category: 'independent',
    badge: 'Independent Project',
    roleBadge: 'Independent Project · Full Ownership',
    isMobileShowcase: true,
    featuredStyle: 'light',
    summary:
      'An AI-powered skill verification and candidate ranking platform designed and implemented across frontend and backend components.',
    contribution:
      'Independently designed and developed the project, taking ownership across the React/TypeScript frontend UI screens and the Python FastAPI GitHub profile endpoint.',
    techStack: ['React', 'TypeScript', 'Python', 'FastAPI'],
    liveUrl: null,
    githubUrl: 'https://github.com/sahilss-3/SkillVerify',
    coverImage: '/assets/projects/skillverify-mobile.webp',
    coverAlt:
      'SkillVerify mobile dashboard inside a smartphone frame displaying SkillVerify Score, Trust Score, Readiness, coding activity chart, and technology strengths',
    highlights: [
      'Multi-step onboarding covering resume upload, GitHub connection, technical interests, and career goals',
      'FastAPI backend endpoint (/github/{username}) retrieving profile details, repository counts, and stars',
      'Includes views for AI skill analysis, coding activity charts, peer discovery, and recommendations',
    ],
    gallery: [
      {
        src: '/assets/projects/skillverify-mobile.webp',
        caption: 'SkillVerify mobile dashboard — score summary, coding activity & technology strengths',
      },
      {
        src: '/assets/skillverify/screen-1.webp',
        caption: 'Onboarding splash — SkillVerify career intelligence concept',
      },
      {
        src: '/assets/skillverify/screen-4.webp',
        caption: 'Connect GitHub step — verifying coding activity & repositories',
      },
      {
        src: '/assets/skillverify/screen-15.webp',
        caption: 'AI Skill Analysis — comparing claimed skills against repository evidence',
      },
      {
        src: '/assets/skillverify/screen-17.webp',
        caption: 'AI Recommendations — project suggestions tailored to detected skill gaps',
      },
    ],
  },
  {
    id: 'techsaathi',
    title: 'TechSaathi',
    subtitle: 'Senior-Friendly Mobile Application Concept',
    category: 'concept',
    badge: 'Design Thinking · Concept',
    roleBadge: 'Design Concept · Not Deployed',
    isMobileShowcase: true,
    featuredStyle: 'cream',
    isConceptOnly: true,
    summary:
      'A senior-friendly mobile application concept focused on accessible interfaces, readable content, simplified navigation and easier smartphone interactions.',
    contribution:
      'Contributed to UI/UX design and prototyping for readable screens, clear navigation, and simplified smartphone interactions for elderly users.',
    techStack: ['Figma', 'UI/UX', 'Wireframing', 'Accessibility'],
    liveUrl: null,
    githubUrl: null,
    materialsUrl: 'https://drive.google.com/drive/folders/1jN-dLZ8_ME4MnfPQln-7Tgsyxls8YKUv',
    coverImage: '/assets/techsaathi/screen-2.webp',
    coverAlt:
      'TechSaathi mobile UI inside a smartphone frame showing high-contrast Quick Access tiles for Banking, Bookings, Healthcare, and Calling',
    highlights: [
      'Design Thinking concept only — NOT a deployed application',
      'Covers Banking & QR payments, Bookings, Healthcare & Emergency SOS, Calling, and Tech Help',
      'Includes low-fidelity wireframes, interactive user flows, high-fidelity UI screens, and promo video',
    ],
    wireframes: [
      {
        src: '/assets/techsaathi/wireframe-1.webp',
        caption: 'Low-fidelity wireframe: Home screen with Identity card & primary tiles',
      },
      {
        src: '/assets/techsaathi/wireframe-3.webp',
        caption: 'Low-fidelity wireframe: Simplified Phone & Music layouts',
      },
      {
        src: '/assets/techsaathi/wireframe-4.webp',
        caption: 'Low-fidelity wireframe: Gallery & simplified Bank / QR layout',
      },
      {
        src: '/assets/techsaathi/wireframe-5.webp',
        caption: 'Low-fidelity wireframe: Ticket booking & Visual Memory reminders',
      },
      {
        src: '/assets/techsaathi/wireframe-6.webp',
        caption: 'Interactive Figma prototype flow connecting all 9 senior-friendly screens',
      },
    ],
    uiScreens: [
      {
        src: '/assets/techsaathi/screen-2.webp',
        caption: 'Home screen — clean 2x2 Quick Access for Banking, Bookings, Healthcare & Calling',
      },
      {
        src: '/assets/techsaathi/screen-5.webp',
        caption: 'Simplified Banking — readable balance card, Scan QR & Pay, and Quick Actions',
      },
      {
        src: '/assets/techsaathi/screen-6.webp',
        caption: 'Healthcare — Emergency SOS button, vitals summary, and medicine reminders',
      },
      {
        src: '/assets/techsaathi/screen-7.webp',
        caption: 'Calling & Communication — one-tap Quick Dial for family, doctor, and caretaker',
      },
      {
        src: '/assets/techsaathi/screen-9.webp',
        caption: 'Emergency SOS activated state — clear confirmation and trusted contact alerts',
      },
      {
        src: '/assets/techsaathi/screen-1.webp',
        caption: 'TechSaathi brand identity — "Your Digital Companion"',
      },
    ],
    promoVideo: '/assets/techsaathi/techsaathi-promo.mp4',
  },
];

export const CERTIFICATIONS = [
  {
    id: 'ms-ai-agents',
    title: 'Microsoft Applied Skills: Generate reports with AI research agents',
    issuer: 'Microsoft',
    date: 'Oct 2026',
    credentialId: 'E84F32D590B6B960',
    verifyUrl:
      'https://learn.microsoft.com/en-gb/users/sahilshinde-6067/credentials/applied-skill/generate-reports-with-ai-research-agents',
    previewImage: '/assets/certificates/ms-ai-agents.webp',
    source: 'resume',
  },
  {
    id: 'isro-geodata',
    title: 'AI/ML for Geodata Analytics',
    issuer: 'IIRS, ISRO',
    date: 'Aug 2026',
    credentialId: 'yoz5ZKwX6s',
    verifyUrl: 'https://isrolms.iirs.gov.in/mod/customcert/verify_certificate.php',
    previewImage: '/assets/certificates/isro-geodata.webp',
    source: 'resume',
  },
  {
    id: 'gemini-student',
    title: 'Gemini Certified University Student',
    issuer: 'Google for Education',
    date: 'Jun 2026',
    credentialId: null,
    verifyUrl: null,
    previewImage: '/assets/certificates/gemini-student.webp',
    source: 'resume',
  },
  {
    id: 'internforte-python',
    title: 'Python Training Certificate',
    issuer: 'InternForte',
    date: 'Jun 2026',
    credentialId: 'INTRN3930',
    verifyUrl: null,
    previewImage: '/assets/certificates/internforte-python.webp',
    source: 'resume',
  },
  {
    id: 'cisco-python',
    title: 'Python Essentials 1 & 2',
    issuer: 'Cisco Networking Academy',
    date: 'Apr 2026',
    credentialId: null,
    verifyUrl: null,
    previewImage: '/assets/certificates/cisco-python-2.webp',
    secondaryImage: '/assets/certificates/cisco-python-1.webp',
    source: 'resume',
  },
  {
    id: 'cisco-cpp',
    title: 'C++ Essentials 1 & 2',
    issuer: 'Cisco Networking Academy & OpenEDG C++ Institute',
    date: 'Sep 2026',
    credentialId: null,
    verifyUrl: null,
    previewImage: '/assets/certificates/cisco-cpp-1.webp',
    source: 'archive',
  },
  {
    id: 'tata-forage',
    title: 'GenAI Powered Data Analytics Job Simulation',
    issuer: 'Tata · Forage',
    date: 'Jul 2026',
    credentialId: 'g4oEi3iM9syXpRKPR',
    verifyUrl: null,
    previewImage: '/assets/certificates/tata-forage.webp',
    source: 'archive',
  },
  {
    id: 'deloitte-forage',
    title: 'Cyber Job Simulation',
    issuer: 'Deloitte · Forage',
    date: 'Oct 2025',
    credentialId: '6MDpuRXyEJJc9HcFG',
    verifyUrl: null,
    previewImage: '/assets/certificates/deloitte-forage.webp',
    source: 'archive',
  },
  {
    id: 'aws-bootcamp',
    title: 'Zero to AWS Certified Bootcamp',
    issuer: 'AWS Student Builder Group, MIT ADT University',
    date: '2026',
    credentialId: null,
    verifyUrl: null,
    previewImage: '/assets/certificates/aws-bootcamp.webp',
    source: 'archive',
  },
];

export const ACHIEVEMENTS = [
  {
    id: 'sih',
    title: 'Smart India Hackathon (SIH)',
    context: 'AWSense Team Project',
    description:
      'Participated in Smart India Hackathon (SIH), collaborating in a team to build AWSense for detecting abnormal Automatic Weather Station readings and supporting sensor-health monitoring.',
    previewImage: '/assets/projects/awsense-dashboard.webp',
  },
  {
    id: 'technverse',
    title: '1st Technverse Conclave – Artificial Intelligence 2026',
    context: 'MIT ADT University · Jan 2026',
    description:
      'Participated in the 1st Technverse Conclave – Artificial Intelligence 2026 at MIT ADT University and attended the session "Agentic AI for a Smarter, Adaptive, and Responsible Future".',
    previewImage: '/assets/certificates/technverse-ai.webp',
  },
];
