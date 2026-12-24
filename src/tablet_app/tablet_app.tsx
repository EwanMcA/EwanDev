import type { ReactNode } from 'react';

import { cx } from '../utils';
import styles from './tablet_app.module.scss';

type TabletAppProps = {
  open: boolean;
  // Read out by screen readers.
  label: string;
  // Shown in the middle and at the right of the bar.
  name: string;
  status?: string;
  children: ReactNode;
};

// An app filling the tablet's screen, below a bar that leads back to the
// terminal.
const TabletApp = ({ open, label, name, status, children }: TabletAppProps) => (
  <div
    className={cx(styles.app, open && styles.open)}
    inert={!open}
    role="region"
    aria-label={label}
  >
    <header className={styles.bar}>
      <a href="#about" className={styles.back}>
        <span aria-hidden="true">←</span> about
      </a>
      <span>{name}</span>
      <span className={styles.status}>{status}</span>
    </header>
    {children}
  </div>
);

export default TabletApp;
