/* ------------------------------------------------------------------
   All portfolio content lives here. Edit this file, not the components.
   Anything marked TODO is a placeholder carried over from the old site.
------------------------------------------------------------------- */

export const profile = {
  firstName: 'Anurag',
  fullName: 'Anurag Goyal',
  tag: 'Independent Developer',
  // The flip card in the hero cycles through these
  roles: ['Software Developer', 'Full-Stack Developer', 'Frontend Engineer', 'Problem Solver'],
  intro:
    'Computer Science graduate building clean, fast, user-centric web products — from interface to API.',
  // Shown in the nav pill. TODO: change if you are not on Indian time.
  timeZone: 'Asia/Kolkata',
  // Cut-out photo (transparent). Source PNG is in /image; this is the compressed web copy.
  portrait: '/assets/portrait.webp',
  portraitFallback: '/assets/hero_avatar.png',
  resumeUrl: '#', // TODO: link to your resume PDF
  stats: [
    { value: '25+', label: 'Projects' },
    { value: '4+', label: 'Years' },
    { value: '1.2K+', label: 'Commits' },
  ],
};

export const links = {
  email: 'hello@arjundev.com', // TODO
  github: 'https://github.com', // TODO
  linkedin: 'https://linkedin.com', // TODO
  twitter: 'https://twitter.com', // TODO
};

export type Project = {
  id: string;
  kind: string;
  name: string;
  short: string;
  description: string;
  tags: string[];
  image: string;
  githubUrl: string;
  liveUrl: string;
};

export const projects: Record<string, Project> = {
  saas: {
    id: 'saas',
    kind: 'Web app',
    name: 'SaaS Analytics Dashboard',
    short: 'Real-time analytics for SaaS products',
    description:
      'Active-user tracking, metric widgets, customisable graphs and billing transaction flows, in one real-time dashboard.',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Recharts'],
    image: '/assets/saas_dashboard.png',
    githubUrl: 'https://github.com', // TODO
    liveUrl: 'https://demo.com', // TODO
  },
  ai: {
    id: 'ai',
    kind: 'AI tool',
    name: 'AI Content Generator',
    short: 'Writing helper powered by OpenAI',
    description:
      'Template-driven content generator that drafts marketing copy and blog posts and summarises long reports using OpenAI models.',
    tags: ['Next.js', 'OpenAI API', 'Tailwind CSS', 'Framer Motion'],
    image: '/assets/ai_generator.png',
    githubUrl: 'https://github.com', // TODO
    liveUrl: 'https://demo.com', // TODO
  },
  shop: {
    id: 'shop',
    kind: 'Full-stack build',
    name: 'E-Commerce Platform',
    short: 'Premium storefront with admin',
    description:
      'Product catalogue, persistent cart state, Stripe checkout and an admin dashboard for orders and inventory.',
    tags: ['Next.js', 'MongoDB', 'Stripe', 'Redux Toolkit'],
    image: '/assets/ecommerce_platform.png',
    githubUrl: 'https://github.com', // TODO
    liveUrl: 'https://demo.com', // TODO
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
    slug: 'frontend',
    nav: 'Frontend',
    plate: 'Frontend',
    title: 'Frontend Engineering',
    kicker: 'Pixel-perfect, fast, accessible',
    summary:
      'Responsive, accessible interfaces with clean component architecture, considered motion and Core Web Vitals that stay green.',
    color: '#2c4a86',
    list: [
      'Component architecture & state',
      'Responsive layouts & design systems',
      'Micro-interactions with Framer Motion',
      'Accessibility & semantic, SEO-ready markup',
      'Performance: lazy loading, code splitting',
    ],
    stack: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    projects: ['saas', 'ai'],
  },
  {
    slug: 'full-stack',
    nav: 'Full-Stack',
    plate: 'Full-Stack',
    title: 'Full-Stack Development',
    kicker: 'End to end, from schema to ship',
    summary:
      'Whole features built end to end: the interface, the secure server layer between, and the deployment pipeline behind it.',
    color: '#57536b',
    list: [
      'Feature architecture, end to end',
      'Auth & secure server layers',
      'State sync & error-handling pipelines',
      'Payments & checkout flows',
      'Docker, Vercel & CI/CD deploys',
    ],
    stack: ['Next.js', 'Node.js', 'Express', 'PostgreSQL', 'MongoDB', 'Docker'],
    projects: ['shop', 'saas'],
  },
  {
    slug: 'backend',
    nav: 'Backend',
    plate: 'Backend & APIs',
    title: 'Backend & APIs',
    kicker: 'Secure, scalable server logic',
    summary:
      'Server-side architecture that stays readable: well-shaped APIs, solid auth, efficient queries and tidy third-party integrations.',
    color: '#5f8a70',
    list: [
      'REST & GraphQL API design',
      'JWT authentication & middleware',
      'Validation & data parsing',
      'Database design & query optimisation',
      'Real-time with WebSockets',
    ],
    stack: ['Node.js', 'Express', 'GraphQL', 'Prisma', 'Mongoose', 'Supabase'],
    projects: ['shop', 'ai'],
  },
  {
    slug: 'ai',
    nav: 'AI Tools',
    plate: 'AI Tools',
    title: 'AI Integration',
    kicker: 'LLMs wired into real workflows',
    summary:
      'Practical, intelligence-driven features — generation, contextual search and automation — built straight into web products.',
    color: '#b85a2b',
    list: [
      'OpenAI API integration',
      'LangChain & retrieval (RAG)',
      'Vector databases (Pinecone)',
      'Local LLMs with Ollama',
      'Prompt engineering & agent workflows',
    ],
    stack: ['OpenAI API', 'LangChain', 'Pinecone', 'Ollama'],
    projects: ['ai'],
  },
];

export type Chapter = {
  year: string;
  range: string;
  title: string;
  place: string;
  points: string[];
};

// Newest first: the section travels "back in time".
export const story: Chapter[] = [
  {
    year: 'Next',
    range: 'From here on',
    title: 'Future goals',
    place: 'Building what is next',
    points: [
      'Keep learning and designing systems that scale.',
      'Build SaaS products that make a real, positive impact.',
    ],
  },
  {
    year: '2024',
    range: '2024',
    title: 'Full-stack developer',
    place: 'Independent',
    points: [
      'Started shipping complex full-stack projects with robust APIs.',
      'Began integrating AI helpers into everyday web workflows.',
    ],
  },
  {
    year: '2023',
    range: '2023',
    title: 'Freelancing',
    place: 'Remote, global clients',
    points: [
      'Took on freelance contracts with clients around the world.',
      'Built bespoke landing pages and administrative UIs.',
    ],
  },
  {
    year: '2022',
    range: '2022',
    title: 'First internship',
    place: 'Frontend developer intern',
    points: [
      'Joined a product-based company as a frontend intern.',
      'Contributed to customer-facing user flows.',
    ],
  },
  {
    year: '2021',
    range: '2021',
    title: 'Computer Science',
    place: 'Undergraduate degree',
    points: [
      'Started my CS degree.',
      'Learned data structures, algorithms, databases and structured coding practices.',
    ],
  },
  {
    year: '2020',
    range: '2020',
    title: 'Started coding',
    place: 'Where it began',
    points: [
      'Wrote my first HTML, CSS and JavaScript.',
      'Fell in love with putting logic on a screen.',
    ],
  },
];

export const toolbox = [
  'React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB',
  'PostgreSQL', 'Prisma', 'Docker', 'Git', 'Figma', 'Framer Motion', 'OpenAI API',
];
