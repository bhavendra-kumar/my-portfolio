import React, { useEffect, useRef } from 'react';
import { ScrollTrigger } from '../utils/animations';

/**
 * Hairline global scroll progress bar updated directly via DOM transform
 * so scrolling never triggers React re-renders.
 */
const ScrollProgress = () => {
  const barRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced || !barRef.current) return undefined;

    const trigger = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => {
        if (barRef.current) {
          barRef.current.style.transform = `scaleX(${self.progress.toFixed(4)})`;
        }
      },
    });

    return () => {
      trigger.kill();
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 right-0 h-[2px] z-[60] bg-white/[0.04]"
    >
      <div
        ref={barRef}
        className="h-full w-full bg-gradient-to-r from-zinc-400 via-white to-zinc-300 origin-left scale-x-0 will-change-transform"
      />
    </div>
  );
};

export default ScrollProgress;
