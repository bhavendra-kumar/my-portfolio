import React, { useEffect, useRef } from 'react';
import { Briefcase, Trophy } from 'lucide-react';
import { gsap } from '../utils/animations';
import { experienceItems } from '../constants/data';

const Experience = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.experience-reveal', {
        y: 26,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="py-24 sm:py-32 px-5 sm:px-8 lg:px-12 bg-[#050505] border-t border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="font-mono text-xs tracking-[0.25em] text-zinc-500 uppercase mb-3">
              // 04. EXPERIENCE
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-white tracking-tight">
              Experience &amp; Milestones
            </h2>
          </div>
          <p className="text-sm text-zinc-400 max-w-md leading-relaxed">
            Work-integrated software engineering, campus technical leadership, and competitive problem-solving milestones.
          </p>
        </div>

        {/* Experience Timeline */}
        <div className="relative pl-6 sm:pl-10 border-l border-white/15 space-y-8">
          {experienceItems.map((item, idx) => {
            const Icon = idx === 0 ? Briefcase : Trophy;
            return (
              <div key={item.title} className="experience-reveal relative">
                <span className="absolute -left-[29px] sm:-left-[45px] top-6 w-2.5 h-2.5 rounded-full bg-white ring-4 ring-[#050505]" />

                <article className="rounded-3xl bg-[#0c0c0e] border border-white/10 p-6 sm:p-8 hover:border-white/25 transition-colors">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-zinc-400 uppercase">
                      <Icon className="w-3.5 h-3.5 text-zinc-300" />
                      {item.category}
                    </span>
                    <span className="font-mono text-[11px] tracking-[0.14em] text-zinc-300 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10">
                      {item.period}
                    </span>
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white mb-1">
                    {item.title}
                  </h3>
                  <p className="text-sm text-zinc-400 font-medium mb-4">{item.org}</p>

                  <ul className="space-y-2.5">
                    {item.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm text-zinc-300 leading-relaxed"
                      >
                        <span className="mt-2 w-1 h-1 rounded-full bg-zinc-400 shrink-0" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Experience;
