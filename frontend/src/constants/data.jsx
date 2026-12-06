import {
  SiCloudinary,
  SiCplusplus,
  SiCss3,
  SiDocker,
  SiExpo,
  SiExpress,
  SiFastapi,
  SiFirebase,
  SiGit,
  SiGithub,
  SiGooglegemini,
  SiHtml5,
  SiJavascript,
  SiLeetcode,
  SiMongodb,
  SiMongoose,
  SiMysql,
  SiNetlify,
  SiNextdotjs,
  SiNodedotjs,
  SiPostman,
  SiPython,
  SiReact,
  SiRender,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from 'react-icons/si';
import { FaEnvelope, FaGithub, FaInstagram, FaJava, FaLinkedinIn } from 'react-icons/fa';

import BShop from '../assets/BshopLogo.png';
import BhavoLogo from '../assets/BhavoLogo.png';
import MedicareAiLogo from '../assets/MedicareAiLogo.jpg';
import RockPaperScissor from '../assets/RockPaperScissorGame.png';
import TickTaskLogo from '../assets/TickTaskLogo.png';
import YouTubeLogo from '../assets/youtube_logo.png';
import UiDesignCert from '../assets/UiDesign.png';
import FullStackCert from '../assets/web_development_certificate.png';
import MernStackCert from '../assets/MernStackCertificate.png';
import TwoSquareCertImg from '../assets/2Square_Studio_Internship_Certificate.png';
import TwoSquareCertPdf from '../assets/2Square_Studio_Internship_Certificate.pdf';

export const profile = {
  brand: 'Bhavendra.',
  watermark: 'BHAVENDRA',
  fullName: 'Bhavendra Kumar',
  legalName: 'Bhavendra Kumar Yarramalla',
  role: 'Full-Stack & Applied AI Builder',
  location: 'India · IST',
  email: 'bhavendrakumar007@gmail.com',
  status: 'Open to Opportunities',
  aboutHeading: "Hey, I'm Bhavendra Kumar Yarramalla",
  aboutParagraphs: [
    'a Computer Science student, product-building enthusiast, and professional "what if we built this?" thinker. I like finding everyday problems, poking at them until they reveal their secrets, and turning the best ideas into actual software.',
    "Sometimes that means building a full-stack app. Sometimes it means giving an application an AI-powered brain. Either way, I want to build things people can genuinely use, not just projects that look pretty in a screenshot.",
  ],
  aboutQuote:
    'I don’t want to just write code that runs. I want to build products that make someone go, "Wait… this actually makes my life easier."',
  aboutFootnote:
    "Currently learning, experimenting, breaking things, fixing them, and repeating the cycle. That's the fun part.",
  closingTitle: 'Thanks for Visiting',
  closingMessage:
    'Thanks for stopping by! Feel free to explore my repositories and connect with me.',
  closingTagline: 'Building, learning, and improving one project at a time.',
};

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'expertise', label: 'Expertise' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const heroContent = {
  eyebrowPrefix: "HI, I'M ",
  eyebrowName: 'BHAVENDRA',
  headingTop: 'SOFTWARE',
  headingBottom: 'DEVELOPER.',
  subtitle: '// AI BUILDER & PRODUCT THINKER',
  mainDescription:
    'I build full-stack applications and AI-powered solutions that turn practical problems into useful, intuitive digital experiences.',
  rightLabel: '// TURNING IDEAS INTO WORKING SOFTWARE',
  rightDescription:
    'Building thoughtful digital experiences through engineering, problem-solving, and creativity.',
  status: profile.status,
  location: profile.location,
};

export const heroTitles = [
  { id: '01', top: 'SOFTWARE', bottom: 'DEVELOPER.' },
  { id: '02', top: 'FULL-STACK', bottom: 'DEVELOPER.' },
  { id: '03', top: 'APPLIED AI', bottom: 'DEVELOPER.' },
  { id: '04', top: 'PRODUCT', bottom: 'BUILDER.' },
];

export const heroChapters = [
  {
    id: '01',
    label: 'THE DEVELOPER',
    heading: 'Building with purpose.',
    description:
      "I'm a Computer Science student passionate about software development and creating useful digital products.",
  },
  {
    id: '02',
    label: 'WHAT I BUILD',
    heading: 'From web apps to AI.',
    description:
      'I develop full-stack applications, backend systems, and AI-powered workflows that address real-world needs.',
  },
  {
    id: '03',
    label: 'HOW I THINK',
    heading: 'Understand. Build. Improve.',
    description:
      'I turn problems into practical solutions through thoughtful design, clean implementation, and continuous iteration.',
  },
];

export const playgroundPillars = [
  {
    title: 'Full-Stack',
    subtitle: 'REACT · NEXT.JS · TYPESCRIPT · BACKEND',
    desc: 'Connecting frontend interfaces, APIs, and databases so everything works seamlessly together.',
  },
  {
    title: 'AI-Powered Apps',
    subtitle: 'GEMINI · OCR · CONVERSATIONAL AI',
    desc: 'Exploring how AI can make software more useful, understandable, and human-friendly.',
  },
  {
    title: 'Product Engineering',
    subtitle: 'QUESTION · BUILD · TEST · IMPROVE',
    desc: 'Starting with the real problem, questioning the obvious solution, and iterating thoughtfully.',
  },
];

export const interests = [
  'Full-Stack Software Engineering',
  'Applied AI and Generative AI',
  'Backend Development and API Design',
  'Building useful web and mobile products',
  'Data Structures and Algorithms',
];

export const buildApproach = [
  'Understand the user problem and requirements.',
  'Break the solution into smaller features.',
  'Choose technologies that fit the problem.',
  'Build, test, and improve the application.',
  'Review feedback and iterate.',
];

export const aiSectionContent = {
  eyebrow: '// 02. INTELLIGENT SOFTWARE DEVELOPMENT',
  heading: 'AI-Powered Development.',
  supportingHeading: 'Building smarter applications with AI.',
  description:
    'I integrate modern AI capabilities into software applications—from LLM-powered experiences and intelligent document processing to conversational interfaces and multimodal AI workflows. My focus is turning AI capabilities into practical features that solve real problems.',
};

export const appliedAiAreas = [
  {
    number: '01',
    code: '// 01',
    area: 'AI Integration & Assistants',
    status: 'Hands-on experience',
    description:
      'Building intelligent application experiences using LLMs, generative AI, and conversational assistants. Integrating AI models into software to generate contextual responses, explanations, summaries, and useful interactions.',
    technologies: [
      'Gemini API',
      'LLMs',
      'Generative AI',
      'Prompt Engineering',
      'AI Assistants',
    ],
  },
  {
    number: '02',
    code: '// 02',
    area: 'Document & Multimodal AI',
    status: 'Applied in projects',
    description:
      'Applying OCR, document processing, and image analysis to transform unstructured information into useful insights and AI-powered application experiences.',
    technologies: [
      'OCR',
      'Document Intelligence',
      'Text Extraction',
      'Image Analysis',
      'Vision Models',
    ],
  },
  {
    number: '03',
    code: '// 03',
    area: 'AI Workflows & RAG',
    status: 'Workflows · Exploring RAG',
    isExploring: true,
    description:
      'Designing AI-powered workflows and exploring retrieval-based systems that combine application logic, embeddings, and relevant external context to support context-aware applications.',
    technologies: [
      'API Integration',
      'Workflow Design',
      'RAG',
      'Embeddings',
      'Vector Search',
    ],
  },
];

export const aiDevelopmentApproach = [
  {
    step: '01',
    title: 'IDENTIFY',
    description:
      'Understand the problem and choose an appropriate AI capability.',
  },
  {
    step: '02',
    title: 'INTEGRATE',
    description: 'Connect models, APIs, prompts, and application logic.',
  },
  {
    step: '03',
    title: 'DEVELOP',
    description: 'Build useful AI-powered application features.',
  },
  {
    step: '04',
    title: 'REFINE',
    description: 'Test outputs, improve workflows, and refine user experience.',
  },
];

export const skillCategories = [
  {
    category: 'Languages',
    code: '// LANG',
    description: 'Core languages for full-stack software, scripting, and problem solving.',
    items: [
      { name: 'Python', icon: SiPython, url: 'https://www.python.org/' },
      { name: 'Java', icon: FaJava, url: 'https://www.java.com/' },
      { name: 'JavaScript', icon: SiJavascript, url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript' },
      { name: 'TypeScript', icon: SiTypescript, url: 'https://www.typescriptlang.org/' },
      { name: 'C++', icon: SiCplusplus, url: 'https://isocpp.org/' },
    ],
  },
  {
    category: 'Frontend',
    code: '// UI',
    description: 'Responsive web and cross-platform mobile interfaces.',
    items: [
      { name: 'React.js', icon: SiReact, url: 'https://react.dev/' },
      { name: 'Next.js', icon: SiNextdotjs, url: 'https://nextjs.org/' },
      { name: 'React Native', icon: SiReact, url: 'https://reactnative.dev/' },
      { name: 'Tailwind CSS', icon: SiTailwindcss, url: 'https://tailwindcss.com/' },
      { name: 'HTML', icon: SiHtml5, url: 'https://developer.mozilla.org/en-US/docs/Web/HTML' },
      { name: 'CSS', icon: SiCss3, url: 'https://developer.mozilla.org/en-US/docs/Web/CSS' },
    ],
  },
  {
    category: 'Backend and Databases',
    code: '// SERVER & DATA',
    description: 'APIs, application logic, document modeling, and relational storage.',
    items: [
      { name: 'Node.js', icon: SiNodedotjs, url: 'https://nodejs.org/' },
      { name: 'Express.js', icon: SiExpress, url: 'https://expressjs.com/' },
      { name: 'FastAPI', icon: SiFastapi, url: 'https://fastapi.tiangolo.com/' },
      { name: 'MongoDB', icon: SiMongodb, url: 'https://www.mongodb.com/' },
      { name: 'Mongoose', icon: SiMongoose, url: 'https://mongoosejs.com/' },
      { name: 'MySQL', icon: SiMysql, url: 'https://www.mysql.com/' },
      { name: 'Google Gemini', icon: SiGooglegemini, url: 'https://ai.google.dev/' },
    ],
  },
  {
    category: 'Tools',
    code: '// OPS & WORKFLOW',
    description: 'Version control, containers, API testing, media, and deployments.',
    items: [
      { name: 'Git', icon: SiGit, url: 'https://git-scm.com/' },
      { name: 'GitHub', icon: SiGithub, url: 'https://github.com/' },
      { name: 'Docker', icon: SiDocker, url: 'https://www.docker.com/' },
      { name: 'Postman', icon: SiPostman, url: 'https://www.postman.com/' },
      { name: 'Expo', icon: SiExpo, url: 'https://expo.dev/' },
      { name: 'Firebase', icon: SiFirebase, url: 'https://firebase.google.com/' },
      { name: 'Cloudinary', icon: SiCloudinary, url: 'https://cloudinary.com/' },
      { name: 'Vercel', icon: SiVercel, url: 'https://vercel.com/' },
      { name: 'Netlify', icon: SiNetlify, url: 'https://www.netlify.com/' },
      { name: 'Render', icon: SiRender, url: 'https://render.com/' },
    ],
  },
];

export const allVerifiedSkills = skillCategories.flatMap((group) =>
  group.items.map((item) => ({ ...item, category: group.category }))
);

export const learningFocus = [
  'Python and FastAPI',
  'Advanced JavaScript and TypeScript',
  'React and Next.js',
  'Applied AI and Generative AI',
  'Retrieval-Augmented Generation (RAG)',
  'Data Structures and Algorithms',
  'Backend architecture and deployment',
];

export const projects = [
  {
    number: '01',
    type: 'AI-POWERED HEALTHCARE PLATFORM',
    name: 'MediCare AI',
    shortDesc:
      'An application designed to make medical information easier for everyday users to understand.',
    focusLabel: 'Architecture',
    focusDetail:
      'The web and mobile clients communicate with a FastAPI backend handling application logic, document processing, and Gemini integration. OCR extracts report text before sending relevant content for AI explanation.',
    features: [
      'Upload medical reports and extract text using OCR',
      'Generate simplified report explanations with Google Gemini',
      'AI-powered healthcare conversations',
      'Skin image analysis',
      'Multilingual assistance',
      'Web and mobile application experiences',
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'React Native', 'FastAPI', 'Python', 'Google Gemini'],
    image: MedicareAiLogo,
    githubUrl: 'https://github.com/bhavendra-kumar/MediCare-AI',
    liveUrl: 'https://medicare-ai-bice.vercel.app/',
  },
  {
    number: '02',
    type: 'RECURRING MOBILITY PLATFORM',
    name: 'Bhavo',
    shortDesc:
      'A ride-booking platform focused on making daily commutes easier for students and working professionals.',
    focusLabel: 'Engineering Focus',
    focusDetail:
      'Separating recurring commute schedules from individual ride occurrences helps manage scheduled rides cleanly and prevent duplicate ride creation.',
    features: [
      'One-time ride bookings',
      'Daily and weekly recurring commute schedules',
      'Scheduled ride management',
      'Pet-friendly ride preferences',
      'Rider, driver, and admin experiences',
      'Ride tracking and centralized ride management',
    ],
    stack: ['Next.js', 'TypeScript', 'MongoDB', 'Mongoose'],
    image: BhavoLogo,
    githubUrl: 'https://github.com/bhavendra-kumar/Bhavo',
    liveUrl: 'https://bhavo-smartbooking.vercel.app/',
  },
  {
    number: '03',
    type: 'VIDEO STREAMING PLATFORM',
    name: 'MyTube',
    shortDesc:
      'A full-stack video streaming application enabling creators and viewers to upload, browse, stream, and interact with video content.',
    focusLabel: 'Problem Solved',
    focusDetail:
      'Delivers smooth video discovery and cloud-backed playback inside a clean, responsive streaming interface with modular backend APIs.',
    features: [
      'Video upload, discovery feed & playback interface',
      'Subscription, interaction & content management flows',
      'Cloud-backed media storage & modular API endpoints',
    ],
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
    image: YouTubeLogo,
    githubUrl: 'https://github.com/bhavendra-kumar/YouTube-MyApp',
    liveUrl: 'https://youtube-myapp.vercel.app/',
  },
  {
    number: '04',
    type: 'E-COMMERCE WEB APPLICATION',
    name: 'B Shop',
    shortDesc:
      'An online e-commerce storefront designed for effortless product discovery, persistent cart management, and streamlined order checkout.',
    focusLabel: 'Problem Solved',
    focusDetail:
      'Removes checkout friction in small online catalogs by offering fast product filtering, clean cart state updates, and straightforward order placement.',
    features: [
      'Responsive product browsing & detail views',
      'Interactive shopping cart state & quantity controls',
      'Order placement backed by RESTful backend APIs',
    ],
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'CSS'],
    image: BShop,
    githubUrl: 'https://github.com/bhavendra-kumar/B-Shop',
    liveUrl: 'https://b-shopy.netlify.app/',
  },
  {
    number: '05',
    type: 'PRODUCTIVITY WEB APP',
    name: 'TickTask',
    shortDesc:
      'A smart task-management application helping users stay focused with live countdown timers and persistent desktop reminder alerts.',
    focusLabel: 'Problem Solved',
    focusDetail:
      'Prevents missed deadlines during deep work sessions by pairing structured task lists with active timers and browser desktop reminders.',
    features: [
      'Real-time task countdown timer tracking',
      'Persistent desktop reminder notifications',
      'Clean daily task organization workflow',
    ],
    stack: ['JavaScript', 'React.js', 'HTML', 'CSS'],
    image: TickTaskLogo,
    githubUrl: 'https://github.com/bhavendra-kumar/TickTask_app',
    liveUrl: 'https://ticktaskerapp.netlify.app/',
  },
  {
    number: '06',
    type: 'INTERACTIVE BROWSER GAME',
    name: 'Rock Paper Scissors',
    shortDesc:
      'A responsive browser game where players challenge the computer with instant round state resolution and live score tracking.',
    focusLabel: 'Problem Solved',
    focusDetail:
      'Provides fast, distraction-free interactive gameplay using pure client-side state logic and reactive visual transitions.',
    features: [
      'Instant round evaluation & computer move logic',
      'Live win/loss/draw scoreboard tracking',
      'Responsive lightweight interface',
    ],
    stack: ['JavaScript', 'HTML', 'CSS'],
    image: RockPaperScissor,
    githubUrl: 'https://github.com/bhavendra-kumar/RPS_Game',
    liveUrl: 'https://rpseasygame.netlify.app/',
  },
];

export const experienceItems = [
  {
    period: 'APRIL 2026 – JUNE 2026',
    category: 'FULL-STACK INTERNSHIP',
    title: 'Full-Stack Development Intern',
    org: '2Square Studio',
    points: [
      'Developed frontend features and interactive user interfaces using Next.js, React.js, HTML, CSS, and Tailwind CSS.',
      'Contributed to server-side development using Node.js and Express.js, implementing backend functionality and application logic.',
      'Worked with MongoDB to perform database operations and manage application data.',
      'Integrated frontend applications with backend APIs and database workflows to support end-to-end functionality.',
      'Participated in debugging, testing, and refining application features across the development stack.',
    ],
    tagsLabel: 'Technologies',
    tags: [
      'Next.js',
      'React.js',
      'HTML',
      'CSS',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'MongoDB',
    ],
    certificate: {
      title: 'Internship Certificate — Full Stack Developer',
      issuer: '2Square Studio',
      date: '1 April 2026 – 1 July 2026 (3 Months)',
      img: TwoSquareCertImg,
      pdf: TwoSquareCertPdf,
    },
  },
  {
    period: 'AUGUST 2026 – NOVEMBER 2026',
    category: 'AI PRE-SALES INTERNSHIP',
    title: 'AI Pre-Sales Intern',
    org: 'AISwift',
    points: [
      'Researched potential clients, industry requirements, and customer needs to identify opportunities for AI solutions.',
      'Explored AI automation use cases across document processing, invoice workflows, and compliance-related operations.',
      'Investigated how AI-driven automation could streamline document-intensive business processes and reduce repetitive manual work.',
      'Communicated AI solution capabilities, technical concepts, and business value propositions aligned with customer requirements.',
      'Connected business challenges with relevant AI automation opportunities through structured use-case exploration.',
    ],
    tagsLabel: 'Focus Areas',
    tags: [
      'AI Automation',
      'Business Research',
      'Document Processing',
      'Invoice Workflows',
      'Compliance Use Cases',
      'Technical Communication',
    ],
  },
];

export const educationItems = [
  {
    period: '2024 – 2028',
    category: 'UNDERGRADUATE DEGREE',
    degree: 'B.Tech — Computer Science',
    institution: 'Kalasalingam University · Software Product Engineering program — Kalvium',
    location: 'Krishnankovil, India',
    highlights: [
      'Software Product Engineering program — Kalvium (2024–2028).',
      'Focused on full-stack software engineering, applied AI workflows, and algorithmic problem solving.',
    ],
  },
];

export const certificates = [
  {
    code: '// CERT-01',
    issuer: 'Elevance Skills',
    date: 'Feb 19, 2026',
    credentialId: 'DOC ID: 6997437a4902421691620857',
    title: 'Full Stack Web Development',
    desc: 'Hands-on training in building end-to-end full-stack web applications and real-time streaming platforms.',
    img: FullStackCert,
  },
  {
    code: '// CERT-02',
    issuer: 'Simplilearn SkillUP',
    date: 'Oct 1, 2025',
    credentialId: 'Code: 9078663',
    title: 'Introduction to MERN Stack',
    desc: 'Industry coursework covering MongoDB, Express.js, React.js, and Node.js application architecture.',
    img: MernStackCert,
  },
  {
    code: '// CERT-03',
    issuer: 'Simplilearn SkillUP',
    date: 'Oct 7, 2025',
    credentialId: 'Code: 9116194',
    title: 'Website UI/UX Designing',
    desc: 'User flows, wireframing, prototyping, and responsive interface design principles.',
    img: UiDesignCert,
  },
];

export const socialLinks = [
  { name: 'GitHub', icon: FaGithub, url: 'https://github.com/bhavendra-kumar' },
  {
    name: 'LinkedIn',
    icon: FaLinkedinIn,
    url: 'https://www.linkedin.com/in/bhavendra-kumar-y-700bb2306/',
  },
  { name: 'LeetCode', icon: SiLeetcode, url: 'https://leetcode.com/u/bhavendra-kumar/' },
  { name: 'Instagram', icon: FaInstagram, url: 'https://www.instagram.com/urstruly_bhavi_7/' },
  { name: 'Email', icon: FaEnvelope, url: 'mailto:bhavendrakumar007@gmail.com' },
];
