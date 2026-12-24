import styles from './home.module.scss';
import profileInk from './profileInk.svg';

const Home = () => (
  <section className={styles.homepage} id="home">
    <div className={styles.paper}>
      <div className={styles.inkOnPaper}>
        <img
          src={profileInk}
          alt="Ewan McAndrew Profile Illustration"
          width={370}
          height={491}
          className={styles.profile}
        />
      </div>
    </div>
    <nav className={styles.menu}>
      <ul>
        <li>
          <a href="#about">About</a>
        </li>
        <li>
          <a href="#projects">Projects</a>
        </li>
        <li>
          <a href="#contact">Contact</a>
        </li>
      </ul>
    </nav>
  </section>
);

export default Home;
