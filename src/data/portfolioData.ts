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
  visualType: 'wandersphere' | 'image';
  /**
   * Replace empty string with the actual GitHub repository URL when ready,
   * e.g. "https://github.com/harshitharaju-git/wandersphere"
   */
  githubUrl: string;
  /**
   * Replace empty string with the actual deployed Live Demo URL when available.
   */
  liveUrl: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  focus: string;
  /**
   * Replace with actual certificate image or PDF path in /public/certificates/
   * when uploading scanned or digital credentials.
   */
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
    id: 'wandersphere',
    title: 'WanderSphere',
    description:
      'A web-based travel exploration project designed to provide users with an engaging platform to explore travel destinations through an interactive and user-friendly interface.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    visualType: 'wandersphere',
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
    id: 'nptel',
    title: 'NPTEL Certification',
    issuer: 'NPTEL (National Programme on Technology Enhanced Learning)',
    focus: 'Academic technical coursework certification',
    assetUrl: '',
    assetType: 'placeholder',
  },
  {
    id: 'ibm',
    title: 'IBM Course Certifications',
    issuer: 'IBM Skills / Coursera',
    focus: 'Foundational computing and applied technology modules',
    assetUrl: '',
    assetType: 'placeholder',
  },
  {
    id: 'idm-python',
    title: 'Python for Data Science – IDM',
    issuer: 'IDM',
    focus: 'Python programming applied to data science workflows',
    assetUrl: '',
    assetType: 'placeholder',
  },
  {
    id: 'google-startup-school',
    title: 'Google for Startups – Startup School: Prompt to Prototype',
    issuer: 'Google for Startups',
    focus: 'Rapid AI-assisted product ideation and prototyping',
    assetUrl: '',
    assetType: 'placeholder',
  },
];
