import type {
  ExperienceItem,
  ProfileData,
  ProjectItem,
  SkillItem,
} from '../types/portfolio';

export const FALLBACK_PROFILE: ProfileData = {
  displayName: 'SIVADHARSHINI J',
  name: 'Sivadharshini J',
  role: 'Full Stack Developer',
  tagline:
    "I'm an adaptable, fast-learning professional who brings creativity, clarity, and ownership to every task. I thrive under pressure, collaborate with ease, and stay committed to delivering standout results.",
  location: 'Cuddalore, India',
  availability: 'Open to Full-Time · Class of 2027',
  email: 'sivadharshini266@gmail.com',
  photoUrl: '/profile.jpeg',
  resumeUrl: '/Resume.pdf',
  socials: {
    github: 'https://github.com/sivadharshini-embermuse',
    linkedin: 'https://www.linkedin.com/in/sivadharshini-jayachandran/',
    website: '',
  },
  heroMeta: {
    requestMethod: 'GET',
    requestPath: '/api/profile',
    statusLabel: 'BROWSER LAYER · READY',
  },
  introPanels: [
    {
      id: 'panel-identity',
      index: '01',
      label: 'IDENTITY.TSX',
      title: 'AI & ML foundation, full-stack builder at heart.',
      body: "I'm a B.Tech student specializing in AI & ML (2023–2027) with a strong interest in full-stack development. I enjoy building real projects from scratch and exploring new AI tools that help me work smarter and finish tasks faster.",
      accent: 'electric',
    },
    {
      id: 'panel-community',
      index: '02',
      label: 'CODERS_CLUB.SPEC',
      title: 'Experimenting, solving problems, and mentoring peers.',
      body: "Coding is something I genuinely vibe with — I love experimenting, solving problems, and constantly improving my skills. I also run a coder's club in college where I train students in web development, which has helped me grow as a mentor and team player.",
      accent: 'warm',
    },
    {
      id: 'panel-principles',
      index: '03',
      label: 'MINDSET.MD',
      title: 'Creativity, clarity, and ownership.',
      body: 'Always excited to learn, create, and bring ideas to life through technology — adaptable under pressure and committed to delivering thoughtful, working software.',
      accent: 'electric',
      highlights: [
        'Building full-stack web apps from scratch',
        "Training students in web development at college Coder's Club",
        'Exploring AI tools to build smarter and faster',
      ],
    },
  ],
  recruiterSummary:
    "B.Tech AI & ML undergraduate at IFET College of Engineering (2023–2027) focused on full-stack web development with React.js, Node.js, JavaScript, Python, MySQL, and MongoDB. Former Web Development Intern at Macx Technologies and leader of the college Coder's Club, passionate about building clean, real-world web applications from scratch.",
};

