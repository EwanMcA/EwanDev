import { RefObject, useEffect, useState } from 'react';

type Options = {
  // Which edge of the viewport the element's bottom meets at 1: the
  // bottom, as a pinned element unpins, or the top, as it scrolls away.
  end?: 'bottom' | 'top';
};

// How far the page has scrolled through an element: 0 when its top meets
// the viewport's top, and 1 when its bottom meets the viewport edge named
// by `end`. It isn't clamped, so it's negative while the element is still
// coming into view and above 1 once it's past the end.
const useScrollProgress = (
  ref: RefObject<HTMLElement | null>,
  { end = 'bottom' }: Options = {},
): number => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const range = rect.height - (end === 'bottom' ? window.innerHeight : 0);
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
  }, [ref, end]);

  return progress;
};

export default useScrollProgress;
