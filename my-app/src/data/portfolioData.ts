export interface Project {
  title: string;
  image: string;
  description: string;
  technologies: string[];
  github: string;
  demo: string;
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
  details: string;
}

export interface ExperienceEntry {
  role: string;
  company: string;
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
  github: 'https://github.com/',
  linkedin: 'https://www.linkedin.com/',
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
    title: 'Netflix Clone',
    image: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=800&q=80',
    description: 'A streaming-inspired UI with responsive sections, elegant visuals, and a polished front-end experience.',
    technologies: ['React', 'Tailwind CSS', 'TMDB API'],
    github: 'https://github.com/',
    demo: 'https://example.com/',
  },
  {
    title: 'Portfolio Website',
    image: 'https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=800&q=80',
    description: 'A premium personal portfolio with animated sections, a dark/light mode toggle, and a smooth single-page layout.',
    technologies: ['React', 'Vite', 'CSS'],
    github: 'https://github.com/',
    demo: 'https://example.com/',
  },
  {
    title: 'Future MERN Project',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80',
    description: 'A scalable MERN application planned around authentication, dashboards, and real-time collaboration.',
    technologies: ['MongoDB', 'Express', 'React', 'Node.js'],
    github: 'https://github.com/',
    demo: 'https://example.com/',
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
    institution: 'Government College of Engineering',
    period: '2021 – 2025',
    details: 'Graduated with a strong foundation in problem solving, project management, and analytical thinking.',
  },
  {
    degree: 'Higher Secondary',
    institution: 'State Board',
    period: '2019 – 2021',
    details: 'Built a strong base in mathematics, sciences, and logical reasoning.',
  },
];

export const experience: ExperienceEntry[] = [
  {
    role: 'Frontend Learner',
    company: 'Independent Projects',
    period: '2024 – Present',
    details: 'Designing and building client-facing interfaces, portfolio experiences, and modern React applications.',
  },
  {
    role: 'MERN Stack Learner',
    company: 'Self-Study',
    period: '2024 – Present',
    details: 'Exploring full-stack architecture through REST APIs, MongoDB, Express, and deployment workflows.',
  },
];

export const socialLinks = [
  { label: 'GitHub', href: profile.github },
  { label: 'LinkedIn', href: profile.linkedin },
];