export const FALLBACK_SKILLS: SkillItem[] = [
  {
    slug: 'react',
    name: 'React.js',
    category: 'frontend',
    method: 'GET',
    endpoint: '/api/skills/react',
    summary: 'Building responsive, component-driven interfaces and interactive full-stack frontends.',
    tools: ['React.js', 'JavaScript', 'Tailwind CSS', 'CSS'],
    usedIn: [
      {
        projectId: 'impact-analyzer',
        projectName: 'Impact Analyzer',
        context: 'Built the React + Vite frontend for uploading ZIP snapshots and exploring dependency risk scores.',
      },
      {
        projectId: 'aiml-lab-attendance',
        projectName: 'AIML Lab Attendance System',
        context: 'Built the automated check-in/out frontend and real-time cloud monitoring interface.',
      },
      {
        projectId: 'ecommerce-application',
        projectName: 'E-commerce Application',
        context: 'Developed the responsive storefront, product catalog, search filtering, and checkout UI.',
      },
    ],
    highlights: [
      'Reusable component architecture for dashboards and storefronts',
      'Mobile-first responsive layouts paired with CSS and Tailwind',
    ],
  },
  {
    slug: 'nodejs',
    name: 'Node.js',
    category: 'backend',
    method: 'GET',
    endpoint: '/api/skills/nodejs',
    summary: 'Powering REST APIs, authentication flows, and cloud-backed full-stack web applications.',
    tools: ['Node.js', 'Express', 'Babel AST', 'REST APIs', 'Postman'],
    usedIn: [
      {
        projectId: 'impact-analyzer',
        projectName: 'Impact Analyzer',
        context: 'Built the Express backend for Babel AST dependency graph parsing and BFS traversal.',
      },
      {
        projectId: 'aiml-lab-attendance',
        projectName: 'AIML Lab Attendance System',
        context: 'Handled automated time recording, usage calculation, and streamlined student auth flows.',
      },
      {
        projectId: 'ecommerce-application',
        projectName: 'E-commerce Application',
        context: 'Built backend endpoints for catalog queries and checkout workflows, tested with Postman.',
      },
    ],
    highlights: [
      'Structured API workflows verified end-to-end with Postman',
      'Seamless integration with Supabase and MongoDB',
    ],
  },
  {
    slug: 'javascript',
    name: 'JavaScript',
    category: 'frontend',
    method: 'GET',
    endpoint: '/api/skills/javascript',
    summary: 'Core language across interactive client logic, DOM filtering, and full-stack web apps.',
    tools: ['ES6+', 'DOM Manipulation', 'Async/Await', 'Fetch API'],
    usedIn: [
      {
        projectId: 'restaurant-website',
        projectName: 'Restaurant Website',
        context: 'Implemented interactive menu category filtering and the online table reservation flow.',
      },
      {
        projectId: 'ecommerce-application',
        projectName: 'E-commerce Application',
        context: 'Powered dynamic product search, filtering, and cart/checkout interactions.',
      },
    ],
    highlights: [
      'Clean asynchronous data handling across client and server',
      "Interactive UI features taught to peers at the college Coder's Club",
    ],
  },
  {
    slug: 'html',
    name: 'HTML',
    category: 'frontend',
    method: 'GET',
    endpoint: '/api/skills/html',
    summary: 'Semantic, accessible markup forming the foundation of responsive web experiences.',
    tools: ['HTML5', 'Semantic Layout', 'Forms'],
    usedIn: [
      {
        projectId: 'restaurant-website',
        projectName: 'Restaurant Website',
        context: 'Structured menu displays, category sections, and the online reservation form.',
      },
    ],
    highlights: [
      'Accessible forms and clean document structure',
      "Core web foundation taught during Coder's Club sessions",
    ],
  },
  {
    slug: 'css',
    name: 'CSS',
    category: 'frontend',
    method: 'GET',
    endpoint: '/api/skills/css',
    summary: 'Crafting modern, responsive layouts across mobile and desktop screens.',
    tools: ['CSS3', 'Tailwind CSS', 'Bootstrap', 'Flexbox / Grid'],
    usedIn: [
      {
        projectId: 'aiml-lab-attendance',
        projectName: 'AIML Lab Attendance System',
        context: 'Styled the clean attendance workflow and administrator monitoring interface.',
      },
      {
        projectId: 'restaurant-website',
        projectName: 'Restaurant Website',
        context: 'Delivered a fully responsive design across mobile, tablet, and desktop.',
      },
    ],
    highlights: [
      'Comfortable with vanilla CSS, Tailwind CSS, and Bootstrap',
      'Responsive layout systems focused on clarity and readability',
    ],
  },
  {
    slug: 'mongodb',
    name: 'MongoDB',
    category: 'database',
    method: 'GET',
    endpoint: '/api/skills/mongodb',
    summary: 'Flexible document storage for product catalogs, users, and full-stack web applications.',
    tools: ['MongoDB', 'Document Modeling', 'CRUD APIs'],
    usedIn: [
      {
        projectId: 'ecommerce-application',
        projectName: 'E-commerce Application',
        context: 'Persisted product catalog data and supported search filtering and checkout operations.',
      },
    ],
    highlights: [
      'Integrated with Node.js backends for dynamic full-stack apps',
      'Document structures designed for fast catalog reads and filtering',
    ],
  },
  {
    slug: 'mysql',
    name: 'MySQL',
    category: 'database',
    method: 'GET',
    endpoint: '/api/skills/mysql',
    summary: 'Relational database modeling, structured tables, and SQL querying.',
    tools: ['MySQL', 'SQL Queries', 'Relational Schemas'],
    usedIn: [],
    highlights: [
      'Relational schema design, joins, and structured data management',
      'Applied alongside AI & ML and full-stack coursework',
    ],
  },
  {
    slug: 'python',
    name: 'Python',
    category: 'ai-ml',
    method: 'GET',
    endpoint: '/api/skills/python',
    summary: 'Primary language for AI & ML services, defect prediction modeling, and rapid prototyping.',
    tools: ['Python', 'Flask', 'scikit-learn', 'HistGradientBoosting'],
    usedIn: [
      {
        projectId: 'impact-analyzer',
        projectName: 'Impact Analyzer',
        context: 'Built the Flask ML service and trained a HistGradientBoosting model on ~176K commits (test ROC-AUC 0.87, F1 0.54) with deterministic splits and fixed threshold leakage.',
      },
    ],
    highlights: [
      'Used throughout B.Tech AI & ML specialization (IFET College of Engineering)',
      'Exploring modern AI tools to work smarter and accelerate development',
    ],
  },
];

