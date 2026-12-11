export interface SkillCategory {
  id: string;
  label: string;
  summary: string;
  items: string[];
}

export interface ProjectItem {
  id: string;
  kicker: string;
  title: string;
  description: string;
  architectureNote: string;
  highlights: string[];
  techStack: string[];
  imageUrl: string;
  imageAlt: string;
  githubUrl?: string;
  role: string;
}

export interface AchievementItem {
  title: string;
  context: string;
  metric: string;
  description: string;
}

export interface CertificationItem {
  provider: string;
  title: string;
  focus: string;
}

export const PROFILE = {
  name: 'Logesh Waran',
  role: 'B.Tech CSE (AI & ML) Student | Backend & Full-Stack Developer',
  tagline:
    'Motivated Computer Science & Engineering (AI & ML) undergraduate at REVA University, Bengaluru, passionate about programming, application development, artificial intelligence, and scalable database systems.',
  location: 'Bengaluru, India',
  email: 'logesh23223@gmail.com',
  linkedin: 'https://www.linkedin.com/in/logesh-waran-76676739a',
  github: 'https://github.com/logesh23223-oss',
  heroImage: '/src/assets/images/hero_workspace_editorial_1796407737558.jpg',
};

export const EDUCATION = {
  degree: 'B.Tech in Computer Science and Engineering (Artificial Intelligence & Machine Learning)',
  institution: 'REVA University, Bengaluru',
  expectedGraduation: '2029',
  srn: 'R25EA117',
  focusAreas: [
    'Data Structures & Algorithms',
    'Database Management Systems',
    'Artificial Intelligence & Machine Learning',
    'Web & Backend Architecture',
  ],
};

export const CERTIFICATIONS: CertificationItem[] = [
  {
    provider: 'IBM Online Learning',
    title: 'IBM Online Learning Certifications',
    focus: 'Applied software development, cloud fundamentals, and AI foundations.',
  },
  {
    provider: 'Udemy',
    title: 'Udemy Technical Courses',
    focus: 'Practical full-stack engineering, REST APIs, and database design.',
  },
  {
    provider: 'NPTEL',
    title: 'NPTEL Academic Coursework',
    focus: 'University-level computer science theory and structured problem solving.',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    title: 'Smart India Hackathon (SIH) 2026 Participant',
    context: 'National Innovation Hackathon',
    metric: 'Offline Multimodal AI',
    description:
      'Engineered an offline-capable prototype for secure, locally deployed multimodal AI designed to operate reliably inside confidential industrial environments.',
  },
  {
    title: 'NPTEL Coursework Excellence',
    context: 'Academic Assessment Distinction',
    metric: '94% Score',
    description:
      'Achieved a 94% assignment score through consistent analytical rigor across theoretical and applied coursework evaluations.',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    label: 'Programming Languages',
    summary: 'Core systems, scripting, query, and application languages.',
    items: ['C', 'Python', 'JavaScript', 'SQL'],
  },
  {
    id: 'web-app',
    label: 'Web & App Development',
    summary: 'Responsive web interfaces and cross-platform mobile applications.',
    items: ['HTML5', 'CSS3', 'React.js', 'Flutter', 'Vite', 'Tailwind CSS'],
  },
  {
    id: 'backend',
    label: 'Backend Technologies',
    summary: 'High-throughput services, API contracts, and real-time protocols.',
    items: ['Python', 'FastAPI', 'REST API Development', 'WebSockets'],
  },
  {
    id: 'databases',
    label: 'Databases',
    summary: 'Relational schema design, indexing, and managed cloud backends.',
    items: ['PostgreSQL', 'MySQL', 'Supabase'],
  },
  {
    id: 'tools',
    label: 'Development Tools',
    summary: 'Version control, API validation, and modern deployment pipelines.',
    items: ['Git', 'GitHub', 'VS Code', 'Postman', 'Vercel'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'campus-connect',
    kicker: 'Backend & System Architecture',
    title: 'Campus Connect',
    role: 'Backend Developer & System Architect',
    description:
      'Student-focused digital platform improving campus interaction with student-to-student communication, location-based discovery, interest-driven connections, and university club communities. Contributed to backend development and initial system architecture.',
    architectureNote:
      'Designed REST endpoints and real-time WebSocket channels backed by a normalized PostgreSQL schema to coordinate live student messaging, proximity discovery, and club feeds.',
    highlights: [
      'Real-time student-to-student messaging via WebSockets',
      'Location-based campus discovery & interest-driven matching',
      'University club community channels & PostgreSQL persistence',
    ],
    techStack: ['Flutter', 'Python', 'FastAPI', 'PostgreSQL', 'WebSockets', 'GitHub'],
    imageUrl: '/src/assets/images/project_campus_connect_1796407737369.jpg',
    imageAlt: 'Campus Connect mobile interface showcasing university community and location discovery',
    githubUrl: 'https://github.com/logesh23223-oss',
  },
  {
    id: 'campus-expense-tracker',
    kicker: 'Full-Stack Web Application',
    title: 'Campus Expense Tracker',
    role: 'Full-Stack Developer',
    description:
      'Full-stack web application built to help students track daily campus expenses, categorize spending, and manage budgets with structured visual clarity.',
    architectureNote:
      'Built with strict TypeScript data models and modular React state management for instant categorization, budget threshold tracking, and clean responsive tables.',
    highlights: [
      'Daily campus expense logging with category breakdowns',
      'Budget management and spending pattern visibility',
      'Responsive desktop and mobile ledger interface',
    ],
    techStack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
    imageUrl: '/src/assets/images/project_expense_tracker_1796407738142.jpg',
    imageAlt: 'Campus Expense Tracker dashboard running on a minimalist laptop',
    githubUrl: 'https://github.com/logesh23223-oss/campus_expense_tracker_ai_studio',
  },
  {
    id: 'quizforge-question-generator',
    kicker: 'Applied AI · EdTech Web App',
    title: 'QuizForge — Practice Question Generator',
    role: 'Full-Stack Developer',
    description:
      'Zero-dependency active-recall web application that converts study notes, topic prompts, or uploaded PDF, DOCX, and TXT files (up to 10 MB) into customizable practice quizzes with instant grading, step-by-step explanations, weak-topic analytics, and PDF, CSV, or Anki exports.',
    architectureNote:
      'Built with Semantic HTML5, Modern CSS3, and ES Module Vanilla JS backed by zero-dependency Node.js and Vercel serverless routes (/api/generate, /api/extract-text, /api/flags, /api/llm-status). Integrates Google Gemini REST API & OpenAI-compatible structured JSON generation with an offline fallback parser, local scrypt/HMAC auth, and optional Supabase Auth (Google OAuth) & PostgreSQL RLS.',
    highlights: [
      'PDF, DOCX & TXT document parsing (up to 10 MB) with IP rate limiting',
      '5–50 customizable questions across 4 types with Gemini AI + offline fallback',
      'Interactive Practice Mode, Answer Key view, weak-topic analytics & Retry Incorrect',
      'One-click PDF worksheet, Print, CSV & Anki TSV export + Supabase RLS sync',
    ],
    techStack: [
      'HTML5',
      'CSS3',
      'JavaScript',
      'Node.js',
      'Gemini API',
      'Supabase',
      'PostgreSQL',
      'Vercel',
    ],
    imageUrl: '/src/assets/images/project_quizforge.jpg',
    imageAlt: 'QuizForge Practice Question Generator interface showing quiz creation and interactive practice mode',
    githubUrl: 'https://github.com/logesh23223-oss/question-generator',
  },
];
