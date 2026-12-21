import { CSSProperties, useEffect, useRef } from 'react';

import useScrollProgress from '../hooks/useScrollProgress';
import ProjectsApp, { PROJECTS } from '../projects';
import Terminal, { COMMAND_COUNT } from '../terminal';
import styles from './about.module.scss';
import Coffee from './coffee';
import Stylus from './stylus';

// Scrolling through the section drives the tablet: one unit per terminal
// command, then one per project once the projects app has opened.
const TOTAL_UNITS = COMMAND_COUNT + PROJECTS.length;

const About: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const fraction = useScrollProgress(sectionRef);
  const progress = fraction * TOTAL_UNITS;

  // How far the page has scrolled while the desk is pinned, so the paper
  // background can hold still with it.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const range = section.offsetHeight - window.innerHeight;
    document.documentElement.style.setProperty(
      '--pinned-scroll',
      `${fraction * range}px`,
    );
  }, [fraction]);

  const appOpen = progress >= COMMAND_COUNT;
  const activeProject = Math.min(
    Math.max(Math.floor(progress - COMMAND_COUNT), 0),
    PROJECTS.length - 1,
  );

  // Choosing a project scrolls to the middle of its unit.
  const selectProject = (ix: number) => {
    const section = sectionRef.current;
    if (!section) return;
    const top = section.getBoundingClientRect().top + window.scrollY;
    const range = section.offsetHeight - window.innerHeight;
    const unit = COMMAND_COUNT + ix + 0.5;
    window.scrollTo({ top: top + (unit / TOTAL_UNITS) * range });
  };

  return (
    <section
      ref={sectionRef}
      className={styles.about}
      id="about"
      style={
        {
          '--units': TOTAL_UNITS,
          '--projects-at': COMMAND_COUNT + 0.5,
        } as CSSProperties
      }
    >
      <div id="projects" className={styles.projects_anchor} />
      <div className={styles.stage}>
        <div className={styles.desk}>
          <div className={styles.tablet}>
            <section className={styles.screen}>
              <div
                className={[styles.app, !appOpen && styles.current]
                  .filter(Boolean)
                  .join(' ')}
                inert={appOpen}
              >
                <Terminal progress={progress} />
              </div>
              <ProjectsApp
                open={appOpen}
                active={activeProject}
                onSelect={selectProject}
              />
            </section>
          </div>
          <div className={styles.stylus}>
            <Stylus className={styles.stylus_svg} />
          </div>
          <Coffee className={styles.coffee} />
        </div>
      </div>
    </section>
  );
};

export default About;