export const FALLBACK_PROJECTS: ProjectItem[] = [
  {
    id: 'impact-analyzer',
    stationCode: 'SVC-01',
    name: 'Impact Analyzer',
    subtitle: 'Hybrid change impact and risk analysis across codebase snapshots.',
    status: 'FULL STACK · ML',
    problem:
      'Manually reviewing changes between two codebase versions makes it difficult to see which downstream files depend on each modified file, gauge defect risk, and prioritize testing.',
    built:
      'Built a full-stack app with a React/Vite frontend, Node/Express backend, and Python Flask ML service. It compares two ZIP snapshots, parses source with Babel AST to build a dependency graph, traces direct and indirect dependents using BFS traversal, and combines that impact with code churn and a HistGradientBoosting defect prediction model to output per-file risk scores and testing recommendations.',
    tech: ['React', 'Vite', 'Node.js', 'Express', 'Babel', 'Python', 'Flask', 'scikit-learn'],
    result:
      'Trained a HistGradientBoosting model on about 176K commits with a time-based split (test ROC-AUC 0.87, F1 0.54). Found and fixed data leakage in threshold tuning and made the data splits deterministic.',
    links: {
      live: '',
      github: 'https://github.com/sivadharshini-embermuse/Hybrid_system_version_2',
    },
    accent: 'electric',
    architecture: {
      nodes: [
        { id: 'ui', label: 'React + Vite', sub: 'ZIP Diff UI', x: 80, y: 110, tone: 'electric' },
        { id: 'node', label: 'Node / Express', sub: 'Babel AST + BFS', x: 275, y: 110, tone: 'electric' },
        { id: 'ml', label: 'Flask ML API', sub: 'scikit-learn', x: 485, y: 55, tone: 'warm' },
        { id: 'out', label: 'Risk Report', sub: 'Scores & Tests', x: 485, y: 175, tone: 'warm' },
      ],
      edges: [
        { from: 'ui', to: 'node', label: '2 ZIP Snapshots' },
        { from: 'node', to: 'ml', label: 'Churn + Features' },
        { from: 'ml', to: 'out', label: 'Risk Score' },
        { from: 'node', to: 'out', label: 'BFS Dependents' },
      ],
    },
  },
  {
    id: 'aiml-lab-attendance',
    stationCode: 'SVC-02',
    name: 'AIML Lab Attendance System',
    subtitle: 'Replaces manual lab attendance with an automated check-in/out web app.',
    status: 'LIVE APP',
    problem:
      'Manual lab attendance tracking makes student check-ins, time logging, usage calculation, and administrator monitoring slow and error-prone.',
    built:
      'Built an automated check-in/out web application featuring automatic time recording and usage calculation, real-time cloud monitoring for administrators, and a streamlined authentication process for students.',
    tech: ['React.js', 'Node.js', 'Supabase', 'CSS'],
    result:
      'Replaced manual attendance sheets with automated check-in/out tracking and real-time cloud visibility for administrators.',
    links: {
      live: 'https://aiml-lab-attendance-system-wfuz.vercel.app/',
      github: 'https://github.com/sivadharshini-embermuse',
    },
    accent: 'warm',
    architecture: {
      nodes: [
        { id: 'student', label: 'Student UI', sub: 'React.js + CSS', x: 80, y: 110, tone: 'electric' },
        { id: 'api', label: 'Auth & API', sub: 'Node.js', x: 275, y: 110, tone: 'electric' },
        { id: 'admin', label: 'Admin Monitor', sub: 'Real-time View', x: 275, y: 215, tone: 'warm' },
        { id: 'cloud', label: 'Supabase', sub: 'Cloud Database', x: 485, y: 110, tone: 'warm' },
      ],
      edges: [
        { from: 'student', to: 'api', label: 'Check-in / out' },
        { from: 'api', to: 'cloud', label: 'Time & Usage' },
        { from: 'cloud', to: 'admin', label: 'Live Sync' },
      ],
    },
  },
  {
    id: 'ecommerce-application',
    stationCode: 'SVC-03',
    name: 'E-commerce Application',
    subtitle: 'A full-stack e-commerce platform for seamless online shopping.',
    status: 'FULL STACK',
    problem:
      'Shoppers need a smooth, mobile-friendly storefront with reliable product discovery, search filtering, and a secure checkout workflow.',
    built:
      'Built a full-stack e-commerce platform with responsive design for mobile and desktop, a robust product catalog and search filtering, secure checkout flows, and API testing verified with Postman.',
    tech: ['React.js', 'Node.js', 'Tailwind', 'MongoDB'],
    result:
      'Delivered an end-to-end responsive shopping experience backed by MongoDB and verified REST APIs.',
    links: {
      live: '',
      github: 'https://github.com/sivadharshini-embermuse',
    },
    accent: 'electric',
    architecture: {
      nodes: [
        { id: 'ui', label: 'Storefront UI', sub: 'React + Tailwind', x: 80, y: 110, tone: 'electric' },
        { id: 'api', label: 'REST API', sub: 'Node.js', x: 275, y: 110, tone: 'electric' },
        { id: 'postman', label: 'API Testing', sub: 'Postman Suite', x: 480, y: 55, tone: 'warm' },
        { id: 'mongo', label: 'MongoDB', sub: 'Product Catalog', x: 480, y: 175, tone: 'warm' },
      ],
      edges: [
        { from: 'ui', to: 'api', label: 'Search & Checkout' },
        { from: 'api', to: 'mongo', label: 'Query / Save' },
        { from: 'postman', to: 'api', label: 'Verify' },
      ],
    },
  },
  {
    id: 'restaurant-website',
    stationCode: 'SVC-04',
    name: 'Restaurant Website',
    subtitle: 'A modern online presence for a local restaurant (Savor Street).',
    status: 'RESPONSIVE WEB',
    problem:
      'A local restaurant needed an inviting, mobile-friendly website where customers can explore the menu effortlessly and reserve tables online.',
    built:
      'Built a modern, fully responsive website featuring an interactive menu display with category filtering, an integrated online table reservation system, and consistent layouts across all devices.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'],
    result:
      'Provided a polished digital storefront with interactive menu filtering and online table reservations.',
    links: {
      live: '',
      github: 'https://github.com/sivadharshini-embermuse',
    },
    accent: 'warm',
    architecture: {
      nodes: [
        { id: 'guest', label: 'Guest Browser', sub: 'Mobile / Desktop', x: 80, y: 110, tone: 'electric' },
        { id: 'menu', label: 'Menu Filter', sub: 'JavaScript', x: 280, y: 110, tone: 'electric' },
        { id: 'reserve', label: 'Reservation UI', sub: 'Bootstrap Forms', x: 485, y: 110, tone: 'warm' },
      ],
      edges: [
        { from: 'guest', to: 'menu', label: 'Filter Category' },
        { from: 'menu', to: 'reserve', label: 'Book Table' },
      ],
    },
  },
];

