import battlesheet from './battlesheet.png';
import fluid from './fluid.jpg';
import placeholder from './placeholder.jpeg';
import routiner from './routiner.jpg';
import systemic from './systemic.webp';

export type Project = {
  image: string;
  title: string;
  description?: string;
  link: string;
  linkText: string;
};

export const PROJECTS: Project[] = [
  {
    image: systemic,
    title: 'Systemic',
    description: 'A village automation and resource acquisition game.',
    link: 'https://systemic-app-8sinn.ondigitalocean.app/scenario/3',
    linkText: 'Play',
  },
  {
    image: routiner,
    title: 'RoutineR',
    description: 'Android app for keeping track of routines.',
    link: 'https://github.com/EwanMcA/RoutineR',
    linkText: 'GitHub',
  },
  {
    image: battlesheet,
    title: 'Battlesheet',
    description: 'Web app to support tabletop gaming.',
    link: 'https://github.com/EwanMcA/BattleSheet',
    linkText: 'GitHub',
  },
  {
    image: placeholder,
    title: 'PolitiFlow',
    link: 'https://github.com/EwanMcA/Politiflow',
    linkText: 'GitHub',
  },
  {
    image: fluid,
    title: 'Fluid Simulation',
    description: 'Canvas-based fluid simulation.',
    link: 'https://github.com/EwanMcA/fluid',
    linkText: 'GitHub',
  },
];
