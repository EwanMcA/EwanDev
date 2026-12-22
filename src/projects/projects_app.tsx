import { cx } from '../utils';
import { PROJECTS } from './data';
import styles from './projects_app.module.scss';

type ProjectsAppProps = {
  open: boolean;
};

// Opened from the terminal, laying out every project at once.
const ProjectsApp = ({ open }: ProjectsAppProps) => (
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
      <span>{PROJECTS.length} projects</span>
    </header>
    <ul className={styles.grid}>
      {PROJECTS.map((project) => (
        <li key={project.title} className={styles.card}>
          <div className={styles.shot}>
            <img src={project.image} alt={`${project.title} screenshot`} />
          </div>
          <div className={styles.details}>
            <h2>{project.title}</h2>
            {project.description && <p>{project.description}</p>}
            <a href={project.link}>{project.linkText} ↗</a>
          </div>
        </li>
      ))}
    </ul>
  </div>
);

export default ProjectsApp;
