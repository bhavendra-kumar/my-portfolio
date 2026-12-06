import React, { useEffect } from 'react';
import { ReactLenis, useLenis } from 'lenis/react';
import Hero from './components/Hero';
import { gsap, ScrollTrigger } from './utils/animations';

const LenisGsapSync = () => {
  const lenis = useLenis(() => {
    ScrollTrigger.update();
  });

  useEffect(() => {
    if (!lenis) return undefined;

    const tick = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    let cancelled = false;
    document.fonts?.ready.then(() => {
      if (!cancelled) {
        ScrollTrigger.refresh();
      }
    });

    return () => {
      cancelled = true;
      gsap.ticker.remove(tick);
    };
  }, [lenis]);

  return null;
};

const App = () => {
  return (
    <ReactLenis root options={{ autoRaf: false, lerp: 0.16, smoothWheel: true }}>
      <LenisGsapSync />
      <Hero />
    </ReactLenis>
  );
};

export default App;
