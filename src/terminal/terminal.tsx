import { useEffect, useLayoutEffect, useRef, useState } from 'react';

import { PROJECTS } from '../projects';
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
    text: 'projects --all --with-screenshots',
    response: (
      <>
        <span className={styles.response}>
          Found {PROJECTS.length} projects.
        </span>
        <span className={styles.response}>Opening projects.app…</span>
      </>
    ),
  },
];

// How long the last response stays on screen before onFinish is called.
const FINISH_DELAY_MS = 1500;

type TerminalProps = {
  // Called once every command has been typed and answered.
  onFinish: () => void;
};

const Terminal = ({ onFinish }: TerminalProps) => {
  const ref = useRef<HTMLDivElement>(null);
  // The command being typed; every earlier one has been answered.
  const [step, setStep] = useState(0);
  const advance = () => setStep((s) => s + 1);
  const finished = step >= COMMANDS.length;

  // Keep the newest line in view, as a terminal does.
  useLayoutEffect(() => {
    if (ref.current) ref.current.scrollTop = ref.current.scrollHeight;
  });

  useEffect(() => {
    if (!finished) return;
    const timeout = setTimeout(onFinish, FINISH_DELAY_MS);
    return () => clearTimeout(timeout);
  }, [finished, onFinish]);

  return (
    <div
      ref={ref}
      className={styles.terminal}
      aria-live="polite"
      aria-label="Terminal Portfolio"
    >
      {COMMANDS.slice(0, step + 1).map((cmd, ix) => (
        <div key={cmd.text}>
          <TerminalText
            text={cmd.text}
            animate={ix === step}
            onAnimationComplete={advance}
          />
          {ix < step && cmd.response}
        </div>
      ))}
      {/* A trailing empty prompt follows the last command, as in a real shell. */}
      {finished && (
        <TerminalText
          text=""
          animate={false}
          onAnimationComplete={advance}
          hang
        />
      )}
    </div>
  );
};

export default Terminal;
