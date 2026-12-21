import { cx } from '../utils';
import styles from './coffee.module.scss';

// A mug of coffee seen from directly above. The steam sits in its own
// layer so the mug's drop shadow doesn't apply to it.
const Coffee = ({ className }: { className?: string }) => (
  <div className={cx(styles.coffee, className)} aria-hidden="true">
    <svg className={styles.mug} viewBox="0 0 200 160">
      <defs>
        {/* The outer edge darkens as the ceramic curves away from the
            light, which defines the mug's shape without an outline. */}
        <radialGradient id="coffee-ceramic" cx="42%" cy="38%" r="62%">
          <stop offset="0%" stopColor="#fdfbf6" />
          <stop offset="75%" stopColor="#efe9dd" />
          <stop offset="100%" stopColor="#c9bfac" />
        </radialGradient>
        <linearGradient id="coffee-handle" x1="0" x2="0.3" y1="0" y2="1">
          <stop offset="0%" stopColor="#f8f5ee" />
          <stop offset="100%" stopColor="#cfc5b2" />
        </linearGradient>
        <linearGradient id="coffee-lip" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.9" />
          <stop offset="55%" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="coffee-wall" cx="50%" cy="50%" r="50%">
          <stop offset="85%" stopColor="#d9d1c1" />
          <stop offset="100%" stopColor="#f4f0e7" />
        </radialGradient>
        <radialGradient id="coffee-liquid" cx="45%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#3b2416" />
          <stop offset="70%" stopColor="#2a180d" />
          <stop offset="92%" stopColor="#5a3820" />
          <stop offset="100%" stopColor="#7a5232" />
        </radialGradient>
      </defs>

      {/* Handle */}
      <path
        d="M140 66 h22 a14 14 0 0 1 14 14 a14 14 0 0 1 -14 14 h-22 z"
        fill="url(#coffee-handle)"
      />
      <rect
        x="146"
        y="74"
        width="16"
        height="12"
        rx="6"
        fill="#2b2620"
        opacity="0.15"
      />

      {/* Body, inner wall and coffee */}
      <circle cx="90" cy="80" r="62" fill="url(#coffee-ceramic)" />
      {/* Glossy lip catching the light */}
      <circle
        cx="90"
        cy="80"
        r="57"
        fill="none"
        stroke="url(#coffee-lip)"
        strokeWidth="2"
      />
      <circle cx="90" cy="80" r="54" fill="url(#coffee-wall)" />
      <circle cx="90" cy="80" r="48" fill="url(#coffee-liquid)" />

      {/* Reflections on the coffee surface */}
      <ellipse
        cx="72"
        cy="62"
        rx="16"
        ry="7"
        fill="#fff"
        opacity="0.12"
        transform="rotate(-35 72 62)"
      />
      <ellipse
        cx="66"
        cy="57"
        rx="5"
        ry="2"
        fill="#fff"
        opacity="0.35"
        transform="rotate(-35 66 57)"
      />
    </svg>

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