export const FALLBACK_EXPERIENCE: ExperienceItem[] = [
  {
    id: 'row_001',
    type: 'experience',
    role: 'Web Development Intern',
    org: 'Macx Technologies',
    location: '',
    period: 'Internship',
    summary:
      'Hands-on web development internship building responsive web interfaces and practicing real-world development workflows.',
    highlights: [
      'Worked on practical web development tasks with a focus on clarity, responsiveness, and ownership.',
      'Collaborated effectively to deliver clean, working features under deadline.',
    ],
    tags: ['HTML', 'CSS', 'JavaScript', 'Web Development'],
  },
  {
    id: 'row_002',
    type: 'experience',
    role: "Coder's Club Lead & Web Dev Mentor",
    org: 'IFET College of Engineering',
    location: '',
    period: '2023 – 2027',
    summary: "Run the college Coder's Club and train fellow students in web development fundamentals.",
    highlights: [
      'Guided peers through hands-on HTML, CSS, JavaScript, and project building.',
      'Strengthened mentorship, leadership, and collaborative teamwork skills.',
    ],
    tags: ['Mentorship', 'Web Development', 'Leadership'],
  },
  {
    id: 'row_003',
    type: 'education',
    role: 'B.Tech — AI & ML Specialization',
    org: 'IFET College of Engineering',
    location: '',
    period: '2023 – 2027',
    summary:
      'Undergraduate degree specializing in Artificial Intelligence & Machine Learning while actively developing full-stack web projects from scratch.',
    highlights: [
      'Combining AI & ML foundations with practical full-stack engineering.',
      'Expected graduation: 2027.',
    ],
    tags: ['AI & ML', 'Python', 'MySQL', 'Full Stack'],
  },
];
