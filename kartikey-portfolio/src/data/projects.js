export const PROJECTS = [
  {
    slug: 'e-commerce-backend',
    code: 'PRJ-01',
    title: 'E-Commerce Backend',
    category: 'Backend API',
    status: 'Backend System',
    summary:
      'RESTful e-commerce backend service covering product catalog, cart, order workflows, and relational data persistence.',
    overview:
      'A backend service designed around core e-commerce domain workflows—structuring product management, shopping cart state, order processing, and clean API boundaries.',
    architectureFocus: [
      'Layered controller, service, and repository separation',
      'Transactional order and inventory state transitions',
      'Structured REST endpoints with predictable error responses',
    ],
    techStack: ['Java', 'Spring Boot', 'Hibernate', 'JPA', 'MySQL', 'REST APIs'],
    repoUrl: '',
    liveUrl: '',
  },
  {
    slug: 'docbook',
    code: 'PRJ-02',
    title: 'DocBook',
    category: 'Backend & Scheduling',
    status: 'Application',
    summary:
      'Doctor appointment and booking system structured around scheduling workflows, patient records, and API endpoints.',
    overview:
      'A booking and scheduling application built to coordinate doctor availability, appointment requests, and user/patient management through a structured backend.',
    architectureFocus: [
      'Appointment slot and booking lifecycle modeling',
      'Role-aware access for patients and providers',
      'Persistent entity relationships and validation rules',
    ],
    techStack: ['Java', 'Spring Boot', 'JPA', 'MySQL', 'REST APIs'],
    repoUrl: '',
    liveUrl: '',
  },
  {
    slug: 'blogify',
    code: 'PRJ-03',
    title: 'Blogify',
    category: 'Web Application',
    status: 'Full-Stack / API',
    summary:
      'Blogging platform supporting article publishing, content management, and user interactions.',
    overview:
      'A content publishing platform focused on creating, organizing, and serving blog posts with clean data modeling and API-driven content delivery.',
    architectureFocus: [
      'Post, author, and comment domain modeling',
      'CRUD API endpoints with pagination and filtering patterns',
      'Clean separation of persistence and API DTOs',
    ],
    techStack: ['Java', 'Spring Boot', 'Hibernate', 'MySQL', 'REST APIs'],
    repoUrl: '',
    liveUrl: '',
  },
  {
    slug: 'hostel-mess-complaint-register',
    code: 'PRJ-04',
    title: 'Hostel Mess Complaint Register',
    category: 'Management System',
    status: 'Backend System',
    summary:
      'Issue tracking and complaint register system for logging, categorizing, and resolving hostel mess feedback.',
    overview:
      'A practical complaint management system enabling students to submit structured mess-related issues and allowing administrators to track resolution status.',
    architectureFocus: [
      'Ticket submission and status tracking lifecycle',
      'Structured categorization and administrative review flow',
      'Reliable persistence for auditability and history',
    ],
    techStack: ['Java', 'Spring Boot', 'JPA', 'MySQL', 'REST APIs'],
    repoUrl: '',
    liveUrl: '',
  },
  {
    slug: 'caching-proxy-cli',
    code: 'PRJ-05',
    title: 'Caching Proxy CLI',
    category: 'CLI & Networking',
    status: 'CLI Tool',
    summary:
      'Command-line HTTP caching proxy that forwards origin requests, caches responses, and serves repeat requests from cache.',
    overview:
      'A CLI-driven HTTP proxy server utility that intercepts incoming requests, fetches from an upstream origin on cache miss, stores responses, and serves cached hits with cache status headers.',
    architectureFocus: [
      'CLI argument parsing for port, origin, and cache clearing',
      'Request forwarding and response header inspection',
      'In-memory / local cache lookup and hit/miss signaling',
    ],
    techStack: ['Java', 'HTTP', 'CLI', 'Caching'],
    repoUrl: '',
    liveUrl: '',
  },
];

export function getProjectBySlug(slug) {
  return PROJECTS.find((project) => project.slug === slug);
}
