import Terminal from '../terminal';
import styles from './about.module.scss';
import Coffee from './coffee';
import Stylus from './stylus';

const About: React.FC = () => {
  return (
    <section className={styles.about} id="about">
      <div className={styles.desk}>
        <div className={styles.tablet}>
          <section
            className={[styles['terminal-container'], styles.screen].join(' ')}
          >
            <Terminal />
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
