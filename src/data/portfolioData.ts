export interface NavItem {
  label: string;
  href: string;
}

export interface EducationItem {
  id: string;
  level: string;
  degree: string;
  branch?: string;
  institution: string;
  location: string;
  graduation: string;
  current?: boolean;
}

export interface SkillItem {
  name: string;
  iconKey:
    | 'c'
    | 'python'
    | 'javascript'
    | 'html'
    | 'css'
    | 'react'
    | 'tailwind'
    | 'nodejs'
    | 'express'
    | 'supabase'
    | 'sql'
    | 'git'
    | 'github'
    | 'vscode'
    | 'aistudio'
    | 'antigravity';
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  items: SkillItem[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  technologies: string[] | null;
  technologyNote?: string;
  imagePath?: string;
  visualType: 'wandersphere' | 'skillsync' | 'image';
  /**
   * Replace empty string with the actual GitHub repository URL when ready,
   * e.g. "https://github.com/harshitharaju-git/wandersphere"
   */
  githubUrl: string;
  /**
   * Replace empty string with the actual deployed Live Demo URL when available.
   */
  liveUrl: string;
  /**
   * Optional LinkedIn showcase or announcement post URL.
   */
  linkedinUrl?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  focus: string;
  issuedDate?: string;
  credentialId?: string;
  verifyUrl?: string;
  previewImageUrl?: string;
  assetUrl: string;
  assetType: 'placeholder' | 'image' | 'pdf';
}

export const PERSONAL_INFO = {
  brandMark: 'HR.',
  name: 'Harshitha.R',
  displayName: 'HARSHITHA.R',
  title: 'Computer Science Student | AI & Machine Learning Enthusiast',
  shortTitle: 'Computer Science Student | AI & ML Enthusiast',
  introduction:
    'I am a Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning at REVA University. I enjoy exploring new technologies, building creative solutions and developing practical projects that combine problem-solving with innovation. I am continuously learning and improving my technical, communication and leadership skills while working towards becoming an AI/ML Engineer.',
  location: 'Bengaluru, Karnataka, India',
  email: 'harshitha@gmail.com',
  phone: '9090909009',
  phoneHref: 'tel:+919090909009',
  linkedin: 'https://linkedin.com/in/harshitha-raju-6535a1384/',
  github: 'https://github.com/harshitharaju-git',
  profileImage: '/assets/aistudio/image_93b8f45a.png',
  resumePath: '/resume.pdf',
  typingRoles: [
    'AI/ML Enthusiast',
    'Computer Science Student',
    'Aspiring AI/ML Engineer',
    'Creative Problem Solver',
  ],
};

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Education', href: '#education' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Resume', href: '#resume' },
  { label: 'Contact', href: '#contact' },
];

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    id: 'reva-btech',
    level: 'Current Education',
    degree: 'Bachelor of Technology (B.Tech)',
    branch:
      'Computer Science and Engineering – Artificial Intelligence and Machine Learning',
    institution: 'REVA University',
    location: 'Yelahanka, Bengaluru',
    graduation: 'Expected 2028',
    current: true,
  },
  {
    id: 'reva-pu',
    level: 'Class 12',
    degree: 'Pre-University Education',
    institution: 'Reva PU College',
    location: 'Yelahanka, Bengaluru',
    graduation: 'Completed',
  },
  {
    id: 'bharathi-school',
    level: 'Class 10',
    degree: 'Secondary School Education',
    institution: 'Bharathi Public School',
    location: 'Bengaluru',
    graduation: 'Completed',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    subtitle: 'Core foundations for algorithmic thinking and web structure',
    items: [
      { name: 'C', iconKey: 'c' },
      { name: 'Python', iconKey: 'python' },
      { name: 'JavaScript', iconKey: 'javascript' },
      { name: 'HTML', iconKey: 'html' },
      { name: 'CSS', iconKey: 'css' },
    ],
  },
  {
    id: 'frameworks',
    title: 'Frameworks and Libraries',
    subtitle: 'Modern interfaces and server-side application architecture',
    items: [
      { name: 'React', iconKey: 'react' },
      { name: 'Tailwind CSS', iconKey: 'tailwind' },
      { name: 'Node.js', iconKey: 'nodejs' },
      { name: 'Express.js', iconKey: 'express' },
    ],
  },
  {
    id: 'database',
    title: 'Database and Backend',
    subtitle: 'Structured relational persistence and cloud data workflows',
    items: [
      { name: 'Supabase', iconKey: 'supabase' },
      { name: 'SQL', iconKey: 'sql' },
    ],
  },
  {
    id: 'tools',
    title: 'Developer Tools',
    subtitle: 'Version control, coding environments, and AI prototyping',
    items: [
      { name: 'Git', iconKey: 'git' },
      { name: 'GitHub', iconKey: 'github' },
      { name: 'Visual Studio Code', iconKey: 'vscode' },
      { name: 'Google AI Studio', iconKey: 'aistudio' },
      { name: 'Google Antigravity', iconKey: 'antigravity' },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'skillsync-ai',
    title: 'SkillSync AI',
    description:
      'An AI-powered career intelligence platform featuring PDF and DOCX resume parsing, weighted skill-match readiness scoring, gap analysis, and 4-phase learning roadmaps.',
    technologies: null,
    technologyNote: 'Deployed AI web application · Live demo available',
    imagePath: '/assets/aistudio/Screenshot__53__b268eb5e.png',
    visualType: 'image',
    githubUrl: 'https://github.com/harshitharaju-git/skillsync-ai',
    liveUrl: 'https://skillsync-virid.vercel.app/',
    linkedinUrl: 'https://lnkd.in/p/duU6pghP',
  },
  {
    id: 'wandersphere',
    title: 'WanderSphere',
    description:
      'A web-based travel exploration project designed to provide users with an engaging platform to explore travel destinations through an interactive and user-friendly interface.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    imagePath: '/assets/aistudio/image_5f857f35.png',
    visualType: 'image',
    githubUrl: 'https://github.com/harshitharaju-git/WanderSphere-travel',
    liveUrl: '',
  },
  {
    id: 'vehicle-rental-system',
    title: 'Vehicle Rental System',
    description:
      'A vehicle rental management project designed to simplify the vehicle booking and rental process through an organized digital interface.',
    technologies: null,
    technologyNote: 'Technology stack will be added upon confirmation',
    imagePath: '/src/assets/images/project_vehicle_rental_1796315123441.jpg',
    visualType: 'image',
    githubUrl: 'https://github.com/balajimalloju3157-cpu/Vehicle-Rental-System',
    liveUrl: '',
  },
  {
    id: 'taskflow',
    title: 'TaskFlow – Smart To-Do List Application',
    description:
      'A smart task management application that helps users organize and manage their daily activities. Users can create, edit, delete and track tasks with priorities, categories and due dates.',
    technologies: ['React', 'JavaScript', 'Tailwind CSS', 'Supabase'],
    imagePath: '/src/assets/images/project_taskflow_1796315123533.jpg',
    visualType: 'image',
    githubUrl: 'https://github.com/harshitharaju-git/to-do_list',
    liveUrl: '',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'nptel-pdsa-python',
    title: 'Programming, Data Structures and Algorithms using Python',
    issuer: 'NPTEL · IIT Madras (MoE, Govt. of India)',
    focus: '8-week online certification covering Python programming, data structures, and algorithms.',
    issuedDate: 'Jul – Sep 2026',
    credentialId: 'NPTEL26CS109S272700251',
    previewImageUrl: '/assets/certificates/nptel_pdsa_python.png',
    assetUrl: '/assets/aistudio/NOC26CS109S272700251_06646d91.pdf',
    assetType: 'pdf',
  },
  {
    id: 'ibm-python-data-science',
    title: 'Python for Data Science',
    issuer: 'IBM Skills Network',
    focus: 'Foundational Python programming for data science and numerical computing.',
    issuedDate: 'Apr 21, 2026',
    verifyUrl: 'https://www.credly.com/badges/0d9d555e-ed3e-4e9b-9109-81487d41f4c1',
    assetUrl: '/assets/aistudio/ibm2_1d2752fe.jpeg',
    assetType: 'image',
  },
  {
    id: 'ibm-data-analysis',
    title: 'Data Analysis Using Python',
    issuer: 'IBM Skills Network',
    focus: 'Intermediate data wrangling, exploratory analysis, and statistical modeling in Python.',
    issuedDate: 'Apr 18, 2026',
    verifyUrl: 'https://www.credly.com/badges/0ffaa8e2-e1c5-42a7-bda9-8d9194dfce2c',
    assetUrl: '/assets/aistudio/ibm3_cbdef228.jpeg',
    assetType: 'image',
  },
  {
    id: 'ibm-data-visualization',
    title: 'Data Visualization Using Python',
    issuer: 'IBM Skills Network',
    focus: 'Intermediate visual storytelling and charting workflows using Python libraries.',
    issuedDate: 'Apr 18, 2026',
    verifyUrl: 'https://www.credly.com/badges/d73e8b36-5fef-49fa-8876-283632c37d57',
    assetUrl: '/assets/aistudio/ibm1_ac083d9d.jpeg',
    assetType: 'image',
  },
  {
    id: 'nielit-python-beginners',
    title: 'Python for Beginners',
    issuer: 'NIELIT Calicut (MeitY, Govt. of India)',
    focus: '5-day (10-hour) online certification program covering core Python fundamentals.',
    issuedDate: 'Feb 17, 2026',
    credentialId: 'OLC 52305',
    previewImageUrl: '/assets/certificates/nielit_python_beginners.png',
    assetUrl: '/assets/aistudio/nielit_67d92832.pdf',
    assetType: 'pdf',
  },
  {
    id: 'google-startup-school',
    title: 'Startup School: Prompt to Prototype',
    issuer: 'Google for Startups',
    focus: 'Certificate of Completion for rapid AI-assisted product ideation and prototyping.',
    issuedDate: 'Jan 1, 2026',
    assetUrl: '/assets/aistudio/WhatsApp_Image_2026-10-31_at_18.10.03_8e1899c8.jpeg',
    assetType: 'image',
  },
];
