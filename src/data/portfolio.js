// ─────────────────────────────────────────────────────────────
// Portfolio Content — single source of truth
// Edit this file to update any text/data on the site.
// ─────────────────────────────────────────────────────────────

export const identity = {
  name: 'Prabik Raj Tripathi',
  role: 'Full-Stack Developer',
  tagline: 'I’m a developer who likes turning messy, everyday problems into tools people can actually use.',
  location: 'Coimbatore, Tamil Nadu, India',
  email: 'prabiktripathi543@gmail.com',
  phone: ['+91 6381726102', '+977 9863831003'],
  website: 'https://prabik.vercel.app',
  linkedin: 'https://linkedin.com/in/prabik',
  github: 'https://github.com/WIZZARS',
};

export const about = {
  paragraphs: [
    "Hey, I’m Prabik. I’m a computer science student and full-stack developer who enjoys taking an idea from a rough sketch to something people can use. So far, that’s meant working on an HR platform with a small team, building a clinic app with Nepal in mind, and making interview practice feel a little less intimidating.",
    "Most days I work with React, TypeScript, Python, FastAPI, and databases. I care about the details behind a feature too: what happens when a real person taps the button, what can go wrong, and whether the tool still makes sense the next day. I’m learning as I build, and I’m happiest when the work is useful to someone beyond me.",
  ],
};

export const experience = [
  {
    year: '2026',
    items: [
      {
        id: 'rbgai-pt',
        company: 'RBG.AI',
        logo: '/rbg-logo.png', // Replace with actual logo path in public folder
        role: 'Full Stack Developer',
        type: 'Part-time',
        period: 'Jul 2026 – Present',
        bullets: [
          'Hired as a part-time developer during my 3rd year of college after a successful internship.',
          'Took E-Connect HRMS from its baby steps to a fully functioning internal enterprise platform currently used by the company.',
          'Designed a salary revision history system with effective-dated salary structures.',
          'Implemented backend RBAC using a RoleChecker dependency class and modernized deployment infrastructure.',
        ],
        skills: ['React.js', 'FastAPI', 'PostgreSQL'],
        image: null,
      },
      {
        id: 'rbgai-intern',
        company: 'RBG.AI',
        logo: '/rbg-logo.png',
        role: 'Full Stack Developer Intern',
        type: 'Internship',
        period: 'Jun 2026 – Jul 2026',
        bullets: [
          'Started as an intern and was tasked with reviewing the existing code for E-Connect HRMS, which was in its very beginning phase.',
          'Built the core dashboard for the platform, which impressed the manager and led to a part-time job offer.',
        ],
        skills: ['JavaScript', 'Python'],
        image: null,
      },
    ],
  },
  {
    year: '2025',
    items: [
      {
        id: 'deloitte',
        company: 'Deloitte Australia',
        role: 'Cyber Job Simulation',
        type: 'Remote Simulation',
        period: 'Jul 2025',
        bullets: [
          'Participated in a remote job simulation focused on cybersecurity.',
          'Gained hands-on experience in threat and vulnerability management.',
          'Analyzed logs and formulated incident response strategies.',
        ],
        skills: ['Cybersecurity', 'Log Inspection', 'Incident Response'],
        image: '/deloitte.png',
      },
    ],
  },
  {
    year: '2023',
    items: [
      {
        id: 'honda',
        company: 'Honda Motorcycle Nepal',
        role: 'Accountant',
        type: 'Full-time',
        period: 'Sep 2023 – Nov 2023',
        bullets: [
          'Worked for 3 months after completing high school.',
          'Managed accounts and explored professional fields before deciding to pursue tech.',
        ],
        skills: ['Communication', 'Team Management'],
        image: null,
      },
    ],
  },
];

