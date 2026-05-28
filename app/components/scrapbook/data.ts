export const PROFILE = {
  name: 'Tebi Njeik',
  tag: 'Full-stack Developer',
  location: 'Cameroon',
  photo: '/profile.jpeg',
  blurb:
    "Experienced full-stack developer from Cameroon. I build production-ready web and mobile apps with strong frontend↔backend integration and clean architecture — and I obsess over how the thing feels when you touch it.",
  email: 'tebi@njeik.dev',
  github: 'Wrench200',
  linkedin: 'tebi-njeik',
  ig: 'njeik_20',
};

export const STACK: [string, string, string][] = [
  ['React', 'frontend', 'react'],
  ['Next.js', 'frontend', 'nextdotjs'],
  ['TypeScript', 'lang', 'typescript'],
  ['Tailwind', 'frontend', 'tailwindcss'],
  ['React Native', 'mobile', 'react'],
  ['Node.js', 'backend', 'nodedotjs'],
  ['Express', 'backend', 'express'],
  ['MongoDB', 'data', 'mongodb'],
  ['Angular', 'frontend', 'angular'],
  ['MySQL', 'data', 'mysql'],
  ['Odoo', 'backend', 'odoo'],
  ['Python', 'lang', 'python'],
  ['GSAP', 'motion', 'greensock'],
  ['Framer Motion', 'motion', 'framer'],
  ['Figma', 'design', 'figma'],
  ['Git', 'tool', 'git'],
];

export const KIND_COLOR: Record<string, string> = {
  frontend: '#3b82f6',
  backend: '#0ae448',
  lang: '#9d95ff',
  mobile: '#ff8709',
  data: '#fec5fb',
  motion: '#38bdf8',
  design: '#cd237f',
  tool: '#fffce1',
};

export interface Project {
  n: string;
  title: string;
  blurb: string;
  tech: string[];
  year: string;
  role: string;
  accent: string;
}

export const PROJECTS: Project[] = [
  {
    n: '01',
    title: 'Pulse Health',
    blurb: 'Patient-record platform for small Cameroonian clinics. Real-time sync, offline-first, role-based access.',
    tech: ['MERN', 'Socket.io', 'PWA'],
    year: '2024',
    role: 'Lead Dev',
    accent: '#3b82f6',
  },
  {
    n: '02',
    title: 'Marché',
    blurb: 'Mobile-first marketplace with mobile-money checkout, vendor dashboards, and order tracking.',
    tech: ['Next.js', 'TypeScript', 'Stripe', 'Mobile Money'],
    year: '2024',
    role: 'Solo build',
    accent: '#0ae448',
  },
  {
    n: '03',
    title: 'Field Ops ERP',
    blurb: 'Odoo customization for a logistics SME — custom modules for fleet, dispatch, and invoicing.',
    tech: ['Odoo', 'Python', 'PostgreSQL'],
    year: '2023',
    role: 'Backend + ERP',
    accent: '#9d95ff',
  },
  {
    n: '04',
    title: 'Tonton',
    blurb: 'React Native chat app with end-to-end encryption, voice notes, and group channels.',
    tech: ['React Native', 'Firebase', 'WebRTC'],
    year: '2023',
    role: 'Mobile lead',
    accent: '#ff8709',
  },
];

export interface Experience {
  year: string;
  role: string;
  org: string;
  bullets: string[];
}

export const EXPERIENCE: Experience[] = [
  {
    year: '2024 — Now',
    role: 'Senior Full-stack Developer',
    org: 'Freelance & contract',
    bullets: [
      'Built two production MERN apps for SMEs in Yaoundé & Douala',
      'Lead motion-design pass on three Next.js sites (GSAP/Framer)',
    ],
  },
  {
    year: '2023 — 2024',
    role: 'Full-stack Developer',
    org: 'Studio (remote)',
    bullets: [
      'Shipped a React Native messaging app to ~5k installs',
      'Built custom Odoo modules for a logistics client',
    ],
  },
  {
    year: '2022 — 2023',
    role: 'Frontend Developer',
    org: 'Agency',
    bullets: [
      'Angular + MEAN dashboards for fintech & healthtech clients',
      'Owned design-system migration from Bootstrap to Tailwind',
    ],
  },
  {
    year: '2020 — 2022',
    role: 'Junior Developer',
    org: 'First gigs',
    bullets: [
      'WordPress, React, and a lot of late nights',
      'Learned that ship-it beats perfect-it',
    ],
  },
];
