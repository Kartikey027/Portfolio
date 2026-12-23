export const PROFILE = {
  name: 'Kartikey Saxena',
  role: 'Java Backend Developer',
  terminalTitle: 'kartikey@portfolio:~',
  intro:
    'Java Backend Developer focused on building practical backend systems, clean REST APIs, and reliable data layers with Spring Boot, Hibernate, JPA, MySQL, and MongoDB.',
  aboutSummary:
    'I am a Java Backend Developer focused on designing practical backend systems, structured REST APIs, and maintainable persistence layers. My work centers on core Java, Spring Boot, Hibernate, JPA, relational databases (MySQL), and document stores (MongoDB), with an ongoing focus on software engineering fundamentals.',
  primaryStack: [
    'Java',
    'Spring Boot',
    'Hibernate',
    'JPA',
    'MySQL',
    'MongoDB',
    'REST APIs',
  ],
  technicalInterests: [
    'Backend Architecture & RESTful API Design',
    'Relational & NoSQL Data Modeling',
    'Object-Relational Mapping (Hibernate / JPA)',
    'Caching, Proxying & Network Tooling',
    'Clean Code & Software Engineering Fundamentals',
  ],
  // Populate with verified institution, degree, and dates in src/data/profile.js
  education: [
    {
      id: 'edu-placeholder',
      degree: 'Degree / Program (Update with verified details)',
      institution: 'Institution Name (Update in src/data/profile.js)',
      period: 'Dates pending',
      details:
        'Add verified coursework, specialization, or academic focus here.',
      isPlaceholder: true,
    },
  ],
  developerSpecs: [
    { key: 'handle', value: 'KARTIKEY.SYS' },
    { key: 'name', value: 'Kartikey Saxena' },
    { key: 'primary_role', value: 'Java Backend Developer' },
    { key: 'core_runtime', value: 'Java / Spring Boot' },
    { key: 'persistence', value: 'Hibernate · JPA · MySQL · MongoDB' },
    { key: 'focus', value: 'Practical backend systems & software engineering' },
  ],
  links: {
    // Replace with your personal profile URLs, email, and resume file path (e.g. '/resume.pdf' in public/)
    github: 'https://github.com/Kartikey027',
    linkedin: 'https://www.linkedin.com',
    email: 'kartikey.saxena@example.com',
    resume: '',
  },
  initialTerminalSession: [
    {
      id: 'whoami',
      command: 'whoami',
      output: ['Kartikey Saxena'],
    },
    {
      id: 'role',
      command: 'role',
      output: ['Java Backend Developer'],
    },
    {
      id: 'stack',
      command: 'stack --primary',
      output: [
        'Java | Spring Boot | Hibernate | JPA',
        'MySQL | MongoDB | REST APIs',
      ],
    },
    {
      id: 'currently',
      command: 'currently',
      output: [
        'Building practical backend systems.',
        'Exploring software engineering.',
      ],
    },
    {
      id: 'help',
      command: 'help',
      output: ['about | projects | experience | contact'],
    },
  ],
};
