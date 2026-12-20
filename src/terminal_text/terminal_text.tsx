import { FC, useEffect, useState } from 'react';

import styles from './terminal_text.module.scss';

const BLINK_INTERVAL_MS = 400;

type TerminalTextProps = {
  text: string;
  // How many characters of the command have been typed.
  typed: number;
  cursor: boolean;
};

const TerminalText: FC<TerminalTextProps> = ({ text, typed, cursor }) => {
  const [cursorOn, setCursorOn] = useState(true);

  useEffect(() => {
    if (!cursor) return;
    const interval = setInterval(
      () => setCursorOn((on) => !on),
      BLINK_INTERVAL_MS,
    );
    return () => clearInterval(interval);
  }, [cursor]);

  return (
    <div className={styles.terminal_text}>
      <span className={styles.user}>ewan@dev</span>:
      <span className={styles.path}>~</span>
      {'$ '}
      <span>{text.substring(0, typed)}</span>
      <span
        aria-hidden="true"
        className={styles.cursor}
        style={{ visibility: cursor && cursorOn ? 'visible' : 'hidden' }}
      />
    </div>
  );
};

export default TerminalText;
