export type ExperienceItem = {
  role: string
  company: string
  period: string
  current?: boolean
  highlights: string[]
}

export type ProjectItem = {
  title: string
  stack: string[]
  summary: string[]
  github: string
  featured: boolean
}

export const profile = {
  name: 'Ankit Bansal',
  title: 'Full-stack, iOS and agentic AI developer',
  subtitle:
    'I build backend systems, iOS apps and AI agents that hold up in real use.',
  phone: '+91-8968877852',
  email: 'bansalankit1575@gmail.com',
  linkedin: 'https://www.linkedin.com/in/ankit-bansal-50828a199/',
  github: 'https://github.com/Anki-0015',
  resumePath: '/Ankit-Bansal-Resume.pdf',
}

export const education = {
  institution: 'Chitkara University, Punjab',
  degree: 'Bachelor of Engineering in Computer Science',
  period: 'Aug 2023 – Jul 2027',
  cgpa: '8.13',
}

// Newest first: the timeline renders in this order.
export const experience: ExperienceItem[] = [
  {
    role: 'Agentic AI Developer',
    company: 'Bebo Technologies',
    period: 'Dec 2026 – Present',
    current: true,
    highlights: [
      'Building AI agents that plan, call tools and finish multi-step tasks.',
    ],
  },
  {
    role: 'iOS Application Development Intern',
    company: 'Infosys',
    period: 'Dec 2025 – Jan 2026',
    highlights: [
      'Built multi-role iOS apps with SwiftUI and MVVM, tracing issues across 3+ workflows with structured root-cause analysis.',
      'Served as Scrum Master for a 10-member Agile team, improving sprint delivery timelines by 20%.',
      'Integrated the Stripe payment gateway with transaction validation, testing and error handling.',
    ],
  },
]

export const skillGroups = [
  { name: 'Languages', skills: ['Python', 'Java', 'JavaScript', 'TypeScript', 'SQL', 'Swift'] },
  { name: 'Frameworks', skills: ['Node.js', 'Express.js', 'Next.js', 'Spring Boot', 'FastAPI', 'SwiftUI'] },
  { name: 'AI', skills: ['Agentic workflows', 'RAG', 'pgvector'] },
  { name: 'Data & cloud', skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'AWS', 'Docker'] },
  { name: 'Tools', skills: ['Git', 'GitHub', 'Postman', 'Jira'] },
  { name: 'Core', skills: ['DSA', 'DBMS', 'OOP', 'Operating Systems', 'Computer Networks'] },
]

export const projects: ProjectItem[] = [
  {
    title: 'UniMind',
    github: 'https://github.com/Anki-0015/Unimind',
    featured: true,
    stack: ['Next.js', 'Spring Boot', 'FastAPI', 'PostgreSQL', 'pgvector'],
    summary: [
      'Study assistant that answers questions only from your own notes, citing the page each answer came from.',
      'Hybrid meaning-plus-keyword search with local re-ranking; says so when the notes do not cover a question.',
      'Generates quizzes from uploaded material, tracks weak topics and analyses past exam papers.',
    ],
  },
  {
    title: 'TaskFlow',
    github: 'https://github.com/Anki-0015/TaskFlow',
    featured: true,
    stack: ['Next.js', 'Express', 'TypeScript', 'MySQL', 'Docker'],
    summary: [
      'Project and task workspace with Kanban boards, drag-and-drop, project roles, invitations and group chat.',
      'Dashboard with focus list, deadline alerts, a 14-day completion chart and project progress.',
      'Admin console with role management, session revocation and last-admin protection.',
    ],
  },
  {
    title: 'Banking Management System',
    github: 'https://github.com/Anki-0015/bankingManagementSysteme',
    featured: true,
    stack: ['Java', 'Spring Boot', 'MySQL'],
    summary: [
      'REST APIs for core banking: fund transfers and transaction history on MySQL transactions for consistency.',
      'JWT authentication with role-based access, plus Swagger/OpenAPI docs for the whole API.',
    ],
  },
  {
    title: 'Civic Issue Reporting Platform',
    github: 'https://github.com/Anki-0015/issue-tracking',
    featured: true,
    stack: ['Next.js', 'Node.js', 'PostgreSQL'],
    summary: [
      'Separate dashboards for citizens and admins to report, track and resolve local issues.',
      'REST APIs for authentication, issue tracking and analytics, with status and resolution history.',
    ],
  },
  {
    title: 'Job Portal',
    github: 'https://github.com/Anki-0015/JobPortal',
    featured: false,
    stack: ['Node.js', 'Express', 'MongoDB'],
    summary: [
      'Role-based REST API for employer and candidate workflows.',
      'Query and index tuning cut average API response time by 30%.',
    ],
  },
  {
    title: 'Concert Management System',
    github: 'https://github.com/Anki-0015/Concert-Management',
    featured: false,
    stack: ['Java', 'OOP', 'Data Structures'],
    summary: [
      'Event scheduling, ticket booking and venue allocation built on BST, Queue, Stack and HashMap.',
    ],
  },
  {
    title: 'BrewDev',
    github: 'https://github.com/Anki-0015/brewdev',
    featured: false,
    stack: ['Bash', 'Linux'],
    summary: [
      'CLI that automates installs, dotfiles and config, cutting new-machine setup time by 40%.',
    ],
  },
]

export const achievements = [
  'Top 50 among 300+ teams at HackIndia 2024',
  'Solved 150+ DSA problems on LeetCode, GeeksforGeeks and HackerRank',
  'Nutanix Hybrid Cloud Fundamentals (NHCF) certified, Jan 2026',
  'Completed Java course: Mastering the Fundamentals',
]
