import { cx } from '../utils';
import styles from './coffee.module.scss';
import mug from './mug.webp';

// A mug of coffee seen from directly above, rendered from
// blender/desk.blend with its shadow, and steam animated over it.
const Coffee = ({ className }: { className?: string }) => (
  <div className={cx(styles.coffee, className)} aria-hidden="true">
    <img className={styles.mug} src={mug} alt="" width={1100} height={1100} />

    <svg className={styles.steam} viewBox="0 0 200 160">
      <defs>
        <filter id="coffee-steam" x="-50%" y="-50%" width="200%" height="200%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.03"
            numOctaves="2"
            seed="4"
          />
          <feDisplacementMap in="SourceGraphic" scale="18" />
          <feGaussianBlur stdDeviation="3.5" />
        </filter>
      </defs>
      {/* The wisps drift through a fixed noise field, which warps them
          differently as they move. */}
      <g
        filter="url(#coffee-steam)"
        fill="none"
        stroke="#fff"
        strokeLinecap="round"
      >
        <path
          className={styles.wisp}
          d="M82 86 C74 70 92 58 106 66 S116 84 108 92"
          strokeWidth="9"
        />
        <path
          className={styles.wisp}
          d="M96 84 C110 80 118 92 110 104 S90 110 82 100"
          strokeWidth="8"
        />
        <path
          className={styles.wisp}
          d="M80 78 C66 80 62 96 72 104"
          strokeWidth="8"
        />
        <path
          className={styles.wisp}
          d="M92 74 C98 60 116 58 122 70"
          strokeWidth="7"
        />
      </g>
    </svg>
  </div>
);

export default Coffee;