export const projects = [
  {
    id: 'econnect',
    title: 'E-Connect',
    subtitle: 'Internal HR Management Platform',
    org: 'RBG.AI',
    period: 'Jun 2026 – Present',
    description:
      'An internal enterprise HR platform covering employee management, attendance tracking, payroll, and a multi-step approval workflow system.',
    highlights: [
      'Sessions-array architecture supporting multiple clock-in/out periods per day with per-employee shift-based overtime calculation.',
      'Dynamic five-role approval chain (Super Admin → HR Admin → Dept. Manager → Team Lead → Employee) via a single reusable approval engine.',
      'Backend RBAC via RoleChecker dependency class; addressed VAPT-identified security vulnerabilities.',
    ],
    tech: ['Python', 'FastAPI', 'React.js', 'PostgreSQL', 'JavaScript'],
    github: 'https://github.com/WIZZARS/E-Connect',
    demo: null,
    color: '#7c6ff7',
    media: [
      { type: 'video', url: null, placeholder: 'Product Demo Video' },
      { type: 'image', url: null, placeholder: 'Dashboard Overview' },
      { type: 'image', url: null, placeholder: 'Mobile Interface' }
    ],
    caseStudy: {
      overview: 'An enterprise desktop HR management system built exclusively for scaling organizations to manage complex employee operations securely and efficiently.',
      problem: 'The organization suffered from fragmented HR processes, relying on manual attendance tracking and approval chains that were highly susceptible to human error, leading to payroll inaccuracies and significant operational delays.',
      solution: 'I architected a comprehensive internal platform using FastAPI and React.js. It provides robust shift management, an automated multi-level approval workflow, and a fully secured RBAC system to streamline HR operations.',
      results: [
        { value: 'Attendance', label: 'Flexible clock-in sessions' },
        { value: 'Approvals', label: 'Reusable role-based workflow' },
        { value: 'Access', label: 'Role-based permissions' }
      ]
    }
  },
  {
    id: 'clinicsathi',
    title: 'Clinic-Sathi',
    subtitle: 'Clinic Management App',
    org: null,
    period: 'Feb 2026 – Present',
    description:
      'A mobile application helping small private clinics in Nepal manage patients, appointments, and billing on one platform.',
    highlights: [
      'Patient record management, appointment scheduling, and billing management system.',
      'Multilingual support — English & Nepali.',
      'Currently testing the core flows; a demo build will be linked here when it is ready.',
    ],
    tech: ['React Native', 'Expo', 'TypeScript', 'Supabase', 'PostgreSQL'],
    github: null,
    demo: null,
    color: '#34d399',
    layout: 'mobile',
    media: [
      { type: 'image', url: '/clinic-sathi/Sign-in page.jpg', placeholder: 'Sign-in Page' },
      { type: 'image', url: '/clinic-sathi/patientlist.jpg', placeholder: 'Patient List' },
      { type: 'image', url: '/clinic-sathi/new_appointment.jpg', placeholder: 'New Appointment' },
      { type: 'image', url: '/clinic-sathi/appointment details.jpg', placeholder: 'Appointment Details' },
      { type: 'image', url: '/clinic-sathi/Billing.jpg', placeholder: 'Billing' }
    ],
    caseStudy: {
      overview: 'A robust mobile application aimed at digitizing patient records, appointments, and billing for small private clinics in Nepal.',
      problem: 'Small clinics predominantly rely on paper-based records, making patient history retrieval slow and appointment scheduling chaotic. Existing digital solutions are often too expensive and lack localized language support.',
      solution: 'Developed a mobile-first platform using React Native and Supabase, offering intuitive appointment scheduling, secure patient record management, and bilingual support (English & Nepali) tailored for local healthcare providers.',
      results: [
        { value: 'English + Nepali', label: 'Bilingual experience' },
        { value: 'Patients', label: 'Records in one place' },
        { value: 'Appointments', label: 'Scheduling and details' }
      ]
    }
  },
  {
    id: 'interviewiq',
    title: 'InterviewIQ',
    subtitle: 'AI Mock Interview Platform',
    org: 'Sri Ramakrishna Engineering College - MINI PROJECT 1',
    period: 'Aug 2025 – Apr 2026',
    description:
      'An AI-powered mock interview platform simulating real interviews with live behavioral coaching.',
    highlights: [
      'Groq LLaMA 3.3 70B conducts the interview, tailoring questions to the candidate\'s resume and JD, with coaching feedback after every answer.',
      'Groq Whisper Large V3 transcribes spoken answers in real time.',
      'MediaPipe Face Landmarker tracks eye contact, posture, and fidgeting live at 10 FPS in-browser via WebAssembly — no server needed.',
      'Generates a scored performance report across 6 dimensions, downloadable as PDF.',
    ],
    tech: ['React 19', 'TypeScript', 'Supabase', 'Vercel', 'Groq API', 'MediaPipe'],
    github: null,
    demo: 'https://aiinterviews.dev/',
    color: '#f59e0b',
    media: [
      { type: 'video', url: '/AI-Interviews/ai-interview.mp4', placeholder: 'Live Interview Simulation Video' },
      { type: 'image', url: '/AI-Interviews/dashboard.png', placeholder: 'Dashboard' },
      { type: 'image', url: '/AI-Interviews/session_report.png', placeholder: 'Session Report' },
      { type: 'image', url: '/AI-Interviews/pastsession.png', placeholder: 'Past Sessions' }
    ],
    caseStudy: {
      overview: 'An AI-powered mock interview platform simulating real interviews with live behavioral coaching.',
      problem: 'Students often struggle with technical interviews due to a lack of realistic practice environments and actionable feedback on their body language, eye contact, and communication skills.',
      solution: 'Built a real-time, browser-based AI platform utilizing Groq LLaMA 3.3 for conversational AI, Whisper for voice transcription, and MediaPipe for live face and posture tracking via WebAssembly.',
      results: [
        { value: 'Practice', label: 'Resume-aware interviews' },
        { value: 'Coaching', label: 'Feedback after answers' },
        { value: 'Review', label: 'Session report to revisit' }
      ]
    }
  },
  {
    id: 'portfolio-v1',
    title: 'Portfolio Website v1',
    subtitle: 'Personal Portfolio',
    org: null,
    period: 'Jun 2025',
    description:
      'First personal portfolio site, built with HTML, CSS, and JavaScript.',
    highlights: [
      'Vanilla HTML/CSS/JS with no framework — a solid foundation for learning the fundamentals.',
    ],
    tech: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/WIZZARS/my-portfolio',
    demo: 'https://wizzars.github.io/my-portfolio',
    color: '#f472b6',
    media: [
      { type: 'video', url: null, placeholder: 'Portfolio Navigation Video' },
      { type: 'image', url: null, placeholder: 'Dark Theme' },
      { type: 'image', url: null, placeholder: 'Light Theme' }
    ],
    caseStudy: {
      overview: 'My first personal portfolio site, built entirely from scratch without frameworks to establish a strong foundation in core web technologies.',
      problem: 'I needed a digital presence to showcase my early projects but wanted to deeply understand DOM manipulation, CSS layouts, and vanilla JavaScript before relying on abstractions like React.',
      solution: 'Designed and developed a responsive, interactive portfolio using only HTML5, CSS3, and JavaScript, focusing on semantic markup, accessible design, and performant animations.',
      results: [
        { value: '0', label: 'FRAMEWORKS' },
        { value: '100', label: 'PERFORMANCE' },
        { value: '1st', label: 'ITERATION' }
      ]
    }
  },
];

