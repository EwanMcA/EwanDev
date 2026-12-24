import { useEffect, useLayoutEffect, useRef, useState } from 'react';

import TerminalText from '../terminal_text';
import styles from './terminal.module.scss';

const COMMANDS = [
  {
    text: 'whoami',
    response: (
      <>
        <span className={styles.response}>Ewan McAndrew</span>
      </>
    ),
  },
  {
    text: 'jobs',
    response: (
      <>
        <span className={styles.response}>
          [1] running - Principal Software Engineer
        </span>
        <span className={styles.response}>
          [2] suspended - Platinum Recording Artist
        </span>
      </>
    ),
  },
  {
    text: 'history -E | grep software',
    response: (
      <>
        <span className={styles.response}>
          2016-2019 Software Development Engineer -{' '}
          <a href="https://www.csgi.com/">CSG International</a>
        </span>
        <span className={styles.response}>
          2019-2026 Software Developer / Senior Software Developer / Principal
          Software Developer - <a href="https://www.mintel.com">Mintel</a>
        </span>
        <span className={styles.response}>
          2026 Senior Software Engineer -{' '}
          <a href="https://www.vanta.com/">Vanta</a>
        </span>
      </>
    ),
  },
  {
    text: 'head ~/ewan/about.txt',
    response: (
      <>
        <p className={styles.response}>
          Senior software engineer with a decade of experience in full stack
          development.
        </p>
        <p className={styles.response}>
          I moved to London in 2019 from Brisbane Australia, where I studied
          physics and computer science at the&nbsp;
          <a href="https://about.uq.edu.au/">University of Queensland</a>.
        </p>
        <p className={styles.response}>
          Here I&apos;ve been pursuing my passion for software development, and
          gathering hobbies at an alarming rate.
        </p>
      </>
    ),
  },
  {
    text: 'ls ~/ewan',
    response: (
      <span className={styles.files}>
        <span>about.txt</span>
        <a href="#contact">contact/</a>
        <a href="#projects">projects/</a>
      </span>
    ),
  },
];

type TerminalProps = {
  // Show every line at once, rather than typing them out.
  complete: boolean;
};

const Terminal = ({ complete }: TerminalProps) => {
  const ref = useRef<HTMLDivElement>(null);
  // The line being typed; every earlier command has been answered.
  const [step, setStep] = useState(complete ? COMMANDS.length : 0);
  const advance = () => setStep((s) => s + 1);
  // Typing starts once the terminal is in view, not when the page loads.
  const [started, setStarted] = useState(complete);

  // Keep the newest line in view, as a terminal does.
  useLayoutEffect(() => {
    if (ref.current) ref.current.scrollTop = ref.current.scrollHeight;
  });

  useEffect(() => {
    const el = ref.current;
    if (started || !el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setStarted(true);
      },
      { threshold: 0.5 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [started]);

  return (
    <div
      ref={ref}
      className={styles.terminal}
      aria-live="polite"
      aria-label="Terminal Portfolio"
    >
      {started &&
        COMMANDS.slice(0, step + 1).map((cmd, ix) => (
          <div key={cmd.text}>
            <TerminalText
              text={cmd.text}
              animate={ix === step}
              onAnimationComplete={advance}
            />
            {ix < step && cmd.response}
          </div>
        ))}
      {/* An empty prompt waits with its cursor blinking, before the first
          command and after the last. */}
      {(!started || step >= COMMANDS.length) && (
        <div>
          <TerminalText
            text=""
            animate={false}
            onAnimationComplete={advance}
            hang
          />
        </div>
      )}
    </div>
  );
};

export default Terminal;
