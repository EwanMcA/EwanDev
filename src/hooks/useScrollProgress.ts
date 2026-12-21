import { RefObject, useEffect, useState } from 'react';

// How far the page has scrolled through an element taller than the
// viewport: 0 when its top meets the viewport's top, 1 when its bottom
// meets the viewport's bottom. It isn't clamped, so it's negative while
// the element is still coming into view and above 1 once it's leaving.
const useScrollProgress = (ref: RefObject<HTMLElement | null>): number => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const range = rect.height - window.innerHeight;
      setProgress(range > 0 ? -rect.top / range : 0);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [ref]);

  return progress;
};

export default useScrollProgress;
