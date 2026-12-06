import React, { useEffect, useRef } from 'react';
import { Cpu, ScanEye, Workflow } from 'lucide-react';
import SpotlightTiltCard from './SpotlightTiltCard';
import { gsap } from '../utils/animations';
import {
  aiDevelopmentApproach,
  aiSectionContent,
  appliedAiAreas,
} from '../constants/data';

const capabilityIcons = [Cpu, ScanEye, Workflow];

const Services = () => {
  const sectionRef = useRef(null);
  const desktopLineRef = useRef(null);
  const mobileLineRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced || !sectionRef.current) return undefined;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 86%',
          once: true,
        },
      });

      tl.fromTo(
        '.ai-header-reveal',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.58,
          stagger: 0.08,
          clearProps: 'transform,opacity',
        },
        0
      );

      tl.fromTo(
        '.ai-card',
        { y: 38, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.62,
          stagger: 0.11,
          clearProps: 'transform,opacity',
        },
        0.12
      );

      tl.fromTo(
        '.ai-card-icon',
        { scale: 0.82, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.42,
          stagger: 0.09,
          clearProps: 'transform,opacity',
        },
        0.18
      );

      if (desktopLineRef.current) {
        tl.fromTo(
          desktopLineRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.65,
            ease: 'power2.out',
            clearProps: 'transform',
          },
          0.32
        );
      }

      if (mobileLineRef.current) {
        tl.fromTo(
          mobileLineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            duration: 0.65,
            ease: 'power2.out',
            clearProps: 'transform',
          },
          0.32
        );
      }

      tl.fromTo(
        '.ai-stage-node',
        { scale: 0.82, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.36,
          stagger: 0.1,
          clearProps: 'transform,opacity',
        },
        0.34
      );

      tl.fromTo(
        '.ai-stage',
        { y: 16, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.42,
          stagger: 0.1,
          clearProps: 'transform,opacity',
        },
        0.36
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="expertise"
      className="relative pt-14 sm:pt-16 lg:pt-20 pb-10 px-5 sm:px-8 lg:px-12 bg-transparent border-t border-white/[0.06] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="section-aura pointer-events-none absolute top-12 right-[-6%] w-[30rem] h-[30rem] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.055)_0%,transparent_70%)] blur-2xl"
      />
      <div className="relative z-[2] max-w-7xl mx-auto">
        {/* Section Identity Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-8 mb-10 sm:mb-14">
          <div className="max-w-2xl">
            <p className="ai-header-reveal font-mono text-xs tracking-[0.24em] text-zinc-500 uppercase mb-3">
              {aiSectionContent.eyebrow}
            </p>
            <h2 className="ai-header-reveal font-display text-3xl sm:text-5xl font-bold text-white tracking-tight leading-[1.05]">
              {aiSectionContent.heading}
            </h2>
            <p className="ai-header-reveal font-display text-base sm:text-xl font-semibold text-zinc-300 mt-2.5 tracking-tight">
              {aiSectionContent.supportingHeading}
            </p>
          </div>

          <p className="ai-header-reveal text-sm text-zinc-400 lg:max-w-md leading-relaxed">
            {aiSectionContent.description}
          </p>
        </div>

        {/* Three Balanced AI Engineering Pillar Cards (Single Row on Desktop) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {appliedAiAreas.map((item, idx) => {
            const Icon = capabilityIcons[idx] || Cpu;
            const isThirdTablet = idx === 2 ? 'md:col-span-2 lg:col-span-1' : '';

            return (
              <div key={item.area} className={`flex ${isThirdTablet}`}>
                <SpotlightTiltCard
                  tiltMax={3.2}
                  spotlightColor="rgba(255, 255, 255, 0.085)"
                  className="ai-card group relative w-full h-full lg:min-h-[340px] rounded-3xl bg-[#0c0c0e]/85 backdrop-blur-md border border-white/[0.09] hover:border-white/30 hover:shadow-[0_18px_48px_rgba(255,255,255,0.04)] p-6 sm:p-7 lg:p-8 flex flex-col justify-between overflow-hidden transition-all duration-300"
                >
                  {/* Top hairline glow on hover */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-[2]"
                  />

                  {/* Subtle drifting ambient background surface sheen on hover */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-6 bg-[radial-gradient(circle_at_25%_20%,rgba(255,255,255,0.055),transparent_58%)] opacity-0 group-hover:opacity-100 group-hover:translate-x-3 group-hover:translate-y-2 transition-all duration-700 ease-out z-[1]"
                  />

                  <div className="relative z-[2]">
                    {/* Card Header: Number + Restrained Status Pill + Technical Icon */}
                    <div className="flex items-start justify-between gap-3 mb-6">
                      <div className="flex flex-wrap items-center gap-2 min-w-0">
                        <span className="font-mono text-[11px] tracking-[0.2em] text-zinc-500 shrink-0">
                          {item.code}
                        </span>

                        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-wide px-2.5 py-0.5 rounded-full bg-white/[0.03] border border-white/[0.08] text-zinc-400 group-hover:border-white/20 group-hover:text-zinc-300 transition-colors">
                          <span
                            aria-hidden="true"
                            className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                              item.isExploring
                                ? 'border border-zinc-400 bg-transparent'
                                : 'bg-zinc-300/80 group-hover:bg-white transition-colors'
                            }`}
                          />
                          <span>{item.status}</span>
                        </span>
                      </div>

                      <div className="ai-card-icon shrink-0 w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-zinc-300 group-hover:text-white group-hover:border-white/30 group-hover:bg-white/[0.08] group-hover:-translate-y-0.5 group-hover:scale-105 transition-all duration-300">
                        <Icon className="w-[18px] h-[18px] transition-transform duration-300 group-hover:rotate-6" />
                      </div>
                    </div>

                    {/* Title & Spacious Editorial Description */}
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight leading-snug mb-3">
                      {item.area}
                    </h3>
                    <p className="text-sm text-zinc-400 group-hover:text-zinc-300 leading-relaxed transition-colors">
                      {item.description}
                    </p>
                  </div>

                  {/* Technology Tags Footer with Subtle Staggered Hover Highlight */}
                  <div className="relative z-[2] pt-6 mt-6 border-t border-white/[0.07]">
                    <p className="font-mono text-[10px] tracking-[0.18em] text-zinc-500 uppercase mb-2.5">
                      Technologies
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {item.technologies.map((tech, tIdx) => (
                        <span
                          key={tech}
                          style={{ transitionDelay: `${tIdx * 28}ms` }}
                          className="font-mono text-[10px] px-2.5 py-1 rounded-full bg-white/[0.03] border border-white/[0.08] text-zinc-300 group-hover:border-white/22 group-hover:bg-white/[0.06] group-hover:text-zinc-100 hover:-translate-y-0.5 hover:!border-white/45 transition-all duration-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </SpotlightTiltCard>
              </div>
            );
          })}
        </div>

        {/* Secondary Visual: 4-Stage AI Development Approach */}
        <div className="mt-8 sm:mt-10 rounded-3xl bg-[#0c0c0e]/85 backdrop-blur-md border border-white/[0.09] p-5 sm:p-8">
          <div className="ai-header-reveal flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-7 sm:mb-8">
            <p className="font-mono text-[11px] tracking-[0.22em] text-zinc-400 uppercase">
              // MY AI DEVELOPMENT APPROACH
            </p>
            <span className="font-mono text-[10px] tracking-[0.16em] text-zinc-500 uppercase">
              From problem framing to practical feature
            </span>
          </div>

          <div className="relative grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-5">
            {/* Horizontal connecting line (tablet & desktop) */}
            <div
              aria-hidden="true"
              className="hidden md:block absolute left-4 right-[calc(25%-18px)] top-[15px] h-px bg-white/10"
            />
            <div
              ref={desktopLineRef}
              aria-hidden="true"
              className="hidden md:block absolute left-4 right-[calc(25%-18px)] top-[15px] h-px bg-gradient-to-r from-white/75 via-zinc-300/60 to-white/20 origin-left will-change-transform"
            />

            {/* Vertical connecting line (mobile) */}
            <div
              aria-hidden="true"
              className="md:hidden absolute left-[15px] top-4 bottom-4 w-px bg-white/10"
            />
            <div
              ref={mobileLineRef}
              aria-hidden="true"
              className="md:hidden absolute left-[15px] top-4 bottom-4 w-px bg-gradient-to-b from-white/75 via-zinc-300/60 to-white/20 origin-top will-change-transform"
            />

            {aiDevelopmentApproach.map((stage) => (
              <div
                key={stage.step}
                className="group/stage relative z-[2] flex items-start gap-4 md:block"
              >
                <div className="ai-stage-node shrink-0 w-8 h-8 rounded-full bg-[#0c0c0e] border border-white/20 group-hover/stage:border-white/55 group-hover/stage:bg-white/[0.08] flex items-center justify-center md:mb-4 transition-colors duration-300">
                  <span className="font-mono text-[11px] font-semibold text-zinc-200 group-hover/stage:text-white">
                    {stage.step}
                  </span>
                </div>

                <div className="ai-stage min-w-0 pt-0.5 md:pt-0">
                  <h3 className="font-mono text-xs tracking-[0.16em] font-semibold text-white uppercase mb-1.5">
                    {stage.step} &mdash; {stage.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-400 group-hover/stage:text-zinc-300 leading-relaxed transition-colors">
                    {stage.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
