// Single source of truth for every text and link on the site.
// Edit this file to change content; components only render it.

export const person = {
  name: 'Kenay Labrador',
  firstName: 'Kenay',
  lastName: 'Labrador',
  brand: 'KYDEV',
  role: 'Full-stack developer',
  location: 'Granada & Mallorca, Spain',
  email: 'kylabrador@icloud.com',
};

export const links = {
  // TODO: replace with the real URLs.
  linkedin: 'https://www.linkedin.com/',
  github: 'https://github.com/',
  // Put the PDF in /public with this exact name.
  cv: '/cv.pdf',
};

export const nav = [
  { label: 'Work', href: '#work' },
  { label: 'Stack', href: '#stack' },
  { label: 'Certifications', href: '#certs' },
];

export const stack = [
  'React', 'Next.js', 'Astro', 'Vue', 'Node.js', 'Socket.io',
  'TypeScript', 'Python', 'SQL', 'MongoDB', 'Redis',
];

export const taglines = ['Real-time apps', 'Clean UX', 'Full-stack', 'Granada & Mallorca'];

export type Project = {
  id: string;
  name: string;
  featured?: boolean;
  summary: string;
  description: string;
  tech: string[];
  demo?: string;
  code?: string;
  // Path inside /public, e.g. '/projects/freedayquiz.webp'. Empty shows a placeholder.
  image?: string;
};

export const projects: Project[] = [
  {
    id: 'freedayquiz',
    name: 'FreedayQuiz',
    featured: true,
    summary: 'Next.js · Socket.io · MySQL',
    description:
      'A live quiz platform for interactive Q&A sessions. Hosts run the room in real time; players join, answer and customise their profile.',
    tech: ['Next.js', 'Node.js', 'Socket.io', 'Prisma', 'MySQL', 'Tailwind'],
    demo: '#',
    code: '#',
  },
  {
    id: 'wanderlust',
    name: 'Wanderlust',
    summary: 'React · Node.js · MySQL',
    description:
      'A social network for travel lovers to share their trips and the hidden gems they find along the way.',
    tech: ['React', 'Node.js', 'MySQL'],
    demo: '#',
    code: '#',
  },
  {
    id: 'filmgeek',
    name: 'FilmGeek',
    summary: 'React · JavaScript',
    description:
      'Explore movies by genre, with details for each title and recommendations of what to watch next.',
    tech: ['React', 'JavaScript'],
    demo: '#',
    code: '#',
  },
];

export const certifications = [
  // `pdf`: path inside /public, e.g. '/certs/full-stack.pdf'.
  { issuer: 'Digital Education', title: 'Full Stack Development', pdf: '#' },
  { issuer: '2025', title: 'Modern JS Frameworks · Angular, Vue', pdf: '#' },
  { issuer: '2024', title: 'Backend · PHP & Laravel', pdf: '#' },
  { issuer: '2024', title: 'Version Control · Git & GitHub', pdf: '#' },
];
