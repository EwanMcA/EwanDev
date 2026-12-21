export const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);

// Joins the class names that are set, skipping false and undefined.
export const cx = (...classes: (string | false | undefined)[]) =>
  classes.filter(Boolean).join(' ');
