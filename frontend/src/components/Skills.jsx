import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import SpotlightTiltCard from './SpotlightTiltCard';
import { gsap } from '../utils/animations';
import {
  allVerifiedSkills,
  skillCategories,
} from '../constants/data';

const Skills = () => {
  const sectionRef = useRef(null);
  const [selectedCategory, setSelectedCategory] = useState('All');

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced || !sectionRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.skills-reveal',
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.09,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 88%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const visibleGroups =
    selectedCategory === 'All'
      ? skillCategories
      : skillCategories.filter((g) => g.category === selectedCategory);

  const tabs = ['All', ...skillCategories.map((g) => g.category)];

  return (
    <div
      ref={sectionRef}
      className="relative pt-6 sm:pt-10 pb-14 sm:pb-16 lg:pb-20 bg-transparent overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Heading + Animated Category Filter Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 pt-10 border-t border-white/[0.06]">
          <div className="skills-reveal">
            <p className="font-mono text-xs tracking-[0.25em] text-zinc-500 uppercase mb-2.5">
              // TECH STACK
            </p>
            <h3 className="font-display text-2xl sm:text-4xl font-bold text-white tracking-tight">
              Technologies I Work With
            </h3>
          </div>

          <div
            role="tablist"
            aria-label="Filter technologies by category"
            className="skills-reveal flex flex-wrap gap-2"
          >
            {tabs.map((tab) => {
              const active = selectedCategory === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(tab)}
                  className={`relative px-3.5 py-1.5 rounded-full font-mono text-[11px] tracking-wide border transition-colors cursor-pointer ${
                    active
                      ? 'text-black border-white font-semibold'
                      : 'bg-white/[0.03] text-zinc-400 border-white/10 hover:text-white hover:border-white/25'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="skill-tab-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-white z-0"
                    />
                  )}
                  <span className="relative z-10">{tab}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Categorized Interactive Cards */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-12"
        >
          <AnimatePresence mode="popLayout">
            {visibleGroups.map((group) => (
              <motion.div
                key={group.category}
                layout
                initial={{ opacity: 0, y: 14, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                <SpotlightTiltCard
                  tiltMax={4}
                  spotlightColor="rgba(255, 255, 255, 0.09)"
                  className="h-full rounded-3xl bg-[#0c0c0e]/85 backdrop-blur-md border border-white/10 hover:border-white/30 p-5 sm:p-6 flex flex-col justify-between transition-colors"
                >
                  <div className="relative z-[2]">
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-mono text-[11px] tracking-[0.2em] text-zinc-500">
                        {group.code}
                      </span>
                      <span className="font-mono text-[10px] text-zinc-400 px-2.5 py-0.5 rounded-full bg-white/[0.04] border border-white/10">
                        {group.items.length.toString().padStart(2, '0')}
                      </span>
                    </div>

                    <h4 className="font-display text-xl font-bold text-white mb-1.5">
                      {group.category}
                    </h4>
                    <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed mb-5">
                      {group.description}
                    </p>
                  </div>

                  <div className="relative z-[2] flex flex-wrap gap-2">
                    {group.items.map((skill, sIdx) => {
                      const Icon = skill.icon;
                      return (
                        <motion.a
                          key={skill.name}
                          href={skill.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          initial={{ opacity: 0, y: 8 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, amount: 0.2 }}
                          transition={{ duration: 0.25, delay: sIdx * 0.03 }}
                          whileHover={{ y: -2, scale: 1.04 }}
                          whileTap={{ scale: 0.96 }}
                          className="group inline-flex items-center gap-2 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-xl bg-white/[0.03] border border-white/10 hover:border-white/35 hover:bg-white/[0.08] hover:shadow-[0_0_20px_rgba(255,255,255,0.08)] transition-all"
                        >
                          <Icon className="w-4 h-4 text-zinc-300 group-hover:text-white group-hover:rotate-6 transition-all duration-300" />
                          <span className="font-mono text-xs text-zinc-200 group-hover:text-white">
                            {skill.name}
                          </span>
                        </motion.a>
                      );
                    })}
                  </div>
                </SpotlightTiltCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Subtle Marquee Strip */}
      <div className="marquee-track marquee-mask">
        <div className="flex w-max animate-marquee-left gap-3.5">
          {[...allVerifiedSkills, ...allVerifiedSkills].map((skill, idx) => {
            const Icon = skill.icon;
            return (
              <a
                key={`${skill.name}-${idx}`}
                href={skill.url}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-[#0c0c0e]/85 backdrop-blur-md border border-white/10 hover:border-white/30 hover:bg-white/[0.05] transition-colors"
              >
                <Icon className="w-4 h-4 text-zinc-400" />
                <span className="font-mono text-xs text-zinc-300 whitespace-nowrap">
                  {skill.name}
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Skills;
