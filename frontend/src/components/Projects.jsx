import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, Code2 } from 'lucide-react';
import SpotlightTiltCard from './SpotlightTiltCard';
import Magnetic from './Magnetic';
import { gsap } from '../utils/animations';
import { projects } from '../constants/data';

const Projects = () => {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const dragState = useRef({ active: false, startX: 0, scrollLeft: 0, moved: false });
  const [scrollState, setScrollState] = useState({
    progress: 0,
    canLeft: false,
    canRight: true,
    activeIndex: 0,
  });

  const updateScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    const current = el.scrollLeft;
    const ratio = maxScroll > 0 ? current / maxScroll : 0;
    const activeIndex = Math.min(
      projects.length - 1,
      Math.round(ratio * (projects.length - 1))
    );
    setScrollState({
      progress: ratio,
      canLeft: current > 6,
      canRight: current < maxScroll - 6,
      activeIndex,
    });
  }, []);

  useEffect(() => {
    updateScrollState();
    window.addEventListener('resize', updateScrollState);
    return () => window.removeEventListener('resize', updateScrollState);
  }, [updateScrollState]);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.project-heading-reveal', {
        y: 22,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 82%',
          once: true,
        },
      });

      gsap.from('.project-card-item', {
        y: 26,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });

      gsap.fromTo(
        '.project-preview-reveal',
        { clipPath: 'inset(10% 0% 0% 0%)', scale: 1.04 },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          scale: 1,
          duration: 0.8,
          stagger: 0.09,
          ease: 'power3.out',
          clearProps: 'clipPath,transform',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollByCards = (direction) => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.min(430, el.clientWidth * 0.85);
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  const scrollToProjectIndex = (idx) => {
    const el = trackRef.current;
    if (!el) return;
    const cards = el.querySelectorAll('.project-card-item');
    const targetCard = cards[idx];
    if (!targetCard) return;
    el.scrollTo({
      left: targetCard.offsetLeft - el.offsetLeft,
      behavior: 'smooth',
    });
  };

  const handleMouseDown = (e) => {
    if (e.target.closest('a, button')) return;
    const el = trackRef.current;
    if (!el) return;
    dragState.current = {
      active: true,
      startX: e.pageX - el.offsetLeft,
      scrollLeft: el.scrollLeft,
      moved: false,
    };
  };

  const handleMouseMove = (e) => {
    const el = trackRef.current;
    if (!dragState.current.active || !el) return;
    const x = e.pageX - el.offsetLeft;
    const delta = x - dragState.current.startX;
    if (Math.abs(delta) > 5) {
      dragState.current.moved = true;
    }
    el.scrollLeft = dragState.current.scrollLeft - delta * 1.15;
  };

  const handleMouseUpOrLeave = () => {
    dragState.current.active = false;
  };

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="py-20 sm:py-24 px-5 sm:px-8 lg:px-12 bg-[#050505] border-t border-white/[0.06] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header + Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10">
          <div>
            <p className="project-heading-reveal font-mono text-xs tracking-[0.25em] text-zinc-500 uppercase mb-2.5">
              // ARCHIVE // 03
            </p>
            <h2 className="project-heading-reveal font-display text-3xl sm:text-5xl font-bold text-white tracking-tight">
              Featured Projects
            </h2>
          </div>

          <div className="project-heading-reveal flex items-center justify-between md:justify-end gap-4">
            <span className="font-mono text-[11px] tracking-[0.18em] text-zinc-400 uppercase">
              Swipe or Drag &rarr;
            </span>

            <div className="flex items-center gap-2">
              <Magnetic strength={0.22}>
                <button
                  type="button"
                  aria-label="Scroll projects left"
                  disabled={!scrollState.canLeft}
                  onClick={() => scrollByCards(-1)}
                  className="p-2.5 rounded-full border border-white/15 bg-white/[0.04] text-white hover:bg-white/15 disabled:opacity-30 disabled:cursor-not-allowed transition-all cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
              </Magnetic>
              <Magnetic strength={0.22}>
                <button
                  type="button"
                  aria-label="Scroll projects right"
                  disabled={!scrollState.canRight}
                  onClick={() => scrollByCards(1)}
                  className="p-2.5 rounded-full border border-white/15 bg-white/[0.04] text-white hover:bg-white/15 disabled:opacity-30 disabled:cursor-not-allowed transition-all cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </Magnetic>
            </div>
          </div>
        </div>

        {/* Horizontal Carousel Track with 3D Tilt Cards & Larger Previews */}
        <div
          ref={trackRef}
          onScroll={updateScrollState}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUpOrLeave}
          onMouseLeave={handleMouseUpOrLeave}
          className="no-scrollbar flex gap-5 overflow-x-auto snap-x snap-mandatory py-2 pb-5 select-none cursor-grab active:cursor-grabbing"
        >
          {projects.map((proj) => (
            <SpotlightTiltCard
              key={proj.number}
              tiltMax={4}
              spotlightColor="rgba(255, 255, 255, 0.085)"
              className="project-card-item group shrink-0 w-[86vw] sm:w-[360px] lg:w-[400px] snap-start rounded-3xl bg-[#0c0c0e] border border-white/10 hover:border-white/30 transition-colors overflow-hidden flex flex-col justify-between"
            >
              <div className="relative z-[2]">
                {/* Top Meta Header */}
                <div className="px-5 py-3.5 flex items-center justify-between gap-2 border-b border-white/[0.06]">
                  <span className="font-mono text-[10px] tracking-[0.18em] text-zinc-400">
                    // PROJECT {proj.number}
                  </span>
                  <span className="font-mono text-[9px] tracking-[0.14em] px-2.5 py-0.5 rounded-full bg-white/[0.05] border border-white/10 text-zinc-300 uppercase truncate max-w-[175px]">
                    {proj.type}
                  </span>
                </div>

                {/* Larger Framed Artwork with Clip Reveal + Smooth Hover Zoom */}
                <div className="project-preview-reveal relative h-40 sm:h-44 bg-[#08080a] p-4 flex items-center justify-center border-b border-white/[0.06] overflow-hidden">
                  <div className="pointer-events-none absolute inset-0 bg-radial from-white/[0.04] via-transparent to-transparent" />
                  <img
                    src={proj.image}
                    alt={`${proj.name} visual preview`}
                    loading="lazy"
                    draggable={false}
                    className="relative z-[1] max-h-full max-w-full w-auto object-contain rounded-xl group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                </div>

                {/* Core Hierarchy */}
                <div className="p-5 space-y-3">
                  <div>
                    <h3 className="font-display text-xl font-bold text-white tracking-tight mb-1">
                      {proj.name}
                    </h3>
                    <p className="text-xs text-zinc-300 leading-relaxed line-clamp-2">
                      {proj.shortDesc}
                    </p>
                  </div>

                  <div className="border-l-2 border-white/20 pl-3 py-0.5">
                    <p className="font-mono text-[9px] tracking-[0.18em] text-zinc-500 uppercase mb-0.5">
                      Problem Solved
                    </p>
                    <p className="text-[11px] text-zinc-400 leading-relaxed line-clamp-2">
                      {proj.problemSolved}
                    </p>
                  </div>

                  <div>
                    <p className="font-mono text-[9px] tracking-[0.18em] text-zinc-500 uppercase mb-1.5">
                      Key Features
                    </p>
                    <ul className="space-y-1">
                      {proj.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-1.5 text-[11px] text-zinc-300 leading-snug"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-zinc-400 mt-0.5 shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Animated Tech Tags + Action Footer */}
              <div className="relative z-[2] px-5 pb-5 pt-3 border-t border-white/[0.06] space-y-3.5">
                <div className="flex flex-wrap gap-1.5">
                  {proj.stack.map((tech, tIdx) => (
                    <motion.span
                      key={tech}
                      initial={{ opacity: 0, y: 6 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.25, delay: tIdx * 0.04 }}
                      whileHover={{ y: -1, borderColor: 'rgba(255,255,255,0.35)' }}
                      className="font-mono text-[9px] px-2 py-0.5 rounded-full bg-white/[0.04] border border-white/10 text-zinc-300 transition-colors"
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>

                <div className="flex items-center justify-between gap-2.5 pt-1">
                  <motion.a
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.96 }}
                    href={proj.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-full bg-white/[0.05] border border-white/15 font-mono text-[11px] text-zinc-200 hover:bg-white/15 hover:text-white transition-colors"
                  >
                    <Code2 className="w-3.5 h-3.5" />
                    GitHub
                  </motion.a>

                  {proj.liveUrl && (
                    <motion.a
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.97 }}
                      href={proj.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-white text-black font-mono text-[11px] font-semibold hover:bg-zinc-200 transition-colors group/btn"
                    >
                      Live Demo
                      <ArrowUpRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                    </motion.a>
                  )}
                </div>
              </div>
            </SpotlightTiltCard>
          ))}
        </div>

        {/* Horizontal Progress Bar & Quick Project Jump Index */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex-1 min-w-[180px] h-[2px] bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-white rounded-full transition-all duration-200"
              style={{ width: `${Math.max(18, scrollState.progress * 100)}%` }}
            />
          </div>

          <div className="flex items-center gap-1.5">
            {projects.map((proj, idx) => (
              <button
                key={proj.number}
                type="button"
                aria-label={`Jump to project ${proj.name}`}
                onClick={() => scrollToProjectIndex(idx)}
                className={`font-mono text-[10px] px-2 py-0.5 rounded-full border transition-colors cursor-pointer ${
                  scrollState.activeIndex === idx
                    ? 'bg-white text-black border-white font-semibold'
                    : 'bg-white/[0.03] text-zinc-400 border-white/10 hover:text-white'
                }`}
              >
                {proj.number}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
