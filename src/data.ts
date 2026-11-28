/* ------------------------------------------------------------------
   All portfolio content lives here. Edit this file, not the components.
   Sources: Anurag's GitHub profile README, his repos, and his earlier
   portfolio (portfolio-five-flame-11.vercel.app).
------------------------------------------------------------------- */

export const profile = {
  firstName: 'Anurag',
  fullName: 'Anurag Goyal',
  tag: 'Full-stack developer · MCA student',
  // The flip card in the hero cycles through these
  roles: ['Full-Stack Developer', 'Spring Boot Developer', 'React Developer', 'AI Builder'],
  intro:
    'I build Spring Boot backends, clean React frontends, and AI features that put LLMs to real use — with an engineer’s mindset, not just a coder’s.',
  location: 'Agra, India',
  timeZone: 'Asia/Kolkata',
  // Cut-out photo (transparent). Source PNG is in /image; this is the compressed web copy.
  portrait: '/assets/portrait.webp',
  portraitFallback: '/assets/hero_avatar.png',
  resumeUrl: 'https://portfolio-five-flame-11.vercel.app/Anurag_Goyal_Resume.pdf',
  stats: [
    { value: '24', label: 'Repos' },
    { value: 'MCA', label: 'Student' },
    { value: '2+', label: 'Stacks' },
  ],
};

export const links = {
  email: 'goyalanurag2005@gmail.com',
  github: 'https://github.com/Anurag20075',
  linkedin: 'https://www.linkedin.com/in/anurag-goyal-05929b317/',
  instagram: 'https://www.instagram.com/anurag.goyal.3158652/',
};

export type Project = {
  id: string;
  kind: string;
  name: string;
  short: string;
  description: string;
  tags: string[];
  githubUrl: string;
  liveUrl?: string;
  image?: string; // optional screenshot; without one a code-window visual is drawn
  file: string; // file name shown in the code-window visual
  lang: string;
};

const gh = (repo: string) => `https://github.com/Anurag20075/${repo}`;

