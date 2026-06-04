import { useEffect } from 'react';
import { animate, motion, useMotionValue, useTransform, useReducedMotion } from 'framer-motion';

interface AnimatedNumberProps {
  value: number;
  /** Format the (animating) number into a display string. */
  format?: (n: number) => string;
  /** Animation duration in seconds. */
  duration?: number;
  className?: string;
}

/** Counts up to `value` on mount/update — gives stat cards a premium feel. */
export function AnimatedNumber({
  value,
  format = (n) => Math.round(n).toLocaleString(),
  duration = 1.1,
  className,
}: AnimatedNumberProps) {
  const reduce = useReducedMotion();
  const mv = useMotionValue(reduce ? value : 0);
  const text = useTransform(mv, (latest) => format(latest));

  useEffect(() => {
    if (reduce) {
      mv.set(value);
      return;
    }
    const controls = animate(mv, value, { duration, ease: [0.22, 1, 0.36, 1] });
    return controls.stop;
  }, [value, duration, reduce, mv]);

  return <motion.span className={className}>{text}</motion.span>;
}
