import { useEffect } from 'react';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { cx } from '../utils';
import styles from './home.module.scss';
import profileInk from './profileInk.svg';

gsap.registerPlugin(ScrollTrigger);

const Home = () => {
  useEffect(() => {
    const ctx = gsap.context(() => {
      // General fade for elements
      gsap.fromTo(
        '.fade-element',
        {
          opacity: 1,
        },
        {
          opacity: 0,
          immediateRender: false,
          scrollTrigger: {
            trigger: '#home',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        },
      );

      // Specific top-to-bottom mask fade for profile illustration
      gsap.to(`.${styles.profile}`, {
        webkitMaskPosition: '0% 0%',
        maskPosition: '0% 0%',
        scrollTrigger: {
          trigger: '#home',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      ScrollTrigger.refresh();
    });

    return () => ctx.revert();
  }, []);

  return (
    <section className={styles.homepage} id="home">
      <div className={styles.images}>
        <div className={styles.inkOnPaper}>
          <img
            src={profileInk}
            alt="Ewan McAndrew Profile Illustration"
            width={370}
            height={491}
            className={cx(styles.profile, 'fade-element')}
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
