/**
 * Comprehensive verified portfolio data for Amruth CK
 */
const portfolioData = {
  profile: {
    name: 'Amruth CK',
    title: 'AI/ML Student & Software Developer',
    headline: "Building practical software systems and exploring intelligent technologies to solve real-world problems.",
    bio: "AI/ML undergraduate with a 7.74/10 CGPA, focused on full-stack software engineering, AI-assisted applications, and constraint-based problem solving. Built projects spanning agentic AI workflows, campus platforms, business automation, scheduling optimization, and geospatial evidence systems. Currently strengthening foundations in Machine Learning and Deep Learning while continuing to build projects across AI, web development, and software engineering.",
    currentLearning: 'Machine Learning · Deep Learning',
    learningDescription: 'Active study track focused on foundational math, model architectures, and deep neural paradigms.',
    stats: {
      cgpa: 7.74,
      totalCgpaScale: 10.0,
      activeProjects: 5,
      certificationsCount: 9,
      degree: 'B.Tech in Artificial Intelligence & Machine Learning',
      institution: 'Yenepoya Institute of Technology',
      graduationYear: 2028,
      startYear: 2024
    },
    socialLinks: {
      github: 'https://github.com/amruthck177',
      linkedin: 'https://www.linkedin.com/in/amruthck22',
      leetcode: 'https://leetcode.com/u/AMRUTHCK/',
      email: 'amruthck123@gmail.com'
    }
  },

  projects: [
    {
      id: 'agentflow',
      slug: 'agentflow-ai',
      order: 1,
      title: 'AgentFlow AI',
      tag: 'Agentic AI · Full Stack',
      status: 'Completed',
      version: 'v1.0',
      isFeatured: true,
      summary: 'A visual agentic workflow platform that converts natural-language instructions into executable workflows. Orchestrates complex multi-agent execution graphs, automated task partitioning, and real-time state synchronization.',
      problem: 'Building autonomous multi-agent pipelines typically requires writing fragile boilerplate glue code and complex state persistence machines that non-technical users cannot audit or modify.',
      solution: 'Engineered a visual node canvas that dynamically maps LLM reasoning steps into executable LangGraph state machines with Redis message queues and WebSocket streaming.',
      techStack: [
        'JavaScript / TypeScript',
        'React',
        'Node.js',
        'LangChain / LangGraph',
        'MongoDB',
        'Redis',
        'Socket.IO'
      ],
      githubUrl: 'https://github.com/amruthck177/agentflow_ai',
      demoUrl: null,
      architecture: {
        steps: [
          'Natural Language Prompt Input',
          'Task Decomposition & Graph Planning',
          'Multi-Agent Execution Pipeline',
          'Real-time WebSocket State Sync'
        ]
      }
    },
    {
      id: 'campusredressal',
      slug: 'campus-redressal',
      order: 2,
      title: 'CampusRedressal',
      tag: 'Full Stack · Campus Platform',
      status: 'Production',
      version: 'v1.0',
      isFeatured: false,
      summary: 'A role-based campus grievance management platform for submitting, tracking, managing, and resolving campus issues with verified escalation flows.',
      problem: 'Campus issues and physical grievance submissions were unorganized, lack traceable ticketing, and suffer from delayed accountability between students and administration.',
      solution: 'Created an authenticated role-based system with administrative audit trails, SLA escalation queues, and real-time status notifications.',
      techStack: [
        'JavaScript',
        'React',
        'Node.js',
        'Express',
        'MongoDB',
        'JWT'
      ],
      githubUrl: 'https://github.com/amruthck177/CampusRedressal',
      demoUrl: null,
      architecture: {
        steps: [
          'Student Grievance Lodging',
          'Departmental Triaging & SLA Assignment',
          'Admin Role Escalation',
          'Resolution & Feedback Loop'
        ]
      }
    },
    {
      id: 'tradedesk',
      slug: 'trade-desk',
      order: 3,
      title: 'TradeDesk',
      tag: 'AI-Assisted · Full Stack',
      status: 'Active',
      version: 'v1.0',
      isFeatured: false,
      summary: 'An AI-assisted field operations platform supporting voice-driven data capture, automated estimates and invoicing, customer management, and technician service tracking.',
      problem: 'Field service technicians lose billable hours manually drafting job tickets and calculating estimates while working on-site.',
      solution: 'Implemented voice-guided capture pipelines that convert technician audio memos into structured work orders, itemized invoices, and customer updates.',
      techStack: [
        'JavaScript',
        'React',
        'Node.js',
        'AI / Voice Interfaces'
      ],
      githubUrl: 'https://github.com/amruthck177/trade_desk',
      demoUrl: null,
      architecture: {
        steps: [
          'Voice Memo Capture',
          'Speech-to-Structured Ticket Extraction',
          'Automated Work Order & Invoice Generation',
          'Dispatch & Field Sync'
        ]
      }
    },
    {
      id: 'slotsync',
      slug: 'slot-sync',
      order: 4,
      title: 'SlotSync',
      tag: 'Optimization · Python',
      status: 'Solved',
      version: 'v1.0',
      isFeatured: false,
      summary: 'A constraint-based college timetable generator using hard and soft scheduling constraints to resolve faculty, hall, and student period conflicts simultaneously.',
      problem: 'Manual university timetable scheduling encounters combinatorial explosion with overlapping faculty commitments, room capacity boundaries, and batch clashes.',
      solution: 'Leveraged Google OR-Tools CP-SAT solver in Python to find optimal non-conflicting schedules adhering to strict faculty workloads and room assignments.',
      techStack: [
        'Python',
        'Flask',
        'OR-Tools CP-SAT',
        'SQLite',
        'JavaScript'
      ],
      githubUrl: 'https://github.com/amruthck177/SlotSync',
      demoUrl: null,
      architecture: {
        steps: [
          'Constraint Definition (Hard & Soft)',
          'CP-SAT Optimization Modeling',
          'Conflict-Free Timetable Solution Generation',
          'Flask API & Visual Schedule Render'
        ]
      }
    },
    {
      id: 'groundtruth',
      slug: 'ground-truth',
      order: 5,
      title: 'GroundTruth',
      tag: 'Geospatial · Data Systems',
      status: 'Verified',
      version: 'v1.0',
      isFeatured: false,
      summary: 'A geospatial crop-insurance evidence platform for capturing field evidence, validating coordinate metadata, and comparing against external yield estimates.',
      problem: 'Agricultural crop loss verification suffers from fraudulent claims, uncalibrated field estimates, and lack of geotagged evidence verification.',
      solution: 'Engineered a coordinate-validated evidence portal integrating geospatial bounding polygons with external yield datasets to audit farmer claims.',
      techStack: [
        'TypeScript',
        'Geospatial / Data Systems'
      ],
      githubUrl: 'https://github.com/amruthck177/GroundTruth',
      demoUrl: null,
      architecture: {
        steps: [
          'Geotagged Field Data Ingestion',
          'Polygon Coordinate Validation',
          'Yield Calibration & Auditing',
          'Claim Verification Verification Stream'
        ]
      }
    }
  ],

  roadmap: [
    {
      id: 'pulseforge',
      title: 'PulseForge',
      tag: 'Healthcare · Systems',
      status: 'Planned / Queued',
      summary: 'Intelligent Emergency Ambulance Dispatch & Coordination Platform. Architecting dynamic route recalculation, hospital telemetry handover, and priority dispatch queues based on patient acuity metrics.',
      progress: 'Architecture & System Flow Specification'
    },
    {
      id: 'diabetic-retinopathy',
      title: 'AI-Based Diabetic Retinopathy Screening',
      tag: 'Computer Vision · Healthcare',
      status: 'Planned / Queued',
      summary: 'Early detection clinical decision support prototype utilizing computer vision techniques to analyze retinal fundus imaging for early microaneurysms and lesions.',
      progress: 'Dataset Exploration & Literature Review'
    }
  ],

  skills: {
    programming: ['Python', 'Java', 'C', 'JavaScript', 'TypeScript'],
    webDevelopment: ['React', 'Django', 'Node.js', 'Express'],
    databases: ['SQL', 'MongoDB', 'SQLite'],
    toolsAndVersioning: ['Git', 'GitHub'],
    currentlyLearning: ['Machine Learning', 'Deep Learning']
  },

  certifications: {
    featured: [
      {
        id: 'cert-1',
        title: 'AI Data Engineer Certification',
        issuer: 'Bravynex Engineering',
        grade: 'A+',
        status: 'Verified'
      },
      {
        id: 'cert-2',
        title: 'Tata GenAI-Powered Data Analytics Job Simulation',
        issuer: 'Tata Group × Forage',
        status: 'Completed'
      },
      {
        id: 'cert-3',
        title: 'Generative AI — Build Your Own Generative AI Model',
        issuer: 'NxtWave',
        status: 'Completed'
      },
      {
        id: 'cert-4',
        title: 'AI Workflows & Automation Workshop',
        issuer: 'NxtWave × Make Academic Alliance',
        status: 'Completed'
      },
      {
        id: 'cert-5',
        title: 'Git & Version Control Training',
        issuer: 'Spoken Tutorial / IIT Bombay',
        status: 'Completed'
      }
    ],
    institutional: [
      { title: 'Python Basics', issuer: 'Unstop' },
      { title: 'R Programming', issuer: 'Spoken Tutorial / IIT Bombay' },
      { title: 'XPM 4.0 Fundamentals', issuer: 'Core Program' },
      { title: 'AI Tools Workshop', issuer: 'be10x' }
    ]
  },

  education: [
    {
      degree: 'B.Tech — Artificial Intelligence & Machine Learning',
      institution: 'Yenepoya Institute of Technology',
      period: '2024 – 2028',
      score: '7.74 CGPA / 10',
      status: 'In Progress'
    },
    {
      level: 'Class XII (Higher Secondary)',
      score: '92.48%',
      status: 'Completed'
    },
    {
      level: 'Class X (Secondary School)',
      score: '92.64%',
      status: 'Completed'
    }
  ],

  achievements: [
    {
      id: 'openloop-2026',
      title: 'OpenLoop 2026 Hackathon',
      date: 'April 2026',
      organizer: 'Yenepoya School of Engineering & Technology',
      type: 'Competitive Hackathon',
      description: 'Active participant at Yenepoya School of Engineering & Technology. Competed with cross-disciplinary engineering teams to prototype functional software solutions within strict time constraints.',
      highlights: ['Rapid Prototyping', 'Architecture Execution']
    }
  ],

  milestones: [
    {
      year: '2024',
      title: 'B.Tech AI & ML',
      description: 'Started undergraduate program at Yenepoya Institute of Technology.'
    },
    {
      year: '2026',
      title: 'Applied Systems',
      description: 'Building AI-assisted, constraint optimization, and full-stack projects.'
    },
    {
      year: 'Current Focus',
      title: 'ML & Deep Learning',
      description: 'Actively strengthening mathematical foundations, neural architectures, and model training.'
    }
  ]
};

module.exports = portfolioData;
