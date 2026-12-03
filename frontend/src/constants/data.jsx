import {
  SiCplusplus,
  SiCss3,
  SiExpress,
  SiGithub,
  SiGit,
  SiHtml5,
  SiJavascript,
  SiLeetcode,
  SiMongodb,
  SiNetlify,
  SiNodedotjs,
  SiPostman,
  SiPython,
  SiReact,
  SiRender,
  SiTailwindcss,
} from 'react-icons/si';
import { FaEnvelope, FaGithub, FaInstagram, FaLinkedinIn } from 'react-icons/fa';

import BShop from '../assets/BshopLogo.png';
import GoRyde from '../assets/GorydeLogo.png';
import RockPaperScissor from '../assets/RockPaperScissorGame.png';
import TickTaskLogo from '../assets/TickTaskLogo.png';
import YouTubeLogo from '../assets/youtube_logo.png';
import MediSense from '../assets/medisense_logo.png';
import UiDesignCert from '../assets/UiDesign.png';
import FullStackCert from '../assets/web_development_certificate.png';
import MernStackCert from '../assets/MernStackCertificate.png';

export const profile = {
  brand: 'Bhavendra.',
  watermark: 'BHAVENDRA',
  fullName: 'Bhavendra Kumar',
  legalName: 'Bhavendra Kumar Yarramalla',
  role: 'Developer & Problem Solver',
  location: 'India · IST',
  email: 'bhavendrakumar007@gmail.com',
  status: 'Open to Opportunities',
  heroHeadline: 'Building Digital Experiences Through Code & Creativity.',
  heroSupport:
    "I'm Bhavendra Kumar, a developer and problem solver passionate about building meaningful digital products and modern web experiences.",
  aboutIntro:
    "I'm pursuing my B.Tech in Computer Science (Software Product Engineering) at Kalasalingam University (2024–2028) through Kalvium's work-integrated program. I enjoy shaping full products end to end—translating real-world problems into clean user interfaces, dependable APIs, and scalable applications.",
  problemSolvingApproach:
    'Learn deeply, break problems into clear architectural modules, build working software, debug systematically, and refine every iteration.',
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

export const heroChapters = [
  {
    id: '01',
    eyebrowPrefix: "HI, I'M ",
    eyebrowName: 'BHAVENDRA',
    titleTop: 'CREATIVE',
    titleBottom: 'DEVELOPER',
    tag: '// TURNING IDEAS INTO REALITY',
    blurb:
      'Building digital experiences through code & creativity—fast, responsive web applications built with modern tech stacks.',
  },
  {
    id: '02',
    eyebrowPrefix: "HI, I'M ",
    eyebrowName: 'BHAVENDRA',
    titleTop: 'FULL STACK',
    titleBottom: 'ENGINEER',
    tag: '// END-TO-END ARCHITECTURE',
    blurb:
      "I'm Bhavendra Kumar, a developer and problem solver building meaningful MERN products from interface to API.",
  },
  {
    id: '03',
    eyebrowPrefix: "HI, I'M ",
    eyebrowName: 'BHAVENDRA',
    titleTop: 'PROBLEM',
    titleBottom: 'SOLVER',
    tag: '// CODE & CREATIVITY',
    blurb:
      'Translating real-world requirements into clean user experiences, dependable APIs, and scalable full-stack products.',
  },
];

export const profilePillars = [
  {
    title: 'B.Tech CS (SPE)',
    subtitle: 'KALASALINGAM UNIV · 2024–2028',
  },
  {
    title: 'WI Learning Intern',
    subtitle: 'KALVIUM · AUG 2024–MAR 2026',
  },
  {
    title: 'Top 5% Rank',
    subtitle: 'CODING BLOCKS COMPETITIONS',
  },
];

export const focusAreas = [
  {
    code: '// 01',
    title: 'Frontend Engineering',
    desc: 'Building responsive, accessible interfaces with structured visual hierarchy and smooth motion choreography.',
    tools: ['React.js', 'JavaScript', 'HTML', 'CSS', 'Tailwind CSS'],
  },
  {
    code: '// 02',
    title: 'Backend Development',
    desc: 'Designing clean REST APIs, authentication flows, server-side business logic, and dependable request pipelines.',
    tools: ['Node.js', 'Express.js'],
  },
  {
    code: '// 03',
    title: 'Data & Persistence',
    desc: 'Modeling, indexing, and managing document schemas for fast queries across full-stack applications.',
    tools: ['MongoDB'],
  },
  {
    code: '// 04',
    title: 'Problem Solving & Delivery',
    desc: 'Breaking down complex requirements, testing APIs, managing source control, and shipping live deployments.',
    tools: ['Python', 'C++', 'Git', 'Postman', 'Netlify', 'Render'],
  },
];

export const skillCategories = [
  {
    category: 'Programming',
    code: '// LANG',
    description: 'Core languages for web logic, scripting, and algorithmic problem solving.',
    items: [
      { name: 'JavaScript', icon: SiJavascript, url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript' },
      { name: 'Python', icon: SiPython, url: 'https://www.python.org/' },
      { name: 'C++', icon: SiCplusplus, url: 'https://isocpp.org/' },
    ],
  },
  {
    category: 'Frontend',
    code: '// UI',
    description: 'Component architecture, semantic markup, and responsive styling systems.',
    items: [
      { name: 'React.js', icon: SiReact, url: 'https://react.dev/' },
      { name: 'HTML', icon: SiHtml5, url: 'https://developer.mozilla.org/en-US/docs/Web/HTML' },
      { name: 'CSS', icon: SiCss3, url: 'https://developer.mozilla.org/en-US/docs/Web/CSS' },
      { name: 'Tailwind CSS', icon: SiTailwindcss, url: 'https://tailwindcss.com/' },
    ],
  },
  {
    category: 'Backend',
    code: '// SERVER',
    description: 'Server-side runtime and minimalist REST API framework.',
    items: [
      { name: 'Node.js', icon: SiNodedotjs, url: 'https://nodejs.org/' },
      { name: 'Express.js', icon: SiExpress, url: 'https://expressjs.com/' },
    ],
  },
  {
    category: 'Database',
    code: '// DATA',
    description: 'Document-oriented persistence for scalable full-stack products.',
    items: [
      { name: 'MongoDB', icon: SiMongodb, url: 'https://www.mongodb.com/' },
    ],
  },
  {
    category: 'Tools',
    code: '// OPS',
    description: 'Version control, API validation, and cloud deployment platforms.',
    items: [
      { name: 'Git', icon: SiGit, url: 'https://git-scm.com/' },
      { name: 'GitHub', icon: SiGithub, url: 'https://github.com/' },
      { name: 'Postman', icon: SiPostman, url: 'https://www.postman.com/' },
      { name: 'Netlify', icon: SiNetlify, url: 'https://www.netlify.com/' },
      { name: 'Render', icon: SiRender, url: 'https://render.com/' },
    ],
  },
];

export const allVerifiedSkills = skillCategories.flatMap((group) =>
  group.items.map((item) => ({ ...item, category: group.category }))
);

export const projects = [
  {
    number: '01',
    type: 'RIDE BOOKING PLATFORM',
    name: 'GoRyde',
    shortDesc:
      'A full-stack MERN ride-booking platform connecting riders and drivers with seamless booking flows and real-time trip tracking.',
    problemSolved:
      'Streamlines fragmented local ride requests by uniting rider booking, driver assignment, and live trip status updates in a single end-to-end web workflow.',
    features: [
      'Authenticated rider & driver account flows',
      'Real-time ride request & driver tracking',
      'End-to-end ride status lifecycle management',
    ],
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
    image: GoRyde,
    githubUrl: 'https://github.com/bhavendra-kumar/GoRyde-Capstone',
    liveUrl: 'https://goryde.netlify.app/',
  },
  {
    number: '02',
    type: 'E-COMMERCE WEB APPLICATION',
    name: 'B Shop',
    shortDesc:
      'An online e-commerce storefront designed for effortless product discovery, persistent cart management, and streamlined order checkout.',
    problemSolved:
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
    number: '03',
    type: 'AI MEDICAL ASSISTANT',
    name: 'MediSense AI',
    shortDesc:
      'An AI-powered medical assistant that simplifies medical reports, analyzes skin-condition inputs, and delivers personalized multilingual health insights.',
    problemSolved:
      'Bridges comprehension gaps in technical medical reports for everyday patients through plain-language summaries and multilingual voice/text interaction.',
    features: [
      'Modular AI pipelines for report OCR & health insights',
      'Multilingual voice & text accessibility support',
      'Secure JWT authentication & REST backend services',
    ],
    stack: ['React.js', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB'],
    image: MediSense,
    githubUrl: 'https://github.com/bhavendra-kumar/MediSense',
    liveUrl: 'https://medisense-ai-app.netlify.app/login',
  },
  {
    number: '04',
    type: 'VIDEO STREAMING PLATFORM',
    name: 'YouTube MyApp',
    shortDesc:
      'A full-stack video streaming application enabling creators and viewers to upload, browse, stream, and interact with video content.',
    problemSolved:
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
    number: '05',
    type: 'PRODUCTIVITY WEB APP',
    name: 'TickTask',
    shortDesc:
      'A smart task-management application helping users stay focused with live countdown timers and persistent desktop reminder alerts.',
    problemSolved:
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
    problemSolved:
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
    period: 'AUG 2024 – MAR 2026',
    category: 'WORK-INTEGRATED INTERNSHIP',
    title: 'Work-Integrated Learning Intern',
    org: 'Kalvium',
    points: [
      'Designed, developed, and deployed 3+ full-stack web applications in production-like environments across frontend UIs and REST APIs.',
      'Improved application efficiency by 20% through algorithm optimization, refactoring critical paths, and building reusable components.',
      'Founded and led the Kalvium Club, organizing peer workshops and technical speaker sessions.',
    ],
  },
  {
    period: '2024 – 2026',
    category: 'COMPETITIONS & LEADERSHIP',
    title: 'Coding Blocks Top 5% & Web Developer Lead',
    org: 'Campus Developer Community',
    points: [
      'Achieved Top 5% placement in Coding Blocks competitions, demonstrating strong data structures and problem-solving capability.',
      'Served as Web Developer Lead, coordinating technical events, speaker sessions, and collaborative student engineering initiatives.',
    ],
  },
];

export const educationItems = [
  {
    period: '2024 – 2028',
    category: 'UNDERGRADUATE DEGREE',
    degree: 'B.Tech in Computer Science (Software Product Engineering)',
    institution: 'Kalasalingam University · Kalvium UG Program',
    location: 'Krishnankovil, India',
    highlights: [
      'Core curriculum centered on computer science, data structures, algorithms, and full-stack software product engineering.',
      'Applied work-integrated learning model combining university engineering foundations with real-world application delivery.',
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
