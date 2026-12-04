import omsLogin from '../assets/images/oms-login.jpg'
import omsDashboard from '../assets/images/oms-dash2.jpg'
import omsOrders from '../assets/images/oms-orders2.jpg'
import omsAnalytics from '../assets/images/oms-analytics2.jpg'
import omsReports from '../assets/images/oms-reports.jpg'
import omsSettings from '../assets/images/oms-settings.jpg'
import omsLangAr from '../assets/images/oms-language-ar.jpg'
import omsDashAr from '../assets/images/oms-dashboard-ar.jpg'
import habibShot from '../assets/images/habib-academy.jpg'
import habibDash from '../assets/images/habib-dash.jpg'
import habibLectures from '../assets/images/habib-lectures.jpg'
import habibSettings from '../assets/images/habib-settings.jpg'
import sbGallery from '../assets/images/sb-gallery.jpg'
import sbMenu from '../assets/images/sb-menu.jpg'
import sbBuilder from '../assets/images/sb-builder.jpg'
import glowShop from '../assets/images/glow-shop.jpg'
import glowShade from '../assets/images/glow-shade.jpg'
import streamvibe from '../assets/images/streamvibe.jpg'
import aleppoKitchen from '../assets/images/aleppo-kitchen.jpg'
import glowcart from '../assets/images/glowcart.jpg'
import cozyCrochet from '../assets/images/cozy-crochet.jpg'
import sugarBloom from '../assets/images/sugar-bloom.jpg'
import posSales from '../assets/images/pos-sales.jpg'
import posReports from '../assets/images/pos-reports.jpg'
import financeImg from '../assets/images/finance-ui.jpg'
import finAccounts from '../assets/images/fin-accounts.jpg'
import finBudgets from '../assets/images/fin-budgets.jpg'
import finReports from '../assets/images/fin-reports.jpg'
import hrDashboard from '../assets/images/hr-dashboard.jpg'
import hrEmployees from '../assets/images/hr-employees.jpg'
import itdsDashboard from '../assets/images/itds-dashboard.jpg'
import itdsTickets from '../assets/images/itds-tickets.jpg'
import itdsReports from '../assets/images/itds-reports.jpg'
import itdsNew from '../assets/images/itds-newticket.jpg'
import cc1 from '../assets/images/cc-1.jpg'
import cc2 from '../assets/images/cc-2.jpg'
import cc3 from '../assets/images/cc-3.jpg'
import hf1 from '../assets/images/hf-1.jpg'
import hf2 from '../assets/images/hf-2.jpg'
import hf3 from '../assets/images/hf-3.jpg'
import ak1 from '../assets/images/ak-1.jpg'
import ak2 from '../assets/images/ak-2.jpg'
import ak3 from '../assets/images/ak-3.jpg'
import sv1 from '../assets/images/sv-1.jpg'
import sv2 from '../assets/images/sv-2.jpg'
import sv3 from '../assets/images/sv-3.jpg'
import halaflora from '../assets/images/halaflora.jpg'

export const links = {
  email: 'hala45515@gmail.com',
  phone: '+90 531 386 94 83',
  github: 'https://github.com/hala45515-lang',
  linkedin: 'https://www.linkedin.com/in/hala-attar-93a690214',
  cv: '/Hala-Attar-CV-English.pdf',
  whatsapp: 'https://wa.me/905313869483',
}

export const roles = ['Full-Stack Developer', 'React & Next.js Engineer', 'Node.js & MongoDB Builder', 'Arabic RTL Interface Specialist']

export const summary =
  'Full-stack developer building web apps with React, Next.js, TypeScript, Node.js and MongoDB. I have freelanced for 2 years, since 2024, delivering an order management system and a restaurant POS system to clients. During my full-stack internship at Habib Academy I built Habib Academy, the learning platform that is now live online.'

export const method =
  'I work methodology-first: user stories and epics, then screen design, then screen-by-screen implementation.'

export const stats = [
  { value: 2, suffix: '', label: 'Systems delivered to clients' },
  { value: 15, suffix: '+', label: 'Projects built' },
  { value: 3, suffix: '', label: 'Languages spoken' },
  { value: 30, suffix: '+', label: 'Technologies used' },
]

export const skillGroups = [
  {
    title: 'Frontend',
    items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Tailwind CSS', 'Bootstrap', 'shadcn/ui', 'Framer Motion', 'Zustand', 'React Hook Form', 'Zod', 'Recharts'],
  },
  {
    title: 'Backend',
    items: ['Node.js', 'Express.js', 'REST APIs', 'JWT', 'bcrypt', 'Role-based access', 'Multer'],
  },
  {
    title: 'Databases & Services',
    items: ['MongoDB', 'Mongoose', 'MongoDB Atlas', 'Firebase', 'Cloudinary', 'Resend', 'EmailJS', 'iyzico'],
  },
  {
    title: 'DevOps & Tools',
    items: ['Git', 'GitHub', 'Vercel', 'Hostinger VPS', 'PM2', 'DNS', 'Vite', 'VS Code', 'Claude Code'],
  },
  {
    title: 'Other',
    items: ['Arabic RTL & multi-language UI', 'Responsive design', 'Dark / light themes', 'Excel / PDF export'],
  },
]

