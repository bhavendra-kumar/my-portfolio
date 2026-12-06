import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Code2,
} from 'lucide-react';
import SpotlightTiltCard from './SpotlightTiltCard';
import Magnetic from './Magnetic';
import { gsap } from '../utils/animations';
import { projects } from '../constants/data';

const Projects = () => {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const cardRefs = useRef([]);
  const dragStateRef = useRef({
    active: false,
    startX: 0,
    startScrollLeft: 0,
    moved: false,
  });

  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(projects.length > 1);
  const [isDragging, setIsDragging] = useState(false);
  const pinnedTargetRef = useRef(null);

  const syncScrollState = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    const currentLeft = track.scrollLeft;
    const progress = maxScroll > 0 ? Math.min(1, Math.max(0, currentLeft / maxScroll)) : 0;

    setScrollProgress(progress);
    setCanScrollPrev(currentLeft > 8);
    setCanScrollNext(currentLeft < maxScroll - 8);

    // If the user explicitly selected a trailing project whose offset clamps to maxScroll, keep its pill active while at the end
    if (
      pinnedTargetRef.current !== null &&
      maxScroll > 0 &&
      currentLeft >= maxScroll - 8
    ) {
      setActiveIndex(pinnedTargetRef.current);
      return;
    }
    if (currentLeft < maxScroll - 8) {
      pinnedTargetRef.current = null;
    }

    // Determine closest card aligned to the left edge of the track
    let closestIdx = 0;
    let minDistance = Infinity;
    cardRefs.current.forEach((cardEl, idx) => {
      if (!cardEl) return;
      const dist = Math.abs(cardEl.offsetLeft - currentLeft);
      if (dist < minDistance) {
        minDistance = dist;
        closestIdx = idx;
      }
    });
    setActiveIndex(closestIdx);
  }, []);

  useEffect(() => {
    syncScrollState();
    window.addEventListener('resize', syncScrollState);
    return () => window.removeEventListener('resize', syncScrollState);
  }, [syncScrollState]);

  const scrollToProject = useCallback((index) => {
    const track = trackRef.current;
    const clampedIndex = Math.max(0, Math.min(projects.length - 1, index));
    const targetCard = cardRefs.current[clampedIndex];
    if (!track || !targetCard) return;

    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    pinnedTargetRef.current =
      targetCard.offsetLeft >= maxScroll - 8 ? clampedIndex : null;
    if (pinnedTargetRef.current !== null) {
      setActiveIndex(clampedIndex);
    }

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    track.scrollTo({
      left: targetCard.offsetLeft,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  }, []);

  const handleStep = (direction) => {
    const track = trackRef.current;
    if (!track) return;

    pinnedTargetRef.current = null;
    const first = cardRefs.current[0];
    const second = cardRefs.current[1];
    const stepSize =
      first && second
        ? second.offsetLeft - first.offsetLeft
        : track.clientWidth * 0.85;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    track.scrollBy({
      left: direction * stepSize,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  };

  const handleMouseDown = (e) => {
    if (e.button !== 0) return;
    if (e.target.closest('a, button')) return;
    const track = trackRef.current;
    if (!track) return;

    pinnedTargetRef.current = null;
    dragStateRef.current = {
      active: true,
      startX: e.pageX,
      startScrollLeft: track.scrollLeft,
      moved: false,
    };
    setIsDragging(true);
  };

  const handleMouseMove = (e) => {
    if (!dragStateRef.current.active) return;
    const track = trackRef.current;
    if (!track) return;

    const deltaX = e.pageX - dragStateRef.current.startX;
    if (Math.abs(deltaX) > 4) {
      dragStateRef.current.moved = true;
    }
    track.scrollLeft = dragStateRef.current.startScrollLeft - deltaX;
  };

  const endDrag = () => {
    if (!dragStateRef.current.active) return;
    dragStateRef.current.active = false;
    setIsDragging(false);
  };

  const handleTrackClickCapture = (e) => {
    if (dragStateRef.current.moved) {
      e.preventDefault();
      e.stopPropagation();
      dragStateRef.current.moved = false;
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleStep(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handleStep(-1);
    }
  };

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.project-heading-reveal',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.56,
          stagger: 0.07,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 90%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.project-card-item',
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.62,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 88%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.project-preview-reveal',
        { clipPath: 'inset(10% 0% 0% 0%)', scale: 1.04 },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          scale: 1,
          duration: 0.52,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'clipPath,transform',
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

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative py-14 sm:py-16 lg:py-20 px-5 sm:px-8 lg:px-12 bg-transparent border-t border-white/[0.06] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[42rem] h-[24rem] rounded-full bg-[radial-gradient(ellipse,rgba(255,255,255,0.045)_0%,transparent_70%)] blur-2xl"
      />
      <div className="relative z-[2] max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-5 mb-7 sm:mb-8">
          <div>
            <p className="project-heading-reveal font-mono text-xs tracking-[0.25em] text-zinc-500 uppercase mb-2.5">
              // ARCHIVE // 03
            </p>
            <h2 className="project-heading-reveal font-display text-3xl sm:text-5xl font-bold text-white tracking-tight">
              Featured Projects
            </h2>
          </div>

          <p className="project-heading-reveal text-sm text-zinc-400 max-w-md leading-relaxed">
            Full-stack and AI-powered applications built around real user problems, clean backend architecture, and practical usability.
          </p>
        </div>

        {/* Carousel Navigation & Quick Index Pills */}
        <div className="project-heading-reveal flex flex-wrap items-center justify-between gap-3 sm:gap-4 mb-5 sm:mb-6">
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2" role="tablist" aria-label="Jump to project">
            {projects.map((proj, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={proj.number}
                  type="button"
                  onClick={() => scrollToProject(idx)}
                  aria-label={`View project ${proj.number}: ${proj.name}`}
                  aria-pressed={isActive}
                  className={`font-mono text-[11px] px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full border transition-all cursor-pointer ${
                    isActive
                      ? 'bg-white text-black border-white font-semibold'
                      : 'bg-white/[0.04] text-zinc-400 border-white/10 hover:border-white/30 hover:text-white'
                  }`}
                >
                  {proj.number}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 sm:gap-2.5">
            <span className="hidden sm:inline font-mono text-[10px] tracking-[0.18em] text-zinc-500 uppercase mr-2">
              {String(activeIndex + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
            </span>

            <Magnetic strength={0.2}>
              <button
                type="button"
                onClick={() => handleStep(-1)}
                disabled={!canScrollPrev}
                aria-label="Previous project"
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-white/15 bg-white/[0.04] flex items-center justify-center text-white hover:bg-white/15 hover:border-white/35 disabled:opacity-30 disabled:pointer-events-none transition-all cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
            </Magnetic>

            <Magnetic strength={0.2}>
              <button
                type="button"
                onClick={() => handleStep(1)}
                disabled={!canScrollNext}
                aria-label="Next project"
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-white/15 bg-white/[0.04] flex items-center justify-center text-white hover:bg-white/15 hover:border-white/35 disabled:opacity-30 disabled:pointer-events-none transition-all cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </Magnetic>
          </div>
        </div>

        {/* Horizontal Scroll Track — Same Card Shape & Size */}
        <div
          ref={trackRef}
          role="region"
          aria-label="Featured projects horizontal showcase"
          tabIndex={0}
          onScroll={syncScrollState}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={endDrag}
          onMouseLeave={endDrag}
          onClickCapture={handleTrackClickCapture}
          onKeyDown={handleKeyDown}
          className={`relative flex items-stretch gap-6 overflow-x-auto no-scrollbar pb-2 focus:outline-none ${
            isDragging
              ? 'cursor-grabbing select-none'
              : 'cursor-grab snap-x snap-mandatory scroll-smooth'
          }`}
        >
          {projects.map((proj, idx) => (
            <div
              key={proj.number}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              className="w-[88%] sm:w-[540px] lg:w-[calc(50%-12px)] shrink-0 snap-start flex"
            >
              <SpotlightTiltCard
                tiltMax={3.5}
                spotlightColor="rgba(255, 255, 255, 0.085)"
                className="project-card-item w-full group rounded-3xl bg-[#0c0c0e]/85 backdrop-blur-md border border-white/10 hover:border-white/30 transition-colors overflow-hidden flex flex-col justify-between"
              >
                <div className="relative z-[2]">
                  {/* Top Meta Header */}
                  <div className="px-4 sm:px-6 py-3.5 sm:py-4 flex items-center justify-between gap-2 border-b border-white/[0.06]">
                    <span className="font-mono text-[10px] tracking-[0.16em] sm:tracking-[0.18em] text-zinc-400 shrink-0">
                      // PROJECT {proj.number}
                    </span>
                    <span className="font-mono text-[9px] sm:text-[10px] tracking-[0.1em] sm:tracking-[0.14em] px-2.5 sm:px-3 py-1 rounded-full bg-white/[0.05] border border-white/10 text-zinc-300 uppercase truncate">
                      {proj.type}
                    </span>
                  </div>

                  {/* Preview Banner */}
                  <div className="project-preview-reveal relative h-36 sm:h-44 bg-[#08080a] p-4 sm:p-5 flex items-center justify-center border-b border-white/[0.06] overflow-hidden">
                    <img
                      src={proj.image}
                      alt={`${proj.name} visual preview`}
                      loading="lazy"
                      draggable={false}
                      className="max-h-full max-w-full w-auto object-contain rounded-xl group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                  </div>

                  {/* Core Details */}
                  <div className="p-4 sm:p-6 space-y-3.5 sm:space-y-4">
                    <div>
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight mb-1.5">
                        {proj.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                        {proj.shortDesc}
                      </p>
                    </div>

                    {/* Architecture / Engineering Focus */}
                    <div className="border-l-2 border-white/25 pl-3.5 py-0.5">
                      <p className="font-mono text-[10px] tracking-[0.18em] text-zinc-400 uppercase mb-1">
                        {proj.focusLabel}
                      </p>
                      <p className="text-xs text-zinc-300/90 leading-relaxed">
                        {proj.focusDetail}
                      </p>
                    </div>

                    {/* Key Features */}
                    <div>
                      <p className="font-mono text-[10px] tracking-[0.18em] text-zinc-500 uppercase mb-2">
                        Key Features
                      </p>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                        {proj.features.map((feat) => (
                          <li
                            key={feat}
                            className="flex items-start gap-1.5 text-xs text-zinc-300 leading-snug"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-zinc-400 mt-0.5 shrink-0" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Stack + Repository Footer */}
                <div className="relative z-[2] px-4 sm:px-6 pb-5 sm:pb-6 pt-3.5 sm:pt-4 border-t border-white/[0.06] space-y-3.5 sm:space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {proj.stack.map((tech) => (
                      <motion.span
                        key={tech}
                        whileHover={{ y: -1, borderColor: 'rgba(255,255,255,0.35)' }}
                        className="font-mono text-[10px] px-2.5 py-0.5 rounded-full bg-white/[0.04] border border-white/10 text-zinc-300 transition-colors"
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-1">
                    <Magnetic strength={0.2}>
                      <motion.a
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.96 }}
                        href={proj.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-white text-black font-mono text-xs font-semibold hover:bg-zinc-200 transition-colors group/btn"
                      >
                        <Code2 className="w-3.5 h-3.5" />
                        Repository
                        <ArrowUpRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                      </motion.a>
                    </Magnetic>

                    {proj.liveUrl && (
                      <motion.a
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.96 }}
                        href={proj.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-white/[0.05] border border-white/15 font-mono text-xs text-zinc-200 hover:bg-white/15 hover:text-white transition-colors"
                      >
                        Live Demo
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </motion.a>
                    )}
                  </div>
                </div>
              </SpotlightTiltCard>
            </div>
          ))}
        </div>

        {/* Scroll Progress Bar */}
        <div className="mt-5 flex items-center gap-4">
          <div className="flex-1 h-[2px] bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-white/75 rounded-full transition-[width] duration-200 ease-out"
              style={{
                width: `${Math.max(18, Math.round(scrollProgress * 100))}%`,
              }}
            />
          </div>
          <span className="font-mono text-[10px] tracking-[0.18em] text-zinc-500 uppercase whitespace-nowrap">
            Drag or scroll →
          </span>
        </div>
      </div>
    </section>
  );
};

export default Projects;
