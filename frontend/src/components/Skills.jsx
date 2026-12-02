import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { allVerifiedSkills, skillCategories } from '../constants/data';

const Skills = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const visibleGroups =
    selectedCategory === 'All'
      ? skillCategories
      : skillCategories.filter((g) => g.category === selectedCategory);

  return (
    <div className="pt-12 pb-24 sm:pb-32 bg-[#050505] overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Heading + Category Filter Pills */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 pt-10 border-t border-white/[0.06]">
          <div>
            <p className="font-mono text-xs tracking-[0.25em] text-zinc-500 uppercase mb-2.5">
              // TECHNICAL STACK
            </p>
            <h3 className="font-display text-2xl sm:text-4xl font-bold text-white tracking-tight">
              Technologies I Work With
            </h3>
          </div>

          <div
            role="tablist"
            aria-label="Filter technologies by category"
            className="flex flex-wrap gap-2"
          >
            {['All', ...skillCategories.map((g) => g.category)].map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={selectedCategory === tab}
                onClick={() => setSelectedCategory(tab)}
                className={`px-3.5 py-1.5 rounded-full font-mono text-[11px] tracking-wide border transition-colors cursor-pointer ${
                  selectedCategory === tab
                    ? 'bg-white text-black border-white font-semibold'
                    : 'bg-white/[0.03] text-zinc-400 border-white/10 hover:text-white hover:border-white/25'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Categorized Interactive Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-14">
          {visibleGroups.map((group) => (
            <motion.div
              key={group.category}
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="rounded-3xl bg-[#0c0c0e] border border-white/10 p-6 flex flex-col justify-between hover:border-white/25 transition-colors"
            >
              <div>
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

              <div className="flex flex-wrap gap-2">
                {group.items.map((skill) => {
                  const Icon = skill.icon;
                  return (
                    <a
                      key={skill.name}
                      href={skill.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.03] border border-white/10 hover:border-white/30 hover:bg-white/[0.08] transition-all"
                    >
                      <Icon className="w-4 h-4 text-zinc-300 group-hover:text-white transition-colors" />
                      <span className="font-mono text-xs text-zinc-200 group-hover:text-white">
                        {skill.name}
                      </span>
                    </a>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Subtle Marquee Strip matching Video-65117 */}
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
                className="shrink-0 inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-[#0c0c0e] border border-white/10 hover:border-white/30 transition-colors"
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
