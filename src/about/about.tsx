import { useCallback, useState } from 'react';

import ProjectsApp from '../projects';
import Terminal from '../terminal';
import { cx } from '../utils';
import styles from './about.module.scss';
import Coffee from './coffee';
import Stylus from './stylus';

const About = () => {
  // The terminal plays out on its own, then opens the projects app.
  const [appOpen, setAppOpen] = useState(false);
  const [activeProject, setActiveProject] = useState(0);
  const openApp = useCallback(() => setAppOpen(true), []);

  return (
    <section className={styles.about} id="about">
      <div className={styles.desk}>
        <div className={styles.tablet} id="projects">
          <section className={styles.screen}>
            <div
              className={cx(styles.app, !appOpen && styles.current)}
              inert={appOpen}
            >
              <Terminal onFinish={openApp} />
            </div>
            <ProjectsApp
              open={appOpen}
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
