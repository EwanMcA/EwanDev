// A stylus seen from above, drawn upright with the nib at the bottom.
const Stylus: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 30 320" aria-hidden="true">
    <defs>
      {/* Shading across the barrel makes it read as round. */}
      <linearGradient id="stylus-barrel" x1="0" x2="1" y1="0" y2="0">
        <stop offset="0%" stopColor="#5b5f63" />
        <stop offset="30%" stopColor="#3a3d40" />
        <stop offset="100%" stopColor="#151617" />
      </linearGradient>
      <linearGradient id="stylus-metal" x1="0" x2="1" y1="0" y2="0">
        <stop offset="0%" stopColor="#e8e8e6" />
        <stop offset="40%" stopColor="#b5b6b4" />
        <stop offset="100%" stopColor="#6c6d6b" />
      </linearGradient>
    </defs>

    {/* Barrel with a rounded cap */}
    <path d="M5 270 V16 a10 10 0 0 1 20 0 V270 z" fill="url(#stylus-barrel)" />
    <rect
      x="9"
      y="12"
      width="2.5"
      height="252"
      rx="1.25"
      fill="#fff"
      opacity="0.18"
    />

    {/* Band near the cap */}
    <rect x="5" y="46" width="20" height="6" fill="url(#stylus-metal)" />

    {/* Tapered grip and nib */}
    <path d="M5 270 L12 304 H18 L25 270 z" fill="url(#stylus-metal)" />
    <path
      d="M12 304 L15 314 L18 304 z"
      fill="#f4f2ec"
      stroke="#6c6d6b"
      strokeWidth="0.75"
    />
  </svg>
);

export default Stylus;
