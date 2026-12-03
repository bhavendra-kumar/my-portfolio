import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useLenis } from '@studio-freight/react-lenis';
import { ArrowDown, ArrowUpRight, Download } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import Magnetic from './Magnetic';
import { gsap, ScrollTrigger } from '../utils/animations';
import { heroChapters } from '../constants/data';
import cutoutPortrait from '../assets/bhavendra-cutout.png';
import resumePdf from '../assets/Bhavendra_Kumar_Y.pdf';

const LazyScene = lazy(() => import('./Scene'));

const HeroSection = () => {
  const sectionRef = useRef(null);
  const portraitRef = useRef(null);
  const mouseParallaxRef = useRef(null);
  const progressBarRef = useRef(null);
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
    const finePointer = window.matchMedia('(pointer: fine)').matches;

    let cleanMouse = null;

    const ctx = gsap.context(() => {
      if (prefersReduced) return;

      // Masked staggered word/line entrance
      gsap.from('.hero-word', {
        yPercent: 115,
        opacity: 0,
        duration: 0.9,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.hero-entrance', {
        y: 20,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        delay: 0.15,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      // Clip-path portrait reveal
      if (portraitRef.current) {
        gsap.fromTo(
          portraitRef.current,
          { clipPath: 'inset(14% 0% 0% 0%)', opacity: 0, scale: 1.05 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 1,
            scale: 1,
            duration: 1.05,
            ease: 'power3.out',
            clearProps: 'clipPath,opacity,transform',
          }
        );
      }

      // Subtle mouse-responsive portrait parallax (fine pointer only)
      if (finePointer && mouseParallaxRef.current) {
        const quickX = gsap.quickTo(mouseParallaxRef.current, 'x', {
          duration: 0.65,
          ease: 'power3.out',
        });
        const quickY = gsap.quickTo(mouseParallaxRef.current, 'y', {
          duration: 0.65,
          ease: 'power3.out',
        });

        const handleMouseMove = (e) => {
          const rect = section.getBoundingClientRect();
          const nx = (e.clientX - rect.left) / rect.width - 0.5;
          const ny = (e.clientY - rect.top) / rect.height - 0.5;
          quickX(nx * 18);
          quickY(ny * 10);
        };

        const handleMouseLeave = () => {
          quickX(0);
          quickY(0);
        };

        section.addEventListener('mousemove', handleMouseMove, { passive: true });
        section.addEventListener('mouseleave', handleMouseLeave);
        cleanMouse = () => {
          section.removeEventListener('mousemove', handleMouseMove);
          section.removeEventListener('mouseleave', handleMouseLeave);
        };
      }

      // Scroll-linked hero scrub & portrait depth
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

            if (progressBarRef.current) {
              progressBarRef.current.style.transform = `scaleX(${Math.max(0.08, p)})`;
            }

            if (portraitRef.current) {
              const rotY = (p - 0.5) * 9;
              const scale = 1 + Math.sin(p * Math.PI) * 0.04;
              portraitRef.current.style.transform = `perspective(1200px) rotateY(${rotY}deg) scale(${scale})`;
            }
          },
        });
        triggerRef.current = st;
      }
    }, sectionRef);

    return () => {
      if (cleanMouse) cleanMouse();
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
      {/* Animated Full-bleed Studio Radial Backdrop */}
      <div className="hero-studio-backdrop pointer-events-none absolute inset-0 z-0" />

      {/* Restrained Selective 3D Scene behind Portrait */}
      {enable3D && (
        <div className="pointer-events-none absolute inset-0 z-[2] opacity-55">
          <Suspense fallback={null}>
            <LazyScene scrollProgressRef={scrollProgressRef} />
          </Suspense>
        </div>
      )}

      {/* Centered Large Cutout Portrait with Clip-Path Reveal & Mouse Parallax */}
      <div className="pointer-events-none absolute inset-0 z-[5] flex items-end justify-center pt-12 sm:pt-14">
        <div
          ref={portraitRef}
          className="relative flex items-end justify-center h-[68vh] sm:h-[82vh] lg:h-[88vh] max-h-[880px] will-change-transform"
        >
          <div ref={mouseParallaxRef} className="h-full flex items-end justify-center">
            <img
              src={cutoutPortrait}
              alt="Bhavendra Kumar"
              className="portrait-bottom-fade h-full w-auto max-w-none object-contain object-bottom drop-shadow-[0_24px_48px_rgba(0,0,0,0.45)] contrast-[1.03] brightness-[0.98]"
            />
          </div>
        </div>
      </div>

      {/* Bottom Dark Scrim */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[52%] lg:h-36 bg-gradient-to-t from-[#050505] via-[#050505]/85 lg:via-[#050505]/65 to-transparent z-[8]" />

      {/* Foreground Editorial Overlay Grid */}
      <div className="relative z-10 h-full min-h-screen lg:min-h-0 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 pt-24 pb-7 flex flex-col justify-end lg:justify-between">
        <div className="hidden lg:block h-4" />

        {/* Middle Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-end lg:items-center gap-5 lg:gap-4 lg:my-auto">
          {/* Left Headline with Masked Word Reveal */}
          <div className="lg:col-span-4 text-left">
            <AnimatePresence mode="wait">
              <motion.div
                key={`hero-left-${active.id}`}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="overflow-hidden mb-2.5">
                  <p className="hero-word font-mono text-[11px] sm:text-xs tracking-[0.22em] text-zinc-200 uppercase drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
                    {active.eyebrowPrefix}
                    <span className="border-b border-white/60 pb-0.5 text-white">
                      {active.eyebrowName}
                    </span>
                  </p>
                </div>

                <h1 className="font-hero font-bold text-4xl sm:text-5xl lg:text-[2.3rem] xl:text-[3.25rem] leading-[0.94] tracking-tight text-white uppercase drop-shadow-[0_6px_24px_rgba(0,0,0,0.8)]">
                  <span className="block overflow-hidden">
                    <span className="hero-word block">{active.titleTop}</span>
                  </span>
                  <span className="block overflow-hidden">
                    <span className="hero-word block text-zinc-200">
                      {active.titleBottom}
                    </span>
                  </span>
                </h1>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Wide Center Channel reserved for Portrait */}
          <div className="hidden lg:block lg:col-span-5" />

          {/* Right Technical Eyebrow + Summary */}
          <div className="lg:col-span-3 lg:text-right flex flex-col lg:items-end justify-center hero-entrance">
            <AnimatePresence mode="wait">
              <motion.div
                key={`hero-right-${active.id}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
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

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 pt-6 hero-entrance">
          {/* Bottom-Left: Scrub Progress, Chapter Controls & Animated Socials */}
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex flex-col gap-1.5">
              <button
                type="button"
                onClick={() => scrollToSection('about')}
                className="inline-flex items-center gap-1.5 font-mono text-[10px] sm:text-[11px] tracking-[0.2em] text-zinc-300 hover:text-white uppercase transition-colors cursor-pointer"
              >
                <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
                <span className="hidden lg:inline">Scroll To Scrub Timeline</span>
                <span className="lg:hidden">Scroll To Explore</span>
              </button>
              <div className="hidden lg:block w-36 h-[2px] bg-white/15 rounded-full overflow-hidden">
                <div
                  ref={progressBarRef}
                  className="h-full w-full bg-white origin-left scale-x-[0.08] transition-transform duration-75"
                />
              </div>
            </div>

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
              <motion.a
                whileHover={{ y: -3, scale: 1.08 }}
                whileTap={{ scale: 0.94 }}
                href="https://github.com/bhavendra-kumar"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="p-2 rounded-full bg-black/50 border border-white/15 text-zinc-300 hover:text-white hover:border-white/40 transition-colors"
              >
                <FaGithub className="w-3.5 h-3.5" />
              </motion.a>
              <motion.a
                whileHover={{ y: -3, scale: 1.08 }}
                whileTap={{ scale: 0.94 }}
                href="https://www.linkedin.com/in/bhavendra-kumar-y-700bb2306/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="p-2 rounded-full bg-black/50 border border-white/15 text-zinc-300 hover:text-white hover:border-white/40 transition-colors"
              >
                <FaLinkedinIn className="w-3.5 h-3.5" />
              </motion.a>
              <motion.a
                whileHover={{ y: -2, scale: 1.04 }}
                whileTap={{ scale: 0.95 }}
                href={resumePdf}
                download="Bhavendra_Kumar_Y_Resume.pdf"
                aria-label="Download Résumé PDF"
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-black/50 border border-white/15 font-mono text-[10px] text-zinc-300 hover:text-white hover:border-white/40 transition-colors"
              >
                <Download className="w-3 h-3" />
                CV
              </motion.a>
            </div>
          </div>

          {/* Bottom-Right: Magnetic Primary Pill CTAs */}
          <div className="flex flex-wrap items-center gap-3">
            <Magnetic>
              <motion.button
                type="button"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => scrollToSection('projects')}
                className="px-6 py-2.5 rounded-full bg-white text-black text-xs font-semibold tracking-wide hover:bg-zinc-200 transition-colors inline-flex items-center gap-1.5 shadow-[0_0_25px_rgba(255,255,255,0.2)] cursor-pointer"
              >
                View Projects
                <ArrowUpRight className="w-3.5 h-3.5" />
              </motion.button>
            </Magnetic>

            <Magnetic>
              <motion.button
                type="button"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => scrollToSection('contact')}
                className="px-6 py-2.5 rounded-full bg-black/55 backdrop-blur-md border border-white/25 text-white text-xs font-semibold tracking-wide hover:bg-white/15 transition-colors cursor-pointer"
              >
                Contact Me
              </motion.button>
            </Magnetic>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
