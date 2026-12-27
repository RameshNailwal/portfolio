export const personal = {
  name: 'Ramesh Nailwal',
  title: 'React Native & Frontend Developer',
  tagline: 'Building Responsive Mobile & Web Experiences',
  summary:
    'React Native & Frontend Developer with 4+ years of React.js and 2 years of React Native at HertzAI — building the front end of the HevolveAI web platform and its Android app, live on Google Play as Nunba. Specialized in component-driven architecture with React Hooks and reusable UI, modern state management (Zustand, React Query), and async data flows built on Promises, async/await, Axios, and REST APIs. Strong focus on frontend performance — code splitting, React.lazy & Suspense, lazy loading, and memoization — having reduced page load times by 35% on production modules.',
  email: 'rameshnailwal27@gmail.com',
  phone: '+91-9896732080',
  location: 'Rohtak, Haryana, India',
  linkedin: 'https://www.linkedin.com/in/rameshnailwal/',
  github: 'https://github.com/rameshnailwal',
  portfolio: 'https://portfolio-fawn-xi-74.vercel.app',
  avatar: 'https://ui-avatars.com/api/?name=Ramesh+Nailwal&background=7c3aed&color=fff&size=200',
};

export const skills = [
  {
    category: 'Mobile (React Native)',
    items: ['React Native', 'Android', 'React Navigation', 'Push Notifications (FCM)', 'Deep Linking', 'AsyncStorage', 'NetInfo', 'FlatList Optimization', 'Hermes', 'i18next'],
    level: 85,
  },
  {
    category: 'Core Frontend',
    items: ['ReactJS', 'JavaScript ES6+', 'HTML5', 'CSS3', 'Responsive Design', 'Cross-Browser Compatibility', 'PWA', 'Web Accessibility'],
    level: 92,
  },
  {
    category: 'React Ecosystem',
    items: ['React Hooks', 'Custom Hooks', 'Context API', 'React Router', 'Error Boundaries', 'Component Composition', 'Controlled Forms'],
    level: 90,
  },
  {
    category: 'State Management',
    items: ['Zustand', 'React Query', 'Context API', 'Server vs. Client State'],
    level: 88,
  },
  {
    category: 'Async & APIs',
    items: ['Promises', 'Async/Await', 'Fetch API', 'Axios', 'REST APIs', 'JSON', 'AbortController', 'Debouncing & Throttling', 'Caching & Invalidation'],
    level: 89,
  },
  {
    category: 'Performance',
    items: ['Code Splitting', 'Lazy Loading', 'React.lazy & Suspense', 'Memoization', 'Bundle Optimization', 'Re-render Reduction', 'DevTools Profiling'],
    level: 87,
  },
  {
    category: 'Styling & UI',
    items: ['Tailwind CSS', 'Bootstrap', 'Flexbox', 'CSS Grid', 'Design Systems', 'Component Reusability', 'Figma-to-Code'],
    level: 90,
  },
  {
    category: 'Tools & Practices',
    items: ['Git', 'GitHub', 'Vite', 'npm', 'VS Code', 'Postman', 'Chrome DevTools', 'Vercel', 'Agile/Scrum', 'Code Reviews'],
    level: 88,
  },
];

export const experience = [
  {
    role: 'React Native & Frontend Developer',
    company: 'HertzAI',
    location: 'Chennai, Tamil Nadu (Remote)',
    period: 'Nov 2022 – Present',
    current: true,
    bullets: [
      'Develop and maintain production ReactJS applications for the HertzAI and HevolveAI platforms, delivering user-facing modules that serve live customer traffic',
      'Build the front end of the HevolveAI Android app in React Native — screens, navigation, state management, and API integration — live on Google Play as Nunba',
      'Translate Figma designs into pixel-accurate, accessible web and mobile interfaces in close collaboration with designers and product stakeholders',
      'Participate in Agile sprints, peer code reviews, and Git/GitHub version-control workflows to ship reliable, well-tested releases',
    ],
  },
  {
    role: 'Frontend Developer Intern',
    company: 'HertzAI',
    location: 'Chennai, Tamil Nadu (Remote)',
    period: 'Jun 2022 – Nov 2022',
    current: false,
    bullets: [
      'Contributed to the same HertzAI and HevolveAI platforms, delivering production-level features directly to live releases during the internship',
      'Built responsive UI components in ReactJS, HTML5, CSS3, Bootstrap, and JavaScript; debugged and tested for quality and performance using Chrome DevTools',
      'Collaborated with senior developers to learn scalable component patterns and adopt team coding standards',
    ],
  },
];

