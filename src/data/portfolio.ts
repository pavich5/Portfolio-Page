import { Code2, Database, Github, Instagram, Linkedin, Server, Wrench } from 'lucide-react';

export const email = 'antoniopavic.dev@gmail.com';
export const resume = '/assets/antonio-pavic-cv.pdf';
export const profiles = [
  { name: 'GitHub', url: 'https://github.com/pavich5', icon: Github },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/antonio-pavic/', icon: Linkedin },
  { name: 'Instagram', url: 'https://www.instagram.com/pavich5/', icon: Instagram },
];

const source = (repo: string) => ({ label: 'GitHub', url: `https://github.com/pavich5/${repo}` });
const site = (url: string) => ({ label: 'Live site', url });

export type Project = {
  title: string;
  summary: string;
  description: string;
  links: { label: string; url: string }[];
};

export const personalProjects = [
  {
    title: 'CreateShorts',
    summary: 'A local video editor that uses AI to find short clips in longer recordings and lets you edit them.',
    description: 'I built the editor in React and the video processing pipeline in Python. Import a file or paste a link, then adjust the cuts, captions, overlays, and framing. You can save versions locally and export vertical, square, or landscape video. The GitHub repository includes Docker setup and instructions for choosing an AI provider.',
    image: 'create-shorts',
    links: [source('CreateShorts')],
  },
  {
    title: 'Smart Termin',
    summary: 'A booking platform for beauty professionals to manage appointments and clients.',
    description: 'I built the React interface and designed the MySQL database. Clients can browse portfolios and reviews before booking. Professionals can manage their calendar, search client records, and track booking trends from one dashboard.',
    image: 'smart-termin',
    links: [
      site('https://smart-termin.vercel.app/'),
      source('Smart-Termin'),
      { label: 'Instagram', url: 'https://www.instagram.com/smartermin/' },
    ],
  },
  {
    title: 'Moj Prevoz',
    summary: 'A React Native app that helped people share rides across North Macedonia.',
    description: 'Drivers could post trips and passengers could find a seat, message the driver, and share a live location. I built the frontend and database and helped deploy the C# backend on Azure. We released it on iOS and Android and later took it off both stores because of low usage.',
    image: 'moj-prevoz',
    links: [source('Moj-Prevoz')],
  },
  {
    title: 'Globetrotter',
    summary: 'A travel site for comparing trips, exploring destinations, and booking holidays with Stripe.',
    description: 'I built the booking flow from seasonal trip collections through to email confirmation. Travelers can read travel stories, ask an AI assistant about a destination, sign in with Clerk, and pay through Stripe.',
    image: 'globetrotter',
    links: [site('https://globetroter.vercel.app/'), source('Travel-Agency')],
  },
  {
    title: 'AP Motorworks',
    summary: 'A concept showroom where you can compare Porsche 911 models and configure a Carrera GTS.',
    description: 'I used React, TypeScript, and Motion to build a side-by-side comparison and a configurator with 36 exterior views. You can change paint, wheels, interiors, and equipment, save builds in your browser, share a link, or export a PNG. Prices are illustrative. This independent design study has no affiliation with Porsche.',
    image: 'ap-motorworks',
    links: [site('https://ap-motorworks.vercel.app/'), source('AP-motorworks')],
  },
] satisfies (Project & { image: string })[];

export const workProjects = [
  {
    title: 'Quarzo Life',
    summary: 'At Ludotech, I build tools for processing life insurance claims and scheduling premium payments for the French market.',
    description: 'I built the steps for handling death claims and beneficiary clauses, including broker authorization and policy eligibility checks. I also worked on one-off and recurring payments, and protected bank details using AES-256-GCM encryption, Vault-managed keys, and HMAC-SHA-256 for matching IBANs.',
    links: [site('https://www.quarzo-life.com/')],
  },
  {
    title: 'Cockpit',
    summary: 'I helped Ludotech build an AI assistant that finds topics in sales calls and turns meeting transcripts into summaries.',
    description: 'I built GPT-powered Playbooks that let teams choose which topics to track. I used Rust and HTML for the video player and transcripts, helped move the interface from HTMX to React, and added live updates with ElectricSQL.',
    links: [{ label: 'Ludotech case study', url: 'https://www.ludotech.co/en/case-studies/cockpit/' }],
  },
  {
    title: 'Pabau',
    summary: 'I cut a clinic reporting query from 60 seconds to 3 seconds across five million rows in PostgreSQL.',
    description: 'I added indexes and simplified joins to speed up the chart query. I also built Excel and CSV exports for stock, pricing, item, and chart reports, with downloads through Amazon S3. I maintained unit tests and Playwright end-to-end tests for the reporting tools.',
    links: [site('https://pabau.com/')],
  },
] satisfies Project[];

export const experiences = [
  { company: 'Ludotech', role: 'Software Engineer', period: 'Jan 2025 – Present', stack: 'Rust, React, Next.js' },
  { company: 'Pabau', role: 'Software Engineer (full-time)', period: 'Mar 2023 – Jan 2025', stack: 'Next.js, NestJS, PostgreSQL' },
  { company: 'Pabau', role: 'Software Engineering Intern', period: 'Jan 2023 – Mar 2023' },
];

export const education = [
  { course: 'Software Engineering Bootcamp', school: 'Seavus Education & Development Center', period: '2022 – 2023' },
  { course: 'Computer Technology & Automation', school: 'SOU “Nikola Karev”, Strumica', period: '2018 – 2022' },
];

export const skillCategories = [
  {
    title: 'Frontend',
    icon: Code2,
    skills: ['React', 'Next.js', 'TypeScript', 'React Native', 'JavaScript', 'HTML', 'CSS', 'Tailwind', 'Bootstrap'],
  },
  {
    title: 'Backend',
    icon: Server,
    skills: ['Rust', 'Node.js', 'NestJS', 'Express', 'Deno', 'GraphQL', 'Postman'],
  },
  {
    title: 'Databases',
    icon: Database,
    skills: ['PostgreSQL', 'MySQL', 'MongoDB'],
  },
  {
    title: 'Tools & testing',
    icon: Wrench,
    skills: ['Docker', 'Git', 'CI/CD', 'Deployment', 'Playwright', 'Unit testing'],
  },
];
