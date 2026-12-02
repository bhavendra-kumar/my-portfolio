import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Code2 } from 'lucide-react';
import { gsap } from '../utils/animations';
import { projects } from '../constants/data';

const Projects = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.utils.toArray('.project-showcase').forEach((card) => {
        gsap.from(card, {
          y: 36,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: card,
            start: 'top 82%',
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="py-24 sm:py-32 px-5 sm:px-8 lg:px-12 bg-[#050505] border-t border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <p className="font-mono text-xs tracking-[0.25em] text-zinc-500 uppercase mb-3">
              // ARCHIVE // 03
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-white tracking-tight">
              Featured Projects
            </h2>
          </div>
          <p className="text-sm text-zinc-400 max-w-md leading-relaxed">
            Selected full-stack platforms and interactive builds—each engineered to solve a clear real-world problem end to end.
          </p>
        </div>

        {/* Large Editorial Project Showcases */}
        <div className="space-y-10">
          {projects.map((proj, idx) => {
            const reverseLayout = idx % 2 === 1;
            return (
              <motion.article
                key={proj.number}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.25 }}
                className="project-showcase group rounded-[2rem] bg-[#0c0c0e] border border-white/10 hover:border-white/25 transition-colors overflow-hidden"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                  {/* Large Visual Asset Showcase Pane */}
                  <div
                    className={`lg:col-span-5 relative bg-[#08080a] p-6 sm:p-8 flex items-center justify-center border-b lg:border-b-0 border-white/[0.08] ${
                      reverseLayout
                        ? 'lg:order-2 lg:border-l'
                        : 'lg:order-1 lg:border-r'
                    }`}
                  >
                    <div className="w-full aspect-[16/11] rounded-2xl overflow-hidden bg-zinc-950 border border-white/10 relative">
                      <img
                        src={proj.image}
                        alt={`${proj.name} visual preview`}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                      <span className="absolute top-3 left-3 font-mono text-[10px] tracking-[0.2em] text-zinc-200 px-3 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/10">
                        {proj.number} / {projects.length.toString().padStart(2, '0')}
                      </span>
                    </div>
                  </div>

                  {/* Detailed Engineering Case Study */}
                  <div
                    className={`lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between gap-6 ${
                      reverseLayout ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div className="space-y-5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-[11px] tracking-[0.2em] text-zinc-400 uppercase">
                          {proj.type}
                        </span>
                        <span className="font-mono text-[10px] text-zinc-500">
                          PROJECT // {proj.number}
                        </span>
                      </div>

                      <div>
                        <h3 className="font-display text-2xl sm:text-4xl font-bold text-white tracking-tight mb-3">
                          {proj.name}
                        </h3>
                        <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                          {proj.shortDesc}
                        </p>
                      </div>

                      {/* Problem Being Solved */}
                      <div className="rounded-2xl bg-white/[0.02] border border-white/[0.08] p-4 sm:p-5">
                        <p className="font-mono text-[10px] tracking-[0.18em] text-zinc-400 uppercase mb-1.5">
                          Problem Solved
                        </p>
                        <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                          {proj.problemSolved}
                        </p>
                      </div>

                      {/* Main Features */}
                      <div>
                        <p className="font-mono text-[10px] tracking-[0.18em] text-zinc-500 uppercase mb-2.5">
                          Main Features
                        </p>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {proj.features.map((feat) => (
                            <li
                              key={feat}
                              className="flex items-start gap-2 text-xs sm:text-sm text-zinc-300"
                            >
                              <CheckCircle2 className="w-4 h-4 text-zinc-400 mt-0.5 shrink-0" />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Stack Badges + Verified Action Links */}
                    <div className="pt-5 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex flex-wrap gap-1.5">
                        {proj.stack.map((tech) => (
                          <span
                            key={tech}
                            className="font-mono text-[10px] px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/10 text-zinc-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center gap-3 shrink-0">
                        <a
                          href={proj.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/[0.05] border border-white/15 font-mono text-xs text-zinc-200 hover:bg-white/15 hover:text-white transition-colors"
                        >
                          <Code2 className="w-3.5 h-3.5" />
                          GitHub
                        </a>

                        {proj.liveUrl && (
                          <a
                            href={proj.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-black font-mono text-xs font-semibold hover:bg-zinc-200 transition-colors"
                          >
                            Live Demo
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