export const projects: Record<string, Project> = {
  course: {
    id: 'course',
    kind: 'Full-stack app · in progress',
    name: 'Course Management System',
    short: 'Learning platform with secure auth',
    description:
      'Re-architecting a course platform: a refactored React frontend, JWT authentication with Spring Security on every API route, and an admin dashboard with full CRUD over courses and users, all on a cleanly layered backend.',
    tags: ['Spring Boot', 'React', 'MySQL', 'Spring Security', 'JWT'],
    githubUrl: gh('Course_APP'),
    file: 'CourseController.java',
    lang: 'Java',
  },
  blog: {
    id: 'blog',
    kind: 'Full-stack app',
    name: 'Full-Stack Blog Engine',
    short: 'Write, browse and manage blogs',
    description:
      'A blogging platform for writing and managing posts, with a custom admin dashboard for full CRUD and engagement tracking.',
    tags: ['React', 'Spring Boot', 'MySQL', 'REST API'],
    githubUrl: gh('Blog_Project'),
    file: 'BlogService.java',
    lang: 'Java',
  },
  shop: {
    id: 'shop',
    kind: 'Full-stack app',
    name: 'E-Commerce Platform',
    short: 'Secure store with Admin & Customer roles',
    description:
      'A full-stack shop with role-based access control: separate Admin and Customer permissions guard every sensitive API. Data moved from local PostgreSQL to Supabase Cloud with Supabase Auth, behind a responsive bento-grid UI.',
    tags: ['React', 'Spring Boot', 'Supabase', 'PostgreSQL', 'RBAC'],
    githubUrl: gh('E-Commerce'),
    file: 'Cart.jsx',
    lang: 'JavaScript',
  },
  books: {
    id: 'books',
    kind: 'Major college project',
    name: 'Semantic Book Recommender',
    short: 'Semantic search over 7,000+ books',
    description:
      'A context-aware book finder over 7,000+ books. A hybrid search pipeline combines ChromaDB vector similarity with relational filters, and a FastAPI backend runs the Hugging Face models asynchronously.',
    tags: ['React', 'FastAPI', 'ChromaDB', 'Hugging Face', 'Python'],
    githubUrl: gh('book-recommender'),
    file: 'recommender.py',
    lang: 'Python',
  },
  rag: {
    id: 'rag',
    kind: 'AI experiment',
    name: 'RAG Pipeline',
    short: 'Answers grounded in your documents',
    description:
      'Retrieval-augmented generation in Python: documents are chunked, embedded and retrieved so an LLM can answer from real context.',
    tags: ['Python', 'LangChain', 'Vector DB', 'Ollama'],
    githubUrl: gh('RAG'),
    file: 'rag_pipeline.py',
    lang: 'Python',
  },
  weather: {
    id: 'weather',
    kind: 'Web app',
    name: 'Weather App',
    short: '7-day weather for any Indian city',
    description:
      'Search any Indian city for a 7-day view of temperature, humidity, wind speed and conditions, pulled from a third-party weather API.',
    tags: ['React', 'Tailwind CSS', 'Weather API'],
    githubUrl: gh('Weather-Web'),
    file: 'Forecast.jsx',
    lang: 'JavaScript',
  },
  amazon: {
    id: 'amazon',
    kind: 'UI build',
    name: 'Amazon Clone',
    short: 'Storefront with live search and cart',
    description:
      'A responsive storefront clone with dynamic product listings, live search and an add/remove cart, all in plain JavaScript.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    githubUrl: gh('Amazon-Clone'),
    file: 'cart.js',
    lang: 'JavaScript',
  },
  banking: {
    id: 'banking',
    kind: 'Core Java',
    name: 'Banking System',
    short: 'Console banking app',
    description:
      'Create accounts, deposit, withdraw and search, with the code split cleanly into interface, processing and data-model layers.',
    tags: ['Java', 'OOP'],
    githubUrl: gh('Banking_Managment_System'),
    file: 'Proccessing.java',
    lang: 'Java',
  },
  library: {
    id: 'library',
    kind: 'Core Java',
    name: 'Library Management System',
    short: 'Pure-Java OOP, no frameworks',
    description:
      'Manage books and members and handle issue and return, built with core Java and object-oriented design only.',
    tags: ['Java', 'OOP'],
    githubUrl: gh('LibraryManagmentSystem'),
    file: 'Processingarea.java',
    lang: 'Java',
  },
};

export type Door = {
  slug: string;
  nav: string; // label in the top nav
  plate: string; // brass nameplate text
  title: string;
  kicker: string; // mono line under the title
  summary: string; // intro on the door's page
  color: string; // door paint
  list: string[];
  stack: string[];
  projects: string[]; // keys of `projects`
};

export const doors: Door[] = [
  {
    slug: 'full-stack',
    nav: 'Full-Stack',
    plate: 'Full-Stack',
    title: 'Full-Stack Development',
    kicker: 'React to Spring Boot to MySQL',
    summary:
      'Whole features, end to end: a React interface, a Spring Boot API behind it, and a MySQL database underneath.',
    color: '#2c4a86',
    list: [
      'End-to-end features, UI to database',
      'JWT authentication & secure APIs',
      'Admin dashboards with full CRUD',
      'Clean REST integration',
      'Deploys on Vercel',
    ],
    stack: ['React', 'Spring Boot', 'MySQL', 'Supabase', 'Tailwind CSS'],
    projects: ['course', 'blog', 'shop'],
  },
  {
    slug: 'backend',
    nav: 'Backend',
    plate: 'Backend',
    title: 'Backend & Java',
    kicker: 'Robust, scalable server logic',
    summary:
      'Backend first: Spring Boot APIs, solid authentication, tidy data models, and the core-Java and OOP foundations underneath.',
    color: '#57536b',
    list: [
      'Spring Boot REST APIs',
      'Spring Security, JWT & role-based access',
      'MySQL, PostgreSQL & Supabase',
      'Core Java & object-oriented design',
      'Endpoints tested in Postman',
    ],
    stack: ['Java', 'Spring Boot', 'MySQL', 'REST APIs', 'Postman'],
    projects: ['course', 'banking', 'library'],
  },
  {
    slug: 'frontend',
    nav: 'Frontend',
    plate: 'Frontend',
    title: 'Frontend Engineering',
    kicker: 'Fast, modern, clean UX',
    summary:
      'Responsive React interfaces with clean UX and considered motion, wired to real APIs.',
    color: '#5f8a70',
    list: [
      'Responsive React interfaces',
      'Tailwind CSS layouts',
      'Motion with Framer Motion',
      'Live data from third-party APIs',
      'Search & cart logic in plain JS',
    ],
    stack: ['React', 'JavaScript', 'Tailwind CSS', 'Framer Motion', 'HTML & CSS'],
    projects: ['weather', 'amazon', 'shop'],
  },
  {
    slug: 'ai',
    nav: 'AI & LLMs',
    plate: 'AI & LLMs',
    title: 'AI Integration',
    kicker: 'LLMs wired into real products',
    summary:
      'Semantic search, RAG and local LLMs, used to build features people can use — not just demos.',
    color: '#b85a2b',
    list: [
      'Semantic & hybrid search (ChromaDB)',
      'RAG pipelines with LangChain',
      'Local LLMs with Ollama',
      'Zero-shot classification',
      'Model serving with FastAPI',
    ],
    stack: ['Python', 'FastAPI', 'LangChain', 'Ollama', 'Vector DBs'],
    projects: ['books', 'rag'],
  },
];

