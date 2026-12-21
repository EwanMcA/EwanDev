import { useRef } from 'react';

import useScrollProgress from '../hooks/useScrollProgress';
import { clamp } from '../utils';
import styles from './home.module.scss';
import profileInk from './profileInk.svg';

const Home = () => {
  const sectionRef = useRef<HTMLElement>(null);
  // Runs from 0 to 1 as Home scrolls off the top of the page, quickly at
  // first and easing towards the end.
  const scrolled = clamp(useScrollProgress(sectionRef, { end: 'top' }), 0, 1);
  const gone = 1 - (1 - scrolled) ** 2;
  // The illustration fades out, and its mask sweeps it away from the top.
  const maskPosition = `0% ${100 - gone * 100}%`;

  return (
    <section ref={sectionRef} className={styles.homepage} id="home">
      <div className={styles.images}>
        <div className={styles.inkOnPaper}>
          <img
            src={profileInk}
            alt="Ewan McAndrew Profile Illustration"
            width={370}
            height={491}
            className={styles.profile}
            style={{
              opacity: 1 - gone,
              maskPosition,
              WebkitMaskPosition: maskPosition,
            }}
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
};

export default Home;
