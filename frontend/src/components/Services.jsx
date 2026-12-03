import React, { useEffect, useRef } from 'react';
import SpotlightTiltCard from './SpotlightTiltCard';
import { gsap } from '../utils/animations';
import { focusAreas } from '../constants/data';

const Services = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.expertise-card', {
        y: 24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="expertise"
      className="pt-24 sm:pt-28 pb-12 px-5 sm:px-8 lg:px-12 bg-[#050505] border-t border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="font-mono text-xs tracking-[0.25em] text-zinc-500 uppercase mb-3">
              // 02. CORE EXECUTION
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-white tracking-tight">
              Technical Expertise
            </h2>
          </div>
          <p className="text-sm text-zinc-400 max-w-md leading-relaxed">
            Taking ideas from interface architecture and backend APIs through database modeling and production deployment.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {focusAreas.map((area) => (
            <SpotlightTiltCard
              key={area.code}
              tiltMax={4.5}
              className="expertise-card group rounded-3xl bg-[#0c0c0e] border border-white/10 hover:border-white/25 p-6 sm:p-7 flex flex-col justify-between transition-colors"
            >
              <div className="relative z-[2]">
                <p className="font-mono text-[11px] tracking-[0.2em] text-zinc-500 mb-5">
                  {area.code}
                </p>
                <h3 className="font-display text-xl font-bold text-white mb-3">
                  {area.title}
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed mb-6">
                  {area.desc}
                </p>
              </div>

              <div className="relative z-[2] flex flex-wrap gap-1.5 pt-4 border-t border-white/[0.07]">
                {area.tools.map((tool) => (
                  <span
                    key={tool}
                    className="font-mono text-[10px] px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/10 text-zinc-300 group-hover:border-white/20 transition-colors"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </SpotlightTiltCard>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
