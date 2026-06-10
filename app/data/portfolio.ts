export type Project = {
  slug: string;
  title: string;
  summary: string;
  pinned: boolean;
  tags: string[];
  categories: string[];
};

export type Experience = {
  role: string;
  company: string;
  period: string;
  summary: string;
  points: string[];
};

export type TrainingProgram = {
  title: string;
  provider: string;
  period: string;
  description: string;
  icon: string;
};

export const profile = {
  name: 'Phuriphat Kittikun',
  location: 'Chonburi, Thailand',
  email: '9phuriphat.k@gmail.com',
  resumeUrl: '/Phuriphat_Resume.pdf',
  socials: [
    {
      label: 'GitHub',
      href: 'https://github.com/prxsss',
      icon: 'simple-icons:github',
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/phuriphat-kittikun',
      icon: 'simple-icons:linkedin',
    },
    {
      label: 'Email',
      href: 'mailto:9phuriphat.k@gmail.com',
      icon: 'lucide:mail',
    },
  ],
};

export const summary =
  'Computer Science graduate with hands-on experience in full-stack and backend development using TypeScript, Node.js, PostgreSQL, .NET (C#), and Java Spring Boot. Contributed to ERP system development, built and deployed a university e-Filing platform, and developed a RESTful Inventory Management API. AWS Certified with hands-on experience in Linux, Python scripting, and core AWS services including EC2, S3, VPC, and RDS.';

export const projects: Project[] = [
  {
    slug: 'inventory-management',
    title: 'Inventory Management',
    summary:
      'A full-stack inventory management application built to strengthen skills in Angular, Spring Boot, REST APIs, testing, and containerized development.',
    pinned: true,
    tags: [
      'Angular',
      'TypeScript',
      'Tailwind CSS',
      'Java',
      'Spring Boot',
      'PostgreSQL',
      'JWT',
      'Docker',
      'JUnit',
    ],
    categories: ['Frontend', 'Backend'],
  },
  {
    slug: 'e-filing',
    title: 'e-Filing',
    summary:
      'Web-based filing system that digitized university request workflows, enabling online submission, tracking, and management of student requests.',
    tags: [
      'Nuxt 4',
      'TypeScript',
      'Tailwind CSS',
      'PostgreSQL',
      'Drizzle ORM',
      'GitHub Actions',
      'Windows Server',
      'IIS',
    ],
    pinned: true,
    categories: ['Frontend', 'Backend'],
  },
  {
    slug: 'crafted',
    title: 'Crafted',
    summary:
      'Mobile-based platform to read, write, and enrich knowledge, inspired by Medium and DEV Community.',
    pinned: false,
    tags: ['Flutter', 'Firebase', 'Supabase'],
    categories: ['Frontend'],
  },
  {
    slug: 'openchat',
    title: 'OpenChat',
    summary:
      'Real-time chat application using Socket.IO, enabling instant communication with live message updates and user connectivity tracking.',
    pinned: false,
    tags: [
      'React',
      'JavaScript',
      'Tailwind CSS',
      'Express.js',
      'MongoDB',
      'Socket.IO',
    ],
    categories: ['Frontend', 'Backend'],
  },
  {
    slug: 'future-commerce',
    title: 'Future Commerce',
    summary:
      'E-commerce website built to strengthen backend development and frontend integration, with Gen AI generated product information and images.',
    pinned: false,
    tags: ['Vue.js', 'JavaScript', 'Tailwind CSS', 'Express.js', 'PostgreSQL'],
    categories: ['Frontend', 'Backend'],
  },

  {
    slug: 'world-wide-time',
    title: 'World Wide Time',
    summary:
      'A simple webpage that shows the current time of the user and allows them to change the timezone.',
    pinned: false,
    tags: ['JavaScript', 'Webpack', 'Day.js', 'Micromodal.js', 'Netlify'],
    categories: ['Frontend'],
  },
  {
    slug: 'simple-todo-app',
    title: 'Simple Todo App',
    summary:
      'Simple To-Do App is a task management web app with CRUD functionality and local persistence using localStorage, deployed via Netlify.',
    pinned: false,
    tags: ['JavaScript', 'LocalStorage', 'Netlify'],
    categories: ['Frontend'],
  },
];

export const experiences: Experience[] = [
  {
    role: 'Full Stack Developer Intern',
    company: 'Innofinite Co., Ltd.',
    period: 'May 2025 - Oct 2025',
    summary:
      'Contributed to ERP system features across frontend, backend, and mobile application surfaces in an enterprise development environment.',
    points: [
      'Built ERP features using Vue.js, TypeScript, .NET Web API (C#), and SQL Server.',
      'Implemented business modules including Inventory Dashboard, Unit Conversion, and Financials.',
      'Developed Ionic mobile app features integrated with existing Customer and Invoice APIs.',
      'Collaborated with team members to debug and resolve issues from an issue tracking system.',
    ],
  },
];

export const stackGroups = [
  {
    title: 'Languages',
    items: ['TypeScript', 'JavaScript', 'Python', 'SQL', 'Java', 'C#', 'Dart'],
  },
  {
    title: 'Frontend',
    items: [
      'Vue.js',
      'Nuxt',
      'React',
      'Angular',
      'Tailwind CSS',
      'Pinia',
      'Zustand',
      'Flutter',
    ],
  },
  {
    title: 'Backend',
    items: [
      'Node.js',
      'Express.js',
      'Socket.IO',
      'Spring Boot',
      '.NET Web API',
    ],
  },
  {
    title: 'Database & ORM',
    items: ['PostgreSQL', 'MongoDB', 'SQL Server', 'Drizzle ORM', 'Mongoose'],
  },
  {
    title: 'Tools & Cloud',
    items: [
      'Git',
      'GitHub Actions',
      'AWS',
      'Docker',
      'Vercel',
      'Render',
      'Bruno',
    ],
  },
];

export const education = {
  school: 'Kasetsart University Sriracha Campus, Thailand',
  degree: 'Bachelor of Science in Computer Science',
  period: '2022 - 2026',
  gpax: '3.77',
};

export const trainingPrograms: TrainingProgram[] = [
  {
    title: 'AWS re/Start Program',
    provider: 'MYSC Thailand',
    period: 'Jan 2026 - Mar 2026',
    description:
      'Completed a 9-week online classroom-based program covering Linux, Python, Shell scripting, EC2, S3, IAM, VPC, Lambda, CloudFormation, RDS, and Route 53',
    icon: 'simple-icons:amazonaws',
  },
];

export const certifications = [
  {
    title: 'AWS Certified Cloud Practitioner (CLF-C02)',
    provider: 'AWS Training and Certification',
    image:
      '/images/certifications/aws-certified-cloud-practitioner-certificate.png',
    description:
      'AWS foundational certification covering cloud concepts, services, security, architecture, pricing, and support.',
    badgeLink:
      'https://www.credly.com/badges/ed088420-16f1-46c7-b9e9-e2e6408a0300/public_url',
  },
];
