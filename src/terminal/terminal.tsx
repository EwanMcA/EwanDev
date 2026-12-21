import { useLayoutEffect, useRef } from 'react';

import { PROJECTS } from '../projects';
import TerminalText from '../terminal_text';
import { clamp } from '../utils';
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

export const COMMAND_COUNT = COMMANDS.length;

// Each command gets one unit of progress: its prompt appears as the
// previous response does, it's typed over the first half of its unit,
// and its response shows three quarters of the way through.
const PROMPT_LEAD = 0.25;
const TYPING_END = 0.5;
const RESPONSE_AT = 0.75;

type TerminalProps = {
  // Scroll progress, in commands.
  progress: number;
};

const Terminal = ({ progress }: TerminalProps) => {
  const ref = useRef<HTMLDivElement>(null);

  // A trailing empty prompt follows the last command, as in a real shell.
  const lines = [...COMMANDS, { text: '', response: null }];
  const visible = lines.filter(
    (_, ix) => progress >= ix - PROMPT_LEAD || ix === 0,
  );

  // Keep the newest line in view, as a terminal does.
  useLayoutEffect(() => {
    if (ref.current) ref.current.scrollTop = ref.current.scrollHeight;
  });

  return (
    <div
      ref={ref}
      className={styles.terminal}
      aria-live="polite"
      aria-label="Terminal Portfolio"
    >
      {visible.map((cmd, ix) => {
        const typing = clamp((progress - ix) / TYPING_END, 0, 1);
        return (
          <div key={cmd.text}>
            <TerminalText
              text={cmd.text}
              typed={Math.round(typing * cmd.text.length)}
              cursor={ix === visible.length - 1}
            />
            {progress >= ix + RESPONSE_AT && cmd.response}
          </div>
        );
      })}
    </div>
  );
};

export default Terminal;