export type Chapter = {
  year: string;
  range: string;
  title: string;
  place: string;
  points: string[];
};

// Newest first: the section travels "back in time". Dates come from his GitHub history.
export const story: Chapter[] = [
  {
    year: 'Next',
    range: 'Current growth focus',
    title: 'Systems used by thousands',
    place: 'Not just projects seen by recruiters',
    points: [
      'Going deeper on microservices, Spring Security (JWT & auth flows) and Docker deployments.',
      'Building RAG pipelines and LLM applications.',
    ],
  },
  {
    year: '2026',
    range: 'Jun 2026 – now',
    title: 'Graduated, now doing MCA',
    place: 'BCA complete · MCA in progress',
    points: [
      'Completed my Bachelor of Computer Applications in June 2026.',
      'Now pursuing a Master of Computer Applications (MCA).',
    ],
  },
  {
    year: '2026',
    range: 'Feb – Aug 2026',
    title: 'Full-stack & AI builds',
    place: 'Spring Boot · React · LLMs',
    points: [
      'Built a Course Management System (Spring Boot, React, MySQL) and an e-commerce platform.',
      'Started building RAG pipelines in Python; shipped agency and gym websites.',
    ],
  },
  {
    year: '2025',
    range: 'Dec 2025',
    title: 'Major college project',
    place: 'BCA · Dr. MPS College, Agra',
    points: [
      'Built the Semantic Book Recommender: hybrid vector search over 7,000+ books with FastAPI and ChromaDB.',
      'Built during my BCA at Dr. MPS College, Agra.',
    ],
  },
  {
    year: '2025',
    range: 'Aug 2025',
    title: 'Going deep on Java',
    place: 'Core Java & OOP',
    points: [
      'Built banking, library and student management systems.',
      'Followed with quiz, notes and to-do apps, all in pure Java.',
    ],
  },
  {
    year: '2025',
    range: 'Jul 2025',
    title: 'First projects shipped',
    place: 'HTML · CSS · JavaScript · React',
    points: [
      'Launched a calculator, a tic-tac-toe game and an Amazon clone.',
      'Built a weather app and a blog app, then my first portfolio.',
    ],
  },
  {
    year: '2024',
    range: 'Nov 2024',
    title: 'Hello, GitHub',
    place: 'Where it began',
    points: ['Joined GitHub and started building in public.'],
  },
  {
    year: '2023',
    range: '2023',
    title: 'Started BCA',
    place: 'Dr. MPS College, Agra',
    points: ['Began my Bachelor of Computer Applications, and with it Java, DSA and SQL.'],
  },
];

export const toolbox = [
  'Java', 'Spring Boot', 'Spring Security', 'React', 'MySQL', 'Supabase', 'ChromaDB', 'Tailwind CSS', 'Framer Motion', 'REST APIs',
  'Python', 'FastAPI', 'LangChain', 'Ollama', 'Vector DBs', 'Git', 'Postman', 'Vercel',
];
