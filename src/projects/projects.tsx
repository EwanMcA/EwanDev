import React from 'react';

import { useMediaQuery } from 'react-responsive';

import battlesheet from './battlesheet.png';
import fluid from './fluid.jpg';
import placeholder from './placeholder.jpeg';
import styles from './projects.module.scss';
import routiner from './routiner.jpg';
import this_site from './this_site.png';

type ProjectProps = {
  images: string[];
  title: string;
  description?: string;
  link?: string;
  linkText?: string;
};

const Project = ({
  images,
  title,
  description,
  link = '',
  linkText = '',
}: ProjectProps) => {
  const mobile = useMediaQuery({ query: '(max-width: 1280px)' });

  return (
    <div className={styles.project}>
      <span className={styles.title}>{title}</span>
      <div className={styles['project-text']}>
        <h2>{title}</h2>
        <p>{description}</p>
        {link && <a href={link}>{linkText}</a>}
      </div>
      {mobile ? (
        <img className={styles['project-image']} src={images[0]} alt={title} />
      ) : (
        images.map((image, idx) => (
          <img
            key={idx}
            className={styles['project-image']}
            src={image}
            alt={title}
          />
        ))
      )}
    </div>
  );
};

const Projects = () => {
  return (
    <section className={styles.projects} id="projects">
      <div className={styles.inkTop} />
      <Project
        images={[routiner]}
        title="RoutineR"
        description="Android app for keeping track of routines."
        link="https://github.com/EwanMcA/RoutineR"
        linkText="GitHub"
      />
      <Project
        images={[battlesheet]}
        title="Battlesheet"
        description="Web app to support tabletop gaming."
        link="https://github.com/EwanMcA/BattleSheet"
        linkText="GitHub"
      />
      <Project
        images={[this_site]}
        title="This site"
        description="My personal site, built with React."
        link="https://github.com/EwanMcA/EwanDev"
        linkText="Github"
      />
      <Project
        images={[placeholder]}
        title="PolitiFlow"
        link="https://github.com/EwanMcA/Politiflow"
        linkText="Github"
      />
      <Project
        images={[fluid]}
        title="Fluid Simulation"
        description="Canvas-based fluid simulation."
        link="https://github.com/EwanMcA/fluid"
        linkText="Github"
      />
    </section>
  );
};

export default Projects;