export const projects = [
  {
    title: 'HevolveAI — Mobile App (Nunba)',
    tech: ['React Native', 'JavaScript', 'Zustand', 'React Navigation', 'Axios', 'Firebase', 'Jest'],
    type: 'Company Project · Mobile Front End',
    url: 'https://play.google.com/store/apps/details?id=com.hertzai.hevolve',
    bullets: [
      'Built the React Native front end of an Android app with AI tutors, teacher avatars, and AI video chat; live on Google Play as Nunba with 1K+ downloads and a 4.4-star rating',
      'Structured app flows with React Navigation and reusable, responsive screens, managing state with Zustand and AsyncStorage',
      'Integrated REST APIs with Axios, with loading, error, and offline handling using NetInfo',
      'Implemented push notifications with Firebase Cloud Messaging and deep linking for OAuth sign-in redirects',
      'Tuned FlatList and screen performance on Hermes, wrote Jest tests, and localized the app for 10+ Indian languages with i18next',
    ],
  },
  {
    title: 'HevolveAI — AI Learning Platform',
    tech: ['ReactJS', 'Tailwind CSS', 'React Query', 'REST API', 'PWA'],
    type: 'Company Project',
    url: 'https://hevolveai.com',
    bullets: [
      'Built and maintained user-facing modules of a live AI-based SaaS platform serving real customer traffic, owning features end-to-end from Figma handoff through production release',
      'Reduced page load times by 35% via route-level code splitting with React.lazy & Suspense, lazy loading, and optimized React Query caching and invalidation',
      'Implemented PWA support for installability and offline-tolerant asset caching, improving repeat-visit performance',
      'Consumed REST APIs with Axios and async/await, handling loading, error, and empty states consistently across data-driven views',
    ],
  },
  {
    title: 'HertzAI Chat Platform',
    tech: ['ReactJS', 'React Query', 'Zustand', 'Axios', 'Tailwind CSS'],
    type: 'Company Project',
    url: 'https://hevolvechat.hertzai.com',
    bullets: [
      'Developed a real-time AI chat application with a modular, reusable UI, managing server state via React Query and client/UI state via Zustand',
      'Engineered efficient API caching, background refetching, and cache invalidation to minimize redundant network calls and keep conversations responsive',
      'Handled asynchronous request lifecycles with Promises and async/await, structured error handling, and request cancellation to prevent race conditions',
      'Delivered full responsive and cross-browser support across mobile, tablet, and desktop breakpoints',
    ],
  },
  {
    title: 'Todo Management App',
    tech: ['ReactJS', 'Node.js', 'Express.js', 'MongoDB', 'REST API'],
    type: 'Full-Stack (MERN)',
    url: 'https://github.com/rameshnailwal',
    bullets: [
      'Built a full-stack MERN application with complete CRUD operations backed by a RESTful Express API and MongoDB persistence',
      'Structured the React frontend around reusable components and async/await API calls with loading and error handling',
      'Maintained a clean, modular codebase for easy maintenance and scaling',
    ],
  },
  {
    title: 'Weather Forecast App',
    tech: ['ReactJS', 'Axios', 'Fetch API', 'REST API'],
    type: 'Personal Project',
    url: 'https://github.com/rameshnailwal',
    bullets: [
      'Developed a real-time weather application with dynamic city search and third-party REST API integration via Axios and the Fetch API',
      'Managed asynchronous request states with Promises and async/await',
      'Delivered a responsive UI optimized for mobile and desktop',
    ],
  },
  {
    title: 'Portfolio Website',
    tech: ['ReactJS', 'Tailwind CSS', 'Vercel'],
    type: 'Personal Project',
    url: 'https://portfolio-fawn-xi-74.vercel.app',
    bullets: [
      'Built and deployed a personal portfolio with Home, About, Skills, Experience, Projects, Education, and Contact sections',
      'Crafted a responsive, component-driven layout with Tailwind CSS',
      'Hosted and continuously delivered on Vercel',
    ],
  },
];

export const education = [
  {
    degree: 'B.Tech — Computer Science & Engineering',
    institution: 'Matu Ram Institute of Engineering & Management',
    location: 'Rohtak, Haryana, India',
    period: '2019 – 2022',
  },
  {
    degree: 'Diploma — Computer Engineering',
    institution: 'Chhottu Ram Polytechnic',
    location: 'Rohtak, Haryana, India',
    period: '2016 – 2019',
  },
];

export const certifications = [
  { name: 'Frontend Developer (React) Certificate', issuer: 'HackerRank', date: 'Jan 2026' },
  { name: 'Introduction to Programming — HTML & CSS', issuer: 'LearnCodeOnline.in', date: 'Mar 2022' },
];

export const languages = [
  { name: 'English', level: 'Professional Working Proficiency' },
  { name: 'Hindi', level: 'Native Proficiency' },
];

export const stats = [
  { label: 'Years Experience', value: '4+' },
  { label: 'Projects Delivered', value: '5+' },
  { label: 'Performance Gain', value: '35%' },
  { label: 'App Downloads on Google Play', value: '1K+' },
];
