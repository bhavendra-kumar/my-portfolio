import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useLenis } from '@studio-freight/react-lenis';
import { ArrowDown, ArrowUpRight, Download } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import Magnetic from './Magnetic';
import RotatingHeroTitle from './RotatingHeroTitle';
import { gsap } from '../utils/animations';
import { heroChapters, heroContent, heroTitles } from '../constants/data';
import cutoutPortrait from '../assets/bhavendra-cutout.png';
import resumePdf from '../assets/Bhavi-Resume_updated.pdf';

const LazyScene = lazy(() => import('./Scene'));
const CHAPTER_INTERVAL_MS = 6000;

const HeroSection = () => {
  const sectionRef = useRef(null);
  const backdropRef = useRef(null);
  const spotlightParallaxRef = useRef(null);
  const sceneWrapRef = useRef(null);
  const portraitMaskRef = useRef(null);
  const portraitAmbientRef = useRef(null);
  const portraitTiltRef = useRef(null);
  const chapterProgressRef = useRef(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const ambientTweenRef = useRef(null);
  const progressTweenRef = useRef(null);

  const [chapterIndex, setChapterIndex] = useState(0);
  const [enable3D, setEnable3D] = useState(() => {
    if (typeof window === 'undefined') return false;
    return (
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches &&
      window.matchMedia('(min-width: 768px)').matches
    );
  });
  const [isVisible, setIsVisible] = useState(() =>
    typeof document === 'undefined' ? true : !document.hidden
  );
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window === 'undefined'
      ? false
      : window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const lenis = useLenis();

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const wideQuery = window.matchMedia('(min-width: 768px)');

    const syncPreferences = () => {
      const reduced = motionQuery.matches;
      setReducedMotion(reduced);
      setEnable3D(!reduced && wideQuery.matches);
    };

    syncPreferences();

    const handleVisibility = () => {
      const visible = !document.hidden;
      setIsVisible(visible);
      if (ambientTweenRef.current) {
        if (visible) ambientTweenRef.current.resume();
        else ambientTweenRef.current.pause();
      }
      if (progressTweenRef.current) {
        if (visible) progressTweenRef.current.resume();
        else progressTweenRef.current.pause();
      }
    };

    motionQuery.addEventListener('change', syncPreferences);
    wideQuery.addEventListener('change', syncPreferences);
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      motionQuery.removeEventListener('change', syncPreferences);
      wideQuery.removeEventListener('change', syncPreferences);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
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

      // 1. Coordinated cinematic entrance timeline (independent of scroll)
      const entranceTl = gsap.timeline({
        delay: 0.14,
        defaults: { ease: 'power3.out' },
        onComplete: () => {
          if (portraitAmbientRef.current) {
            ambientTweenRef.current = gsap.to(portraitAmbientRef.current, {
              y: -10,
              scale: 1.012,
              duration: 2.3,
              repeat: -1,
              yoyo: true,
              ease: 'sine.inOut',
              paused: document.hidden,
            });
          }
        },
      });

      if (backdropRef.current) {
        entranceTl.fromTo(
          backdropRef.current,
          { opacity: 0, scale: 0.96 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.65,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
          },
          0
        );
      }

      if (sceneWrapRef.current) {
        entranceTl.fromTo(
          sceneWrapRef.current,
          { opacity: 0, scale: 0.9 },
          { opacity: 0.66, scale: 1, duration: 0.72, clearProps: 'transform' },
          0.05
        );
      }

      if (portraitMaskRef.current) {
        entranceTl.fromTo(
          portraitMaskRef.current,
          { clipPath: 'inset(16% 0% 0% 0%)', opacity: 0, scale: 1.04 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 1,
            scale: 1,
            duration: 0.68,
            clearProps: 'clipPath,opacity,transform',
          },
          0.1
        );
      }

      entranceTl.fromTo(
        '.hero-eyebrow',
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.42, clearProps: 'transform,opacity' },
        0.14
      );

      entranceTl.fromTo(
        '.hero-left-stagger',
        { y: 14, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.44,
          stagger: 0.06,
          clearProps: 'transform,opacity',
        },
        0.28
      );

      entranceTl.fromTo(
        '.hero-right-stagger',
        { x: 20, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.48,
          stagger: 0.07,
          clearProps: 'transform,opacity',
        },
        0.24
      );

      entranceTl.fromTo(
        '.hero-bottom-stagger',
        { y: 14, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.42,
          stagger: 0.045,
          clearProps: 'transform,opacity',
        },
        0.34
      );

      // 2. Smooth damped pointer parallax on desktop (disabled on touch devices)
      if (finePointer) {
        const quickSpotlightX = spotlightParallaxRef.current
          ? gsap.quickTo(spotlightParallaxRef.current, 'x', {
              duration: 0.45,
              ease: 'power3.out',
            })
          : null;
        const quickSpotlightY = spotlightParallaxRef.current
          ? gsap.quickTo(spotlightParallaxRef.current, 'y', {
              duration: 0.45,
              ease: 'power3.out',
            })
          : null;

        const quickPortraitX = portraitTiltRef.current
          ? gsap.quickTo(portraitTiltRef.current, 'x', {
              duration: 0.4,
              ease: 'power3.out',
            })
          : null;
        const quickPortraitY = portraitTiltRef.current
          ? gsap.quickTo(portraitTiltRef.current, 'y', {
              duration: 0.4,
              ease: 'power3.out',
            })
          : null;
        const quickRotY = portraitTiltRef.current
          ? gsap.quickTo(portraitTiltRef.current, 'rotationY', {
              duration: 0.4,
              ease: 'power3.out',
            })
          : null;
        const quickRotX = portraitTiltRef.current
          ? gsap.quickTo(portraitTiltRef.current, 'rotationX', {
              duration: 0.4,
              ease: 'power3.out',
            })
          : null;

        const handleMouseMove = (e) => {
          const rect = section.getBoundingClientRect();
          const nx = (e.clientX - rect.left) / rect.width - 0.5;
          const ny = (e.clientY - rect.top) / rect.height - 0.5;

          pointerRef.current.x = nx * 2;
          pointerRef.current.y = -ny * 2;

          quickSpotlightX?.(nx * 28);
          quickSpotlightY?.(ny * 16);

          quickPortraitX?.(nx * 14);
          quickPortraitY?.(ny * 7);
          quickRotY?.(nx * 5);
          quickRotX?.(-ny * 3.5);
        };

        const handleMouseLeave = () => {
          pointerRef.current.x = 0;
          pointerRef.current.y = 0;

          quickSpotlightX?.(0);
          quickSpotlightY?.(0);
          quickPortraitX?.(0);
          quickPortraitY?.(0);
          quickRotY?.(0);
          quickRotX?.(0);
        };

        section.addEventListener('mousemove', handleMouseMove, { passive: true });
        section.addEventListener('mouseleave', handleMouseLeave);
        cleanMouse = () => {
          section.removeEventListener('mousemove', handleMouseMove);
          section.removeEventListener('mouseleave', handleMouseLeave);
        };
      }
    }, sectionRef);

    return () => {
      if (cleanMouse) cleanMouse();
      ambientTweenRef.current?.kill();
      ambientTweenRef.current = null;
      ctx.revert();
    };
  }, []);

  // Automatic 6-second chapter cycling (pauses on hidden tab / reduced motion; resets on manual selection)
  useEffect(() => {
    if (reducedMotion || !isVisible) {
      progressTweenRef.current?.kill();
      return undefined;
    }

    if (chapterProgressRef.current) {
      progressTweenRef.current?.kill();
      progressTweenRef.current = gsap.fromTo(
        chapterProgressRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: CHAPTER_INTERVAL_MS / 1000,
          ease: 'none',
        }
      );
    }

    const timer = setTimeout(() => {
      setChapterIndex((prev) => (prev + 1) % heroChapters.length);
    }, CHAPTER_INTERVAL_MS);

    return () => {
      clearTimeout(timer);
      progressTweenRef.current?.kill();
    };
  }, [chapterIndex, isVisible, reducedMotion]);

  const scrollToSection = (id) => {
    const target = document.getElementById(id);
    if (!target) return;
    if (lenis) {
      lenis.scrollTo(target, { offset: -72, duration: 0.7 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const activeChapter = heroChapters[chapterIndex];

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative z-[5] min-h-screen lg:h-screen w-full overflow-hidden bg-[#050505]"
    >
      {/* Animated Studio Radial Backdrop + Soft Light Pulse */}
      <div
        ref={backdropRef}
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <div
          ref={spotlightParallaxRef}
          className="hero-studio-backdrop absolute -inset-6 will-change-transform"
        />
        <div className="hero-light-pulse absolute inset-0" />
      </div>

      {/* Automatic 3D Orbital & Diamond Geometry Stage */}
      {enable3D && (
        <div
          ref={sceneWrapRef}
          className="pointer-events-none absolute inset-0 z-[2] opacity-65 will-change-transform"
        >
          <Suspense fallback={null}>
            <LazyScene pointerRef={pointerRef} isVisible={isVisible} />
          </Suspense>
        </div>
      )}

      {/* Centered Large Cutout Portrait */}
      <div className="pointer-events-none absolute inset-0 z-[5] flex items-start justify-center pt-16 sm:pt-20 lg:items-end lg:pt-14">
        <div
          ref={portraitMaskRef}
          className="relative flex items-end justify-center h-[54vh] sm:h-[64vh] lg:h-[88vh] max-h-[880px]"
        >
          <div
            ref={portraitAmbientRef}
            className="h-full flex items-end justify-center will-change-transform"
          >
            <div
              ref={portraitTiltRef}
              style={{ transformPerspective: 1200 }}
              className="h-full flex items-end justify-center will-change-transform"
            >
              <img
                src={cutoutPortrait}
                alt="Bhavendra Kumar"
                className="portrait-bottom-fade h-full w-auto max-w-none object-contain object-bottom drop-shadow-[0_24px_48px_rgba(0,0,0,0.45)] contrast-[1.03] brightness-[0.98]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Dark Scrim for Clean Readability */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[66%] sm:h-[60%] lg:h-40 bg-gradient-to-t from-[#050505] via-[#050505]/90 lg:via-[#050505]/70 to-transparent z-[8]" />

      {/* Foreground Editorial Overlay Grid */}
      <div className="relative z-10 h-full min-h-screen lg:min-h-0 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 pt-[39vh] sm:pt-[44vh] lg:pt-24 pb-6 lg:pb-7 flex flex-col justify-end lg:justify-between">
        <div className="hidden lg:block h-4" />

        {/* Middle Row: Stable Main Identity Left | Open Portrait Center | Editorial + Chapter Panel Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-end lg:items-center gap-5 lg:gap-4 lg:my-auto">
          {/* Left Stable Main Heading & Overview */}
          <div className="lg:col-span-4 text-left">
            <div className="overflow-hidden mb-2.5">
              <p className="hero-eyebrow font-mono text-xs sm:text-sm tracking-[0.22em] text-zinc-200 uppercase drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
                {heroContent.eyebrowPrefix}
                <span className="border-b border-white/60 pb-0.5 text-white">
                  {heroContent.eyebrowName}
                </span>
              </p>
            </div>

            <RotatingHeroTitle
              titles={heroTitles}
              intervalMs={3000}
              initialDelaySec={0.2}
              isVisible={isVisible}
              reducedMotion={reducedMotion}
            />

            <p className="hero-left-stagger font-mono text-[10px] sm:text-[11px] tracking-[0.18em] text-zinc-300 uppercase mt-3 drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
              {heroContent.subtitle}
            </p>

            <p className="hero-left-stagger text-xs sm:text-sm text-zinc-300/95 leading-relaxed max-w-sm mt-2 drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]">
              {heroContent.mainDescription}
            </p>
          </div>

          <div className="hidden lg:block lg:col-span-4" />

          {/* Right Identity Blurb + Live Status + Transitioning Chapter Showcase */}
          <div className="lg:col-span-4 lg:text-right flex flex-col lg:items-end justify-center gap-3.5">
            <div className="hero-right-stagger max-w-sm drop-shadow-[0_2px_14px_rgba(0,0,0,0.9)]">
              <p className="font-mono text-[10px] sm:text-[11px] tracking-[0.18em] text-zinc-200 uppercase mb-1.5">
                {heroContent.rightLabel}
              </p>
              <p className="text-xs sm:text-sm text-zinc-300/95 leading-relaxed">
                {heroContent.rightDescription}
              </p>
            </div>

            {/* Status & Location Indicator */}
            <div className="hero-right-stagger inline-flex flex-wrap items-center gap-2.5 self-start lg:self-end px-3 py-1 rounded-full bg-black/55 backdrop-blur-md border border-white/15 font-mono text-[10px] sm:text-[11px]">
              <span className="inline-flex items-center gap-1.5 text-emerald-300 font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                {heroContent.status}
              </span>
              <span className="text-white/25" aria-hidden="true">
                |
              </span>
              <span className="text-zinc-300">{heroContent.location}</span>
            </div>

            {/* Automatic Transitioning Chapter Card (Fixed height prevents layout shifts) */}
            <div className="hero-right-stagger w-full lg:max-w-sm min-h-[108px] sm:min-h-[116px] rounded-2xl bg-black/45 backdrop-blur-md border border-white/12 px-4 py-3.5 text-left lg:text-right flex flex-col justify-center overflow-hidden">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={`hero-chapter-${activeChapter.id}`}
                  initial={reducedMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={reducedMotion ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className="font-mono text-[10px] tracking-[0.2em] text-zinc-400 uppercase">
                    Chapter {activeChapter.id} &mdash; {activeChapter.label}
                  </p>
                  <div className="overflow-hidden mt-1">
                    <motion.h2
                      initial={reducedMotion ? false : { y: '100%', opacity: 0 }}
                      animate={{ y: '0%', opacity: 1 }}
                      exit={reducedMotion ? undefined : { y: '-100%', opacity: 0 }}
                      transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                      className="font-display text-base sm:text-lg font-bold text-white tracking-tight"
                    >
                      {activeChapter.heading}
                    </motion.h2>
                  </div>
                  <motion.p
                    initial={reducedMotion ? false : { y: 8, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={reducedMotion ? undefined : { y: -6, opacity: 0 }}
                    transition={{ duration: 0.32, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
                    className="text-xs text-zinc-300/95 leading-relaxed mt-1"
                  >
                    {activeChapter.description}
                  </motion.p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Scroll Progress, Chapter Controls, Socials & Primary CTAs */}
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 pt-5">
          <div className="flex flex-wrap items-center gap-3.5 sm:gap-4">
            <div className="hero-bottom-stagger flex flex-col gap-1.5">
              <button
                type="button"
                onClick={() => scrollToSection('about')}
                className="inline-flex items-center gap-1.5 font-mono text-[10px] sm:text-[11px] tracking-[0.2em] text-zinc-300 hover:text-white uppercase transition-colors cursor-pointer"
              >
                <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
                <span>Scroll To Explore</span>
              </button>

              <div className="w-36 h-[2px] bg-white/15 rounded-full overflow-hidden">
                <div
                  ref={chapterProgressRef}
                  className={`h-full w-full bg-white origin-left will-change-transform ${
                    reducedMotion ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </div>
            </div>

            <div className="hero-bottom-stagger flex items-center gap-2">
              <Magnetic strength={0.2}>
                <motion.a
                  whileHover={{ y: -3, scale: 1.08 }}
                  whileTap={{ scale: 0.94 }}
                  href="https://github.com/bhavendra-kumar"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="p-2 rounded-full bg-black/50 border border-white/15 text-zinc-300 hover:text-white hover:border-white/45 hover:shadow-[0_0_16px_rgba(255,255,255,0.16)] transition-all"
                >
                  <FaGithub className="w-3.5 h-3.5" />
                </motion.a>
              </Magnetic>

              <Magnetic strength={0.2}>
                <motion.a
                  whileHover={{ y: -3, scale: 1.08 }}
                  whileTap={{ scale: 0.94 }}
                  href="https://www.linkedin.com/in/bhavendra-kumar-y-700bb2306/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="p-2 rounded-full bg-black/50 border border-white/15 text-zinc-300 hover:text-white hover:border-white/45 hover:shadow-[0_0_16px_rgba(255,255,255,0.16)] transition-all"
                >
                  <FaLinkedinIn className="w-3.5 h-3.5" />
                </motion.a>
              </Magnetic>

              <Magnetic strength={0.18}>
                <motion.a
                  whileHover={{ y: -2, scale: 1.04 }}
                  whileTap={{ scale: 0.95 }}
                  href={resumePdf}
                  download="Bhavendra_Kumar_Yarramalla_Resume.pdf"
                  aria-label="Download CV"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/50 border border-white/15 font-mono text-[10px] text-zinc-300 hover:text-white hover:border-white/45 hover:shadow-[0_0_16px_rgba(255,255,255,0.14)] transition-all"
                >
                  <Download className="w-3 h-3" />
                  Download CV
                </motion.a>
              </Magnetic>
            </div>
          </div>

          <div className="hero-bottom-stagger w-full sm:w-auto flex flex-wrap items-center gap-3">
            <Magnetic strength={0.22} className="flex-1 sm:flex-initial">
              <motion.button
                type="button"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => scrollToSection('projects')}
                className="group w-full sm:w-auto px-5 sm:px-6 py-2.5 rounded-full bg-white text-black text-xs font-semibold tracking-wide hover:bg-zinc-200 transition-colors inline-flex items-center justify-center gap-1.5 shadow-[0_0_25px_rgba(255,255,255,0.2)] cursor-pointer"
              >
                View Projects
                <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </motion.button>
            </Magnetic>

            <Magnetic strength={0.22} className="flex-1 sm:flex-initial">
              <motion.button
                type="button"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => scrollToSection('contact')}
                className="w-full sm:w-auto px-5 sm:px-6 py-2.5 rounded-full bg-black/55 backdrop-blur-md border border-white/25 text-white text-xs font-semibold tracking-wide hover:bg-white/15 hover:border-white/45 hover:shadow-[0_0_18px_rgba(255,255,255,0.12)] transition-all cursor-pointer"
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