export const skills = [
  {
    category: 'Frontend',
    items: ['React.js', 'React Native', 'HTML', 'CSS', 'JavaScript', 'TypeScript'],
  },
  {
    category: 'Backend',
    items: ['FastAPI', 'Python', 'Java', 'C', 'MongoDB', 'PostgreSQL', 'Supabase'],
  },
  {
    category: 'Security',
    items: [
      'Web Security',
      'Log Inspection',
      'Computer Networking',
      'Threat & Vulnerability Management',
      'Incident Response',
      'Microsoft Copilot',
    ],
  },
  {
    category: 'Other',
    items: [
      'Mobile App Development',
      'CRM',
      'Teamwork',
      'Time Management',
      'Customer Service',
      'Communication',
    ],
  },
];

export const certifications = [
  {
    name: 'Programming Fundamentals using Python — Part 1 & Part 2',
    issuer: 'Infosys Springboard',
    date: 'Mar 2026',
  },
  {
    name: 'Machine Learning with Python',
    issuer: 'IBM',
    date: 'Mar 2026',
  },
  {
    name: 'Java Programming Fundamentals',
    issuer: 'Infosys Springboard',
    date: 'Mar 2026',
  },
  {
    name: 'Deloitte Australia — Cyber Job Simulation',
    issuer: 'Forage',
    date: 'Jul 2025',
  },
  {
    name: 'Career Essentials in Cybersecurity',
    issuer: 'Microsoft & LinkedIn',
    date: 'Apr 2025',
  },
  {
    name: 'Cybersecurity Foundations',
    issuer: 'LinkedIn',
    date: 'Apr 2025',
  },
  {
    name: 'Cybersecurity Awareness: Cybersecurity Terminology',
    issuer: 'LinkedIn',
    date: 'Apr 2025',
  },
  {
    name: 'The Cybersecurity Threat Landscape',
    issuer: 'LinkedIn',
    date: 'Apr 2025',
  },
  {
    name: 'Microsoft Security Copilot (2024)',
    issuer: 'LinkedIn',
    date: 'Apr 2025',
  },
];

export const education = [
  {
    id: 'srec',
    institution: 'Sri Ramakrishna Engineering College',
    degree: 'Bachelor of Engineering (BE)',
    field: 'Computer Science and Engineering',
    period: 'Sep 2024 – Sep 2028',
    location: 'Coimbatore, Tamil Nadu, India',
  },
  {
    id: 'xavier',
    institution: "St. Xavier's School, Jawalakhel",
    degree: 'High School Diploma',
    field: 'Science',
    period: 'Apr 2011 – Aug 2023',
    location: 'Nepal',
  },
];
