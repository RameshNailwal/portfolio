export const personal = {
  name: 'Ramesh Nailwal',
  title: 'Frontend Developer',
  tagline: 'Building Responsive & Scalable Web Experiences',
  summary:
    'Frontend Developer with 3+ years of professional experience building responsive, scalable web applications using ReactJS, JavaScript, and modern state management tools. Proven expertise in REST API integration, performance optimization, and delivering production-ready UI solutions.',
  email: 'rajnailwal2080@gmail.com',
  phone: '+91-9896732080',
  location: 'Rohtak, Haryana, India',
  linkedin: 'https://www.linkedin.com/in/rameshnailwal/',
  github: 'https://github.com/rameshnailwal',
  avatar: 'https://ui-avatars.com/api/?name=Ramesh+Nailwal&background=7c3aed&color=fff&size=200',
};

export const skills = [
  { category: 'Frontend Frameworks', items: ['ReactJS', 'React Native', 'Zustand'], level: 90 },
  { category: 'Languages', items: ['JavaScript ES6+', 'HTML5', 'CSS3'], level: 92 },
  { category: 'Styling & UI', items: ['Tailwind CSS', 'Responsive Design', 'PWAs'], level: 88 },
  { category: 'API & State', items: ['RESTful APIs', 'React Query', 'Async Fetching'], level: 85 },
  { category: 'Tools & Practices', items: ['Git', 'GitHub', 'Performance Optimization', 'Debugging'], level: 87 },
];

export const experience = [
  {
    role: 'Frontend Developer',
    company: 'HertzAI',
    location: 'Chennai, Tamil Nadu, India',
    period: 'Jan 2023 – Present',
    current: true,
    bullets: [
      'Developed and maintained responsive web applications with ReactJS, implementing modern state management via React Query and Zustand',
      'Built reusable, modular UI components following best practices and design patterns, improving code maintainability by 40%',
      'Integrated RESTful APIs for real-time data synchronization and executed efficient data fetching strategies',
      'Enhanced frontend performance, reducing page load times by 30% through code splitting and lazy loading',
      'Ensured cross-browser compatibility and responsive design across desktop, tablet, and mobile devices',
    ],
  },
  {
    role: 'Frontend Developer Intern',
    company: 'HertzAI',
    location: 'Chennai, Tamil Nadu, India',
    period: 'Jun 2022 – Nov 2022',
    current: false,
    bullets: [
      'Collaborated with design and backend teams to deliver production-ready UI features and components',
      'Debugged, tested, and improved frontend components ensuring high code quality and performance',
      'Applied responsive layouts using HTML5, CSS3, and JavaScript for enhanced user experience',
      'Participated in code reviews and followed agile development methodologies',
    ],
  },
];

export const projects = [
  {
    title: 'HertzAI Chat Platform',
    tech: ['ReactJS', 'REST APIs', 'JavaScript', 'Tailwind CSS'],
    type: 'Company Project',
    url: 'https://hevolvechat.hertzai.com',
    bullets: [
      'Developed a real-time chat-based web application with modular UI components',
      'Implemented state management using React Query for efficient API data caching and synchronization',
      'Streamlined application performance, achieving smooth real-time user interactions and reduced latency',
      'Ensured responsive design and cross-browser compatibility across all major browsers',
    ],
  },
  {
    title: 'HevolveAI Platform',
    tech: ['ReactJS', 'JavaScript', 'Tailwind CSS', 'HTML'],
    type: 'Company Project',
    url: 'https://hevolveai.com',
    bullets: [
      'Built and maintained a modern web platform with scalable architecture',
      'Designed reusable UI components with Tailwind CSS following design system principles',
      'Applied Progressive Web App (PWA) features for enhanced mobile experience',
      'Improved page load speed by 35% through performance optimization and efficient rendering',
    ],
  },
];

export const education = [
  {
    degree: 'Bachelor of Technology in Computer Science & Engineering',
    institution: 'Matu Ram Institute of Engineering & Management',
    location: 'Rohtak, Haryana, India',
    period: '2019 – 2023',
  },
  {
    degree: 'Diploma in Computer Science & Engineering',
    institution: 'Chhotu Ram Polytechnic',
    location: 'Rohtak, Haryana, India',
    period: '2016 – 2019',
  },
];

export const stats = [
  { label: 'Years Experience', value: '3+' },
  { label: 'Projects Delivered', value: '10+' },
  { label: 'Performance Gain', value: '35%' },
  { label: 'Code Maintainability', value: '+40%' },
];
