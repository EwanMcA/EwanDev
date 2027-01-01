import TabletApp from '../tablet_app';
import { PROJECTS } from './data';
import styles from './projects_app.module.scss';

type ProjectsAppProps = {
  open: boolean;
};

// Opened from the terminal, laying out every project at once.
const ProjectsApp = ({ open }: ProjectsAppProps) => (
  <TabletApp
    open={open}
    label="Projects"
    name="projects.app"
    status={`${PROJECTS.length} projects`}
  >
    <ul className={styles.grid}>
      {PROJECTS.map((project) => (
        <li key={project.title} className={styles.card}>
          <div className={styles.shot}>
            <img src={project.image} alt={`${project.title} screenshot`} />
          </div>
          <div className={styles.details}>
            <h2>{project.title}</h2>
            {project.description && <p>{project.description}</p>}
            <div className={styles.links}>
              {project.links.map((link) => (
                <a key={link.href} href={link.href}>
                  {link.text} ↗
                </a>
              ))}
            </div>
          </div>
        </li>
      ))}
    </ul>
  </TabletApp>
);

export default ProjectsApp;
