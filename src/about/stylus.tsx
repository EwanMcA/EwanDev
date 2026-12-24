import diagonal from './stylus_diagonal.webp';
import flat from './stylus_flat.webp';

// A stylus seen from above, rendered from blender/desk.blend. Each angle
// it lies at is its own render, so the light and shadow stay in place.
const Stylus = ({ className }: { className?: string }) => (
  <picture>
    {/* Matches the lg breakpoint in responsive.scss. */}
    <source
      media="(min-width: 1280px)"
      srcSet={diagonal}
      width={480}
      height={640}
    />
    <img className={className} src={flat} alt="" width={720} height={320} />
  </picture>
);

export default Stylus;
