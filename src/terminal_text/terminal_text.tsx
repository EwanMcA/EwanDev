import { FC, useEffect, useRef, useState } from 'react';

import styles from './terminal_text.module.scss';

const TYPE_INTERVAL_MS = 100;
const BLINK_INTERVAL_MS = 400;

type TerminalTextProps = {
  text: string;
  animate: boolean;
  onAnimationComplete: () => void;
  delay?: number;
  hang?: boolean;
};

type Phase = 'waiting' | 'typing' | 'done';

const TerminalText: FC<TerminalTextProps> = ({
  text,
  animate,
  onAnimationComplete,
  delay = 2000,
  hang = false,
}) => {
  // Whether to animate is decided once, on mount.
  const [animated] = useState(animate);
  const [phase, setPhase] = useState<Phase>(animate ? 'waiting' : 'done');
  const [textIdx, setTextIdx] = useState(animate ? 0 : text.length);
  const [cursorOn, setCursorOn] = useState(true);

  // Keep the latest callback without restarting the timers when it changes.
  const onCompleteRef = useRef(onAnimationComplete);
  useEffect(() => {
    onCompleteRef.current = onAnimationComplete;
  }, [onAnimationComplete]);

  // Wait before starting to type.
  useEffect(() => {
    if (phase !== 'waiting') return;
    const timeout = setTimeout(() => setPhase('typing'), delay);
    return () => clearTimeout(timeout);
  }, [phase, delay]);

  // Type one character per tick, then finish one tick after the last.
  useEffect(() => {
    if (phase !== 'typing') return;
    const timeout = setTimeout(() => {
      if (textIdx < text.length) {
        setTextIdx(textIdx + 1);
      } else {
        setPhase('done');
      }
    }, TYPE_INTERVAL_MS);
    return () => clearTimeout(timeout);
  }, [phase, textIdx, text.length]);

  // Tell the parent shortly after an animated line finishes.
  useEffect(() => {
    if (phase !== 'done' || !animated) return;
    const timeout = setTimeout(() => onCompleteRef.current(), TYPE_INTERVAL_MS);
    return () => clearTimeout(timeout);
  }, [phase, animated]);

  // Blink the cursor until the line is done (or forever, with hang).
  const blinking = hang || phase !== 'done';
  useEffect(() => {
    if (!blinking) return;
    const interval = setInterval(
      () => setCursorOn((on) => !on),
      BLINK_INTERVAL_MS,
    );
    return () => clearInterval(interval);
  }, [blinking]);

  return (
    <div className={styles.terminal_text}>
      <span className={styles.user}>ewan@dev</span>:
      <span className={styles.path}>~</span>
      {'$ '}
      <span>{text.substring(0, textIdx)}</span>
      <span
        aria-hidden="true"
        className={styles.cursor}
        style={{ visibility: blinking && cursorOn ? 'visible' : 'hidden' }}
      />
    </div>
  );
};

export default TerminalText;
