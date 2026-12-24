import { useState } from 'react';

import ContactApp from '../contact';
import useHash from '../hooks/useHash';
import ProjectsApp from '../projects';
import Terminal from '../terminal';
import { cx } from '../utils';
import styles from './about.module.scss';
import Coffee from './coffee';
import Stylus from './stylus';

const About = () => {
  // The tablet shows an app at #projects and #contact, and the terminal
  // everywhere else.
  const hash = useHash();
  const projectsOpen = hash === '#projects';
  const contactOpen = hash === '#contact';
  const appOpen = projectsOpen || contactOpen;

  // Once an app has been opened, the terminal is shown finished rather
  // than typing from the start, even if the app was opened before it was.
  const [seenApp, setSeenApp] = useState(appOpen);
  if (appOpen && !seenApp) setSeenApp(true);

  return (
    <section className={styles.about} id="about">
      <div className={styles.desk}>
        <div className={styles.tablet} id="projects">
          <section className={styles.screen} id="contact">
            <div
              className={cx(styles.app, !appOpen && styles.current)}
              inert={appOpen}
            >
              <Terminal
                key={String(seenApp)}
                complete={seenApp}
                active={!appOpen}
              />
            </div>
            <ProjectsApp open={projectsOpen} />
            <ContactApp open={contactOpen} />
          </section>
        </div>
        <div className={styles.stylus}>
          <Stylus className={styles.stylus_image} />
        </div>
        <Coffee className={styles.coffee} />
      </div>
    </section>
  );
};

export default About;
