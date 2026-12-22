import { cx } from '../utils';
import { PROJECTS } from './data';
import styles from './projects_app.module.scss';

type ProjectsAppProps = {
  open: boolean;
  active: number;
  onSelect: (index: number) => void;
};

// Opened from the terminal, showing one project at a time.
const ProjectsApp = ({ open, active, onSelect }: ProjectsAppProps) => (
  <div
    className={cx(styles.app, open && styles.open)}
    inert={!open}
    role="region"
    aria-label="Projects"
  >
    <header className={styles.bar}>
      <a href="#about" className={styles.back}>
        <span aria-hidden="true">←</span> about
      </a>
      <span>projects.app</span>
      <span aria-hidden="true">
        {active + 1} / {PROJECTS.length}
      </span>
    </header>
    <div className={styles.pages}>
      {PROJECTS.map((project, ix) => (
        <article
          key={project.title}
          className={cx(styles.page, ix === active && styles.current)}
          inert={ix !== active}
        >
          <div className={styles.shot}>
            <img src={project.image} alt={`${project.title} screenshot`} />
          </div>
          <div className={styles.details}>
            <h2>{project.title}</h2>
            {project.description && <p>{project.description}</p>}
            <a href={project.link}>{project.linkText} ↗</a>
          </div>
        </article>
      ))}
    </div>
    <nav className={styles.tabs} aria-label="Choose a project">
      {PROJECTS.map((project, ix) => (
        <button
          key={project.title}
          type="button"
          className={styles.tab}
          aria-current={ix === active}
          onClick={() => onSelect(ix)}
        >
          <span className={styles.label}>{project.title}</span>
        </button>
      ))}
    </nav>
  </div>
);

export default ProjectsApp;
