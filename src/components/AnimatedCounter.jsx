import { useEffect, useState } from 'react';
import { animate } from 'framer-motion';

export default function AnimatedCounter({ value, suffix = '' }) {
  const numericValue = Number(value) || 0;
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const controls = animate(display, numericValue, {
      duration: 0.8,
      ease: 'easeOut',
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [numericValue]);

  return `${display}${suffix}`;
}
