export interface Project {
  title: string;
  date?: string;
  image: string;
  imageSlot?: string;
  description: string;
  technologies: string[];
  github: string;
  demo: string;
  status?: string;
  releasePlan?: string;
}

export interface Certificate {
  title: string;
  issuer: string;
  year: string;
  description: string;
}

export interface EducationEntry {
  degree: string;
  institution: string;
  period: string;
  cgpa?: string;
  details: string;
}

export interface ExperienceEntry {
  role: string;
  company?: string;
  position?: string;
  period: string;
  details: string;
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export const profile = {
  name: 'Kishoreshivan K',
  title: 'Aspiring Full Stack Developer',
  location: 'Tamil Nadu, India',
  summary:
    'Mechanical Engineering graduate building polished web experiences with the MERN stack and a strong focus on usability, performance, and design.',
  resumeUrl: '/Kishoreshivan-K-Resume.pdf',
  github: 'https://github.com/kishoreshivan0821-crypto/kishoreshivan-portfolio',
  linkedin: 'https://www.linkedin.com/in/kishoreshivan-k-38299b424?utm_source=share_via&utm_content=profile&utm_medium=member_android',
};

export const skills: SkillGroup[] = [
  {
    title: 'Frontend',
    items: ['HTML', 'CSS', 'JavaScript', 'React'],
  },
  {
    title: 'Backend',
    items: ['Node.js', 'Express.js'],
  },
  {
    title: 'Database',
    items: ['MongoDB', 'MongoDB Atlas'],
  },
  {
    title: 'Tools',
    items: ['Git', 'GitHub', 'VS Code', 'Postman'],
  },
];

export const projects: Project[] = [
  {
    title: 'Everora Website',
    date: 'September – November 2026',
    image: '/images/projects/everora.png.jpeg',
    imageSlot: '/images/projects/everora.png.jpeg',
    description:
      'A personalized digital surprise platform for creating memorable experiences through birthday and anniversary surprises, love letters, memories, quizzes, mystery surprises and reveal experiences.',
    technologies: ['React.js', 'Vite', 'TypeScript', 'Node.js', 'MongoDB', 'JWT', 'bcrypt'],
    github: 'https://github.com/kishoreshivan0821-crypto/project-surprise',
    demo: 'https://everora-memories.vercel.app/',
  },
  {
    title: 'Folio Bookstore',
    date: 'November 2026',
    image: '/images/projects/folio-bookstore.png.png',
    imageSlot: '/images/projects/folio-bookstore.png.png',
    description:
      'A full-stack bookstore application that allows users to browse, search, filter and sort books, view book details, manage wishlists and shopping carts, with authentication and admin management functionality.',
    technologies: [
      'React.js',
      'Vite',
      'CSS',
      'Node.js',
      'Express.js',
      'MongoDB Atlas',
      'Mongoose',
      'JWT',
      'bcrypt',
    ],
    github: 'https://github.com/kishoreshivan0821-crypto/foliobookstore',
    demo: 'https://foliobookstore.vercel.app/',
  },
  {
    title: 'Symbol Clash',
    date: 'Under development',
    image: '/images/projects/symbol-clash.png.png',
    imageSlot: '/images/projects/symbol-clash.png.png',
    description:
      'An interactive strategy puzzle game featuring square and hexagonal boards, turn-based gameplay, strategic symbol interactions, resonance effects, clash mechanics, and undo/replay functionality.',
    technologies: ['React.js', 'TypeScript', 'Vite', 'Phaser 3', 'Node.js', 'Express.js'],
    github: '',
    demo: '',
    status: 'Under Development',
    releasePlan: 'Planned release: Before 2027',
  },
];

export const certificates: Certificate[] = [
  {
    title: 'MERN Stack Developer',
    issuer: 'Udemy',
    year: '2025',
    description: 'Completed a full-stack training program covering React, Node.js, Express, and MongoDB.',
  },
  {
    title: 'JavaScript Essentials',
    issuer: 'freeCodeCamp',
    year: '2024',
    description: 'Built strong fundamentals in modern JavaScript, APIs, and DOM-driven development.',
  },
  {
    title: 'Responsive Web Design',
    issuer: 'freeCodeCamp',
    year: '2024',
    description: 'Developed clean, responsive layouts and component-based design thinking.',
  },
];

export const education: EducationEntry[] = [
  {
    degree: 'B.E. Mechanical Engineering',
    institution: 'Kings College of Engineering',
    period: '2022 – 2026',
    cgpa: '7.67 / 10',
    details:
      "Completed my Bachelor's degree in Mechanical Engineering, developing a strong foundation in analytical thinking, problem-solving and technical skills.",
  },
];

export const experience: ExperienceEntry[] = [
  {
    role: 'Full Stack Developer Internship',
    company: 'NoviTech',
    position: 'Full Stack Developer Intern',
    period: 'June 18, 2026 – September 18, 2026',
    details:
      'Completed Full Stack Development training and internship, gaining practical experience in building web applications using React.js, JavaScript, Node.js, Express.js and MongoDB.',
  },
  {
    role: 'Independent Netflix Clone',
    position: 'Independent Frontend Project',
    period: 'During my Full Stack learning period – 2026',
    details:
      'Independently developed a responsive Netflix-inspired frontend without using AI coding tools, strengthening my HTML, CSS and JavaScript skills.',
  },
  {
    role: 'Everora Application Development',
    position: 'Application Development',
    period: 'September – November 2026',
    details:
      'Designed and developed Everora, my first major application, focusing on personalized digital surprises, memories and interactive user experiences.',
  },
];

export const socialLinks = [
  { label: 'GitHub', href: profile.github },
  { label: 'LinkedIn', href: profile.linkedin },
];
