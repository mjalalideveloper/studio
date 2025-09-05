export type Project = {
  id: string;
  name: string;
  description: string;
  stack: string[];
  link: string;
};

export type Experience = {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
};

export const about =
  "I am a passionate developer with a knack for building beautiful and functional web applications. My journey in programming started with a simple 'Hello, World!' and has since evolved into a full-fledged career. I thrive on solving complex problems and continuously learning new technologies. This terminal-style resume is a small tribute to the command line, where every developer spends a significant amount of their time.";

export const skills = [
  'JavaScript (ES6+)',
  'TypeScript',
  'React / Next.js',
  'Node.js',
  'Python',
  'Go',
  'Firebase',
  'Google Cloud',
  'Docker',
  'Tailwind CSS',
  'SQL & NoSQL',
  'CI/CD',
];

export const experience: Experience[] = [
  {
    id: 'exp1',
    role: 'Senior Software Engineer',
    company: 'Tech Giant Inc.',
    period: '2021 - Present',
    description:
      'Led the development of a high-traffic e-commerce platform using Next.js and microservices architecture. Improved performance by 30% and mentored junior developers.',
  },
  {
    id: 'exp2',
    role: 'Software Engineer',
    company: 'Startup Innovations',
    period: '2019 - 2021',
    description:
      'Built and maintained a SaaS application from the ground up with React and Node.js. Implemented key features and contributed to a 50% growth in user base.',
  },
];

export const projects: Project[] = [
  {
    id: 'proj1',
    name: 'Code-Terminal-Resume',
    description: 'This very resume you are looking at. A fun project to blend web development with a retro terminal aesthetic.',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Genkit'],
    link: '#',
  },
  {
    id: 'proj2',
    name: 'AI-Powered Chatbot',
    description: 'A customer service chatbot that uses natural language processing to understand and respond to user queries in real-time.',
    stack: ['Python', 'TensorFlow', 'Flask', 'React'],
    link: '#',
  },
];

export const contact = {
  email: 'your-email@example.com',
  github: 'your-github-username',
  linkedin: 'your-linkedin-profile',
};