export const stackRow = [
  { label: 'Frontend', items: 'React · Next.js · TypeScript' },
  { label: 'Backend', items: 'Node.js · Express · JWT' },
  { label: 'Database', items: 'MongoDB · Firebase' },
  { label: 'Delivered on', items: 'Vercel · Hostinger VPS' },
]

export const marquee = ['React', 'Next.js', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS', 'Framer Motion', 'Firebase', 'Vercel', 'Hostinger VPS', 'JWT']

export const languages = [
  { name: 'Arabic', level: 'Native', pct: 100 },
  { name: 'Turkish', level: 'Native', pct: 100 },
  { name: 'English', level: 'B1', pct: 55 },
]

export interface Job {
  title: string
  org: string
  period: string
  note?: string
  points: string[]
}

export const experience: Job[] = [
  {
    title: 'Freelance Full-Stack Developer',
    org: 'Remote',
    period: '2026 – Present',
    points: [
      'OMS Global: order management system delivered to a client (Next.js 14, TypeScript, Node.js, MongoDB).',
      'TENDO\'S: restaurant management and POS system, delivered and live on a Hostinger VPS with its own domain.',
      'Arabic (RTL), English and Turkish interfaces with dark and light modes.',
    ],
  },
  {
    title: 'Full-Stack Developer Intern',
    org: 'Habib Academy · İzmir / Remote',
    period: '06/2026 – 08/2026',
    note: 'Instructor: Mahmoud Habib',
    points: [
      'Worked on habib-academy.tech, a live Next.js learning management system.',
      'Built REST APIs with Node.js and Express.js, including JWT authentication and role-based access control.',
      'Worked with MongoDB, Mongoose and Firebase. Deployed projects on Vercel and a VPS.',
    ],
  },
  {
    title: 'Front-End Development Track',
    org: 'Mag Camp · Online',
    period: '06/2025 – 03/2026',
    note: 'Instructor: Abdulrahman Alaa',
    points: [
      'HTML, CSS, JavaScript, React, Next.js (App Router), TypeScript, Tailwind CSS and Bootstrap.',
      'Git and GitHub, Vite, Zustand, React Hook Form, Zod, Framer Motion and shadcn/ui.',
      'Arabic RTL, multi-language, responsive interfaces. Finished with a graduation project.',
    ],
  },
  {
    title: 'High School Diploma',
    org: 'Açık Öğretim Lisesi',
    period: '2025',
    points: [],
  },
]

export interface Project {
  title: string
  kind: string
  description: string
  tags: string[]
  link?: string
  linkLabel?: string
  image?: string
  gallery?: string[]
  note?: string
}

export const tendos = {
  title: "TENDO'S Restaurant POS",
  kind: 'Delivered to a restaurant client · Live',
  description:
    "A restaurant management and point-of-sale system built for a real restaurant. Fast cashier screens for keyboard and mouse, shift-closing receipts, and Cashier / Admin / Accountant role access. The owner gets a mobile-first admin panel that installs as a PWA. Styled on the restaurant's brand and deployed on a Hostinger VPS with its own domain.",
  tags: ['Next.js', 'Node.js', 'MongoDB', 'PWA', 'Role-based access', 'Hostinger VPS'],
  link: 'https://app.tendos-pos.cloud/login',
  highlights: ['Cashier / Admin / Accountant roles', 'Shift-closing receipts', 'Owner PWA, mobile-first', 'Arabic RTL interface'],
}

export const omsTabs = [
  { label: 'Login', url: 'oms / login', image: omsLogin },
  { label: 'Dashboard', url: 'oms / dashboard', image: omsDashboard },
  { label: 'Orders', url: 'oms / orders', image: omsOrders },
  { label: 'Analytics', url: 'oms / analytics', image: omsAnalytics },
  { label: 'Reports', url: 'oms / reports', image: omsReports },
  { label: 'Settings', url: 'oms / settings', image: omsSettings },
  { label: 'Language', url: 'oms / settings / language', image: omsLangAr },
  { label: 'Arabic UI', url: 'oms / dashboard (ar)', image: omsDashAr },
]

export const oms = {
  title: 'OMS Global: Order Management System',
  kind: 'Delivered to a client',
  description:
    'The full order lifecycle for sales and shipping teams: creation, approval stages, shipping and customer tracking from one dashboard. KPI dashboard with charts, Excel and PDF reports, and server-side role permissions (Admin / Sales). Available in 3 languages: Turkish, Arabic and English.',
  points: ['Public tracking page with secure tokens, no login needed', 'Bulk actions and an auto-built customer database', 'Arabic (RTL), English and Turkish UI with dark / light mode'],
  tags: ['Next.js 14', 'TypeScript', 'Tailwind', 'Node.js', 'Express', 'MongoDB', 'JWT'],
}

export const habib: Project = {
  title: 'Habib Academy LMS',
  kind: 'Internship · Live platform',
  description:
    'A live Next.js learning management system. I built REST APIs with Node.js and Express, JWT authentication, role-based access control and MongoDB data models, and deployed on Vercel and a VPS.',
  tags: ['Next.js', 'Node.js', 'Express', 'MongoDB', 'Firebase', 'JWT'],
  link: 'https://habib-academy.tech',
  linkLabel: 'habib-academy.tech',
}

export const projects: Project[] = [
  {
    title: 'HR Management System',
    kind: 'For a client company',
    description: 'Core HR, attendance, payroll and recruitment for a small or medium company.',
    tags: ['React', 'Express.js', 'MongoDB'],
    image: hrDashboard,
    gallery: [hrDashboard, hrEmployees],
  },
  {
    title: 'ITDS: IT Desk System',
    kind: 'Internal support platform',
    description: 'IT support platform with an Arabic RTL interface, built from user stories to screen-by-screen implementation.',
    tags: ['Next.js 14', 'MongoDB'],
    image: itdsDashboard,
    gallery: [itdsDashboard, itdsTickets, itdsNew, itdsReports],
  },
  {
    title: 'Supermarket POS',
    kind: 'Point of sale',
    description: 'Point-of-sale system for the Egyptian market, scoped and built from 43 user stories across 14 epics.',
    tags: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'MongoDB', 'Node.js'],
    image: posSales,
    gallery: [posSales, posReports],
  },
  {
    title: 'Personal Finance System',
    kind: 'Dashboard app',
    description: 'Modules for income, expenses, accounts, cash, debts and an overview dashboard.',
    tags: ['Dashboard', 'Finance'],
    image: financeImg,
    gallery: [financeImg, finAccounts, finBudgets, finReports],
  },
  {
    title: 'GlowCart: Makeup E-commerce',
    kind: 'In progress',
    description: 'Online store with product data from a Makeup API, AI features and iyzico payment integration.',
    tags: ['Next.js 14', 'Firebase', 'Zustand', 'Claude API', 'iyzico'],
    link: 'https://glowup-store-iota.vercel.app/',
    image: glowcart,
    gallery: [glowShop, glowShade],
  },
  {
    title: 'Sugar Bloom',
    kind: 'Cake & donut shop',
    description: 'Pink-themed bakery site with an interactive SVG cake builder and real dessert photos from the Unsplash API.',
    tags: ['Next.js 14', 'TypeScript', 'Tailwind', 'Framer Motion'],
    link: 'https://sugar-bloom-peach.vercel.app/',
    image: sugarBloom,
    gallery: [sbGallery, sbMenu, sbBuilder],
  },
  {
    title: 'Cozy Crochet',
    kind: 'Pattern showcase',
    description: 'Portfolio site for the crochet patterns I design and sell on Etsy.',
    tags: ['Next.js', 'Vercel'],
    link: 'https://cozy-crochet-design-art.vercel.app/',
    image: cozyCrochet,
    gallery: [cozyCrochet, cc1, cc2, cc3],
  },
  {
    title: 'Halaflora',
    kind: 'Flower shop site',
    description: 'An elegant floral atelier site for hand-tied bouquets, with collections and a build-a-bouquet flow.',
    tags: ['Next.js', 'React'],
    link: 'https://halaflora.vercel.app/',
    image: halaflora,
    gallery: [halaflora, hf1, hf2, hf3],
  },
  {
    title: 'Aleppo Kitchen',
    kind: 'Restaurant site',
    description: 'A warm, appetite-driven restaurant website with menu and ordering.',
    tags: ['React', 'JavaScript'],
    link: 'https://aleppo-kitchen-with-react.vercel.app/',
    image: aleppoKitchen,
    gallery: [aleppoKitchen, ak1, ak2, ak3],
  },
  {
    title: 'StreamVibe',
    kind: 'Streaming UI',
    description: 'A Netflix-inspired movie streaming interface with dynamic browsing. Available in 3 languages: Turkish, Arabic and English.',
    tags: ['React', 'Tailwind'],
    link: 'https://team-project-ivory-two.vercel.app/',
    image: streamvibe,
    gallery: [streamvibe, sv1, sv2, sv3],
  },
]

export const habibImage = habibShot
export const habibGallery = [habibDash, habibLectures, habibSettings]
