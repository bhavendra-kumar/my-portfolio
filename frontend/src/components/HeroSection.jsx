import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useLenis } from '@studio-freight/react-lenis';
import { ArrowDown, ArrowUpRight, Download } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { gsap, ScrollTrigger } from '../utils/animations';
import { heroChapters } from '../constants/data';
import cutoutPortrait from '../assets/bhavendra-cutout.png';
import resumePdf from '../assets/Bhavendra_Kumar_Y.pdf';

const LazyScene = lazy(() => import('./Scene'));

const HeroSection = () => {
  const sectionRef = useRef(null);
  const portraitRef = useRef(null);
  const triggerRef = useRef(null);
  const scrollProgressRef = useRef(0);
  const [chapterIndex, setChapterIndex] = useState(0);
  const [enable3D, setEnable3D] = useState(false);
  const lenis = useLenis();

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const wideEnough = window.innerWidth >= 768;
    setEnable3D(!reduced && wideEnough);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const ctx = gsap.context(() => {
      if (prefersReduced) return;

      gsap.from('.hero-entrance', {
        y: 22,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      const isDesktop = window.innerWidth >= 1024;
      if (isDesktop) {
        const st = ScrollTrigger.create({
          trigger: section,
          start: 'top top',
          end: '+=135%',
          pin: true,
          scrub: 0.75,
          anticipatePin: 1,
          onUpdate: (self) => {
            const p = self.progress;
            scrollProgressRef.current = p;

            const nextIdx = p < 0.34 ? 0 : p < 0.68 ? 1 : 2;
            setChapterIndex((prev) => (prev === nextIdx ? prev : nextIdx));

            if (portraitRef.current) {
              const rotY = (p - 0.5) * 9;
              const scale = 1 + Math.sin(p * Math.PI) * 0.035;
              portraitRef.current.style.transform = `perspective(1200px) rotateY(${rotY}deg) scale(${scale})`;
            }
          },
        });
        triggerRef.current = st;
      }
    }, sectionRef);

    return () => {
      triggerRef.current = null;
      ctx.revert();
    };
  }, []);

  const jumpToChapter = (idx) => {
    const st = triggerRef.current;
    const targetProgress = idx === 0 ? 0.02 : idx === 1 ? 0.5 : 0.9;
    if (st) {
      const targetScroll = st.start + (st.end - st.start) * targetProgress;
      if (lenis) {
        lenis.scrollTo(targetScroll, { duration: 0.85 });
      } else {
        window.scrollTo({ top: targetScroll, behavior: 'smooth' });
      }
    } else {
      setChapterIndex(idx);
    }
  };

  const scrollToSection = (id) => {
    const target = document.getElementById(id);
    if (!target) return;
    if (lenis) {
      lenis.scrollTo(target, { offset: -72, duration: 1.1 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const active = heroChapters[chapterIndex];

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-screen lg:h-screen w-full overflow-hidden bg-[#050505]"
    >
      {/* Full-bleed Studio Radial Backdrop */}
      <div className="hero-studio-backdrop pointer-events-none absolute inset-0 z-0" />

      {/* Subtle selective 3D orbital accent behind cutout */}
      {enable3D && (
        <div className="pointer-events-none absolute inset-0 z-[2] opacity-40">
          <Suspense fallback={null}>
            <LazyScene scrollProgressRef={scrollProgressRef} />
          </Suspense>
        </div>
      )}

      {/* Centered Large Cutout Portrait anchored from bottom */}
      <div className="pointer-events-none absolute inset-0 z-[5] flex items-end justify-center pt-12 sm:pt-14">
        <div
          ref={portraitRef}
          className="hero-entrance relative flex items-end justify-center h-[68vh] sm:h-[82vh] lg:h-[88vh] max-h-[880px] transition-transform duration-150 ease-out"
        >
          <img
            src={cutoutPortrait}
            alt="Bhavendra Kumar"
            className="portrait-bottom-fade h-full w-auto max-w-none object-contain object-bottom drop-shadow-[0_24px_48px_rgba(0,0,0,0.45)] contrast-[1.03] brightness-[0.98]"
          />
        </div>
      </div>

      {/* Bottom Dark Scrim */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[52%] lg:h-36 bg-gradient-to-t from-[#050505] via-[#050505]/85 lg:via-[#050505]/65 to-transparent z-[8]" />

      {/* Foreground Editorial Grid (Wider track keeps left/right titles clear of person) */}
      <div className="relative z-10 h-full min-h-screen lg:min-h-0 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 pt-24 pb-7 flex flex-col justify-end lg:justify-between">
        <div className="hidden lg:block h-4" />

        {/* Middle Row: Compact Left Title | Wide Open Center for Person | Right Callout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-end lg:items-center gap-5 lg:gap-4 lg:my-auto">
          {/* Left Headline (confined to 4 cols + narrower Space Grotesk font) */}
          <div className="lg:col-span-4 text-left hero-entrance">
            <AnimatePresence mode="wait">
              <motion.div
                key={`hero-left-${active.id}`}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="font-mono text-[11px] sm:text-xs tracking-[0.22em] text-zinc-200 uppercase mb-2.5 drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
                  {active.eyebrowPrefix}
                  <span className="border-b border-white/60 pb-0.5 text-white">
                    {active.eyebrowName}
                  </span>
                </p>
                <h1 className="font-hero font-bold text-4xl sm:text-5xl lg:text-[2.3rem] xl:text-[3.25rem] leading-[0.94] tracking-tight text-white uppercase drop-shadow-[0_6px_24px_rgba(0,0,0,0.8)]">
                  {active.titleTop}
                  <br />
                  <span className="text-zinc-200">{active.titleBottom}</span>
                </h1>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Wide Center Channel reserved for Enlarged Cutout Portrait */}
          <div className="hidden lg:block lg:col-span-5" />

          {/* Right Technical Eyebrow + Concise Summary */}
          <div className="lg:col-span-3 lg:text-right flex flex-col lg:items-end justify-center hero-entrance">
            <AnimatePresence mode="wait">
              <motion.div
                key={`hero-right-${active.id}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className="max-w-xs drop-shadow-[0_2px_14px_rgba(0,0,0,0.9)]"
              >
                <p className="font-mono text-[10px] sm:text-[11px] tracking-[0.2em] text-zinc-200 uppercase mb-2">
                  {active.tag}
                </p>
                <p className="text-xs sm:text-sm text-zinc-200/95 leading-relaxed">
                  {active.blurb}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Bottom Bar: Left Scrub Cue + Socials | Right CTA Pills */}
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 pt-6 hero-entrance">
          {/* Bottom-Left: Scroll Cue + Chapter Dots + Verified Social Links */}
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => scrollToSection('about')}
              className="inline-flex items-center gap-1.5 font-mono text-[10px] sm:text-[11px] tracking-[0.2em] text-zinc-300 hover:text-white uppercase transition-colors cursor-pointer"
            >
              <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
              <span className="hidden lg:inline">Scroll To Scrub Timeline</span>
              <span className="lg:hidden">Scroll To Explore</span>
            </button>

            <div className="hidden lg:flex items-center gap-1">
              {heroChapters.map((chap, idx) => (
                <button
                  key={chap.id}
                  type="button"
                  onClick={() => jumpToChapter(idx)}
                  aria-label={`Jump to chapter ${chap.id}`}
                  className={`font-mono text-[10px] px-2 py-0.5 rounded-full border transition-colors cursor-pointer ${
                    chapterIndex === idx
                      ? 'bg-white text-black border-white font-semibold'
                      : 'bg-black/40 text-zinc-400 border-white/15 hover:text-white'
                  }`}
                >
                  {chap.id}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <a
                href="https://github.com/bhavendra-kumar"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="p-2 rounded-full bg-black/50 border border-white/15 text-zinc-300 hover:text-white hover:border-white/35 transition-colors"
              >
                <FaGithub className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://www.linkedin.com/in/bhavendra-kumar-y-700bb2306/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="p-2 rounded-full bg-black/50 border border-white/15 text-zinc-300 hover:text-white hover:border-white/35 transition-colors"
              >
                <FaLinkedinIn className="w-3.5 h-3.5" />
              </a>
              <a
                href={resumePdf}
                download="Bhavendra_Kumar_Y_Resume.pdf"
                aria-label="Download Résumé PDF"
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-black/50 border border-white/15 font-mono text-[10px] text-zinc-300 hover:text-white hover:border-white/35 transition-colors"
              >
                <Download className="w-3 h-3" />
                CV
              </a>
            </div>
          </div>

          {/* Bottom-Right: Primary Pill CTAs */}
          <div className="flex flex-wrap items-center gap-3">
            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => scrollToSection('projects')}
              className="px-6 py-2.5 rounded-full bg-white text-black text-xs font-semibold tracking-wide hover:bg-zinc-200 transition-colors inline-flex items-center gap-1.5 shadow-[0_0_25px_rgba(255,255,255,0.2)] cursor-pointer"
            >
              View Projects
              <ArrowUpRight className="w-3.5 h-3.5" />
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => scrollToSection('contact')}
              className="px-6 py-2.5 rounded-full bg-black/55 backdrop-blur-md border border-white/25 text-white text-xs font-semibold tracking-wide hover:bg-white/15 transition-colors cursor-pointer"
            >
              Contact Me
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
