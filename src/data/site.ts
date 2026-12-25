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

// Leave a link out (or empty) and the site hides its button instead of
// rendering a dead one. The same applies to `demo`, `code` and `pdf` below.
export const links: { linkedin?: string; github: string; cv?: string } = {
  // TODO: add the profile URL, e.g. 'https://www.linkedin.com/in/<profile>/'.
  linkedin: '',
  github: 'https://github.com/kenaydev',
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
    demo: 'https://freeday-quiz.onrender.com/',
    code: 'https://github.com/kenaydev/Freeday-quiz',
    image: '/projects/freedayquiz.webp',
  },
  {
    id: 'wanderlust',
    name: 'Wanderlust',
    summary: 'React · Node.js · MySQL',
    description:
      'A social network for travel lovers to share their trips and the hidden gems they find along the way.',
    tech: ['React', 'Node.js', 'MySQL'],
    code: 'https://github.com/kenaydev/ProyectoBlogViajes',
    image: '/projects/wanderlust.webp',
  },
  {
    id: 'filmgeek',
    name: 'FilmGeek',
    summary: 'React · JavaScript',
    description:
      'Explore movies by genre, with details for each title and recommendations of what to watch next.',
    tech: ['React', 'JavaScript'],
    demo: 'https://film-geek.vercel.app/',
    code: 'https://gitlab.com/criistiiniilla.1994/film-geek',
    image: '/projects/filmgeek.webp',
  },
];

export type Certification = {
  issuer: string;
  title: string;
  // Path inside /public, e.g. '/certs/full-stack.pdf'. Empty shows a card with no link.
  pdf?: string;
};

export const certifications: Certification[] = [
  { issuer: 'Digital Education', title: 'Full Stack Development' },
  { issuer: '2025', title: 'Modern JS Frameworks · Angular, Vue' },
  { issuer: '2024', title: 'Backend · PHP & Laravel' },
  { issuer: '2024', title: 'Version Control · Git & GitHub' },
];
