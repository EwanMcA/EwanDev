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
];

// Typed after the commands and left waiting for Enter, which opens the
// projects page.
const OPEN_PROJECTS = 'projects --all --with-screenshots';
// Every command has been answered and OPEN_PROJECTS has been typed.
const DONE = COMMANDS.length + 1;

// Elements that handle Enter themselves, so it shouldn't open projects.
const INTERACTIVE = 'a, button, input, select, textarea, [contenteditable]';

type TerminalProps = {
  // Show every line at once, rather than typing them out.
  complete: boolean;
  // Whether the terminal is the app on screen, so Enter can open projects.
  active: boolean;
};

const Terminal = ({ complete, active }: TerminalProps) => {
  const ref = useRef<HTMLDivElement>(null);
  // The line being typed; every earlier command has been answered.
  const [step, setStep] = useState(complete ? DONE : 0);
  const advance = () => setStep((s) => s + 1);
  const done = step >= DONE;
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

  // Once it's waiting, Enter opens projects while the tablet is on screen.
  useEffect(() => {
    if (!done || !active) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Enter' || event.repeat) return;
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) {
        return;
      }
      if (
        event.target instanceof Element &&
        event.target.closest(INTERACTIVE)
      ) {
        return;
      }
      const rect = ref.current?.getBoundingClientRect();
      if (!rect || rect.bottom <= 0 || rect.top >= window.innerHeight) return;
      event.preventDefault();
      window.location.hash = 'projects';
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [done, active]);

  return (
    <div
      ref={ref}
      className={styles.terminal}
      aria-live="polite"
      aria-label="Terminal Portfolio"
    >
      {/* Until then, an empty prompt waits with its cursor blinking. */}
      {!started && (
        <TerminalText
          text=""
          animate={false}
          onAnimationComplete={advance}
          hang
        />
      )}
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
      {step >= COMMANDS.length && (
        <div>
          <TerminalText
            text={OPEN_PROJECTS}
            animate={!done}
            onAnimationComplete={advance}
            hang
          />
          {done && (
            <>
              <a
                href="#projects"
                className={styles.enter}
                aria-label="Enter: open projects"
              >
                Enter <span aria-hidden="true">{'\u21A9\uFE0E'}</span>
              </a>
              <span className={styles.or}>
                or <a href="#contact">contact me</a>
              </span>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default Terminal;
