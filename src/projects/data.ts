import battlesheet from './battlesheet.png';
import fluid from './fluid.webp';
import placeholder from './placeholder.jpeg';
import routiner from './routiner.jpg';
import systemic from './systemic.webp';

export type ProjectLink = {
  href: string;
  text: string;
};

export type Project = {
  image: string;
  title: string;
  description?: string;
  links: ProjectLink[];
};

export const PROJECTS: Project[] = [
  {
    image: systemic,
    title: 'Systemic',
    description: 'A village automation and resource acquisition game.',
    links: [
      { href: 'https://systemic-app-8sinn.ondigitalocean.app', text: 'Play' },
    ],
  },
  {
    image: routiner,
    title: 'RoutineR',
    description: 'Android app for keeping track of routines.',
    links: [{ href: 'https://github.com/EwanMcA/RoutineR', text: 'GitHub' }],
  },
  {
    image: battlesheet,
    title: 'Battlesheet',
    description: 'Web app to support tabletop gaming.',
    links: [{ href: 'https://github.com/EwanMcA/BattleSheet', text: 'GitHub' }],
  },
  {
    image: placeholder,
    title: 'PolitiFlow',
    links: [{ href: 'https://github.com/EwanMcA/Politiflow', text: 'GitHub' }],
  },
  {
    image: fluid,
    title: 'Fluid Simulation',
    description: 'Canvas-based fluid simulation.',
    links: [
      { href: 'https://ewanmca.github.io/fluid/', text: 'Demo' },
      { href: 'https://github.com/EwanMcA/fluid', text: 'GitHub' },
    ],
  },
];
