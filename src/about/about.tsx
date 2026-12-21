import { useState } from 'react';

import useHash from '../hooks/useHash';
import ProjectsApp from '../projects';
import Terminal from '../terminal';
import { cx } from '../utils';
import styles from './about.module.scss';
import Coffee from './coffee';
import Stylus from './stylus';

const About = () => {
  // The tablet shows the projects app at #projects, and the terminal
  // everywhere else.
  const projectsOpen = useHash() === '#projects';
  const [activeProject, setActiveProject] = useState(0);

  // Once projects have been opened, the terminal is shown finished rather
  // than typing from the start, even if they were opened before it was.
  const [seenProjects, setSeenProjects] = useState(projectsOpen);
  if (projectsOpen && !seenProjects) setSeenProjects(true);

  return (
    <section className={styles.about} id="about">
      <div className={styles.desk}>
        <div className={styles.tablet} id="projects">
          <section className={styles.screen}>
            <div
              className={cx(styles.app, !projectsOpen && styles.current)}
              inert={projectsOpen}
            >
              <Terminal
                key={String(seenProjects)}
                complete={seenProjects}
                active={!projectsOpen}
              />
            </div>
            <ProjectsApp
              open={projectsOpen}
              active={activeProject}
              onSelect={setActiveProject}
            />
          </section>
        </div>
        <div className={styles.stylus}>
          <Stylus className={styles.stylus_svg} />
        </div>
        <Coffee className={styles.coffee} />
      </div>
    </section>
  );
};

export default About;
