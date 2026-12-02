import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useLenis } from '@studio-freight/react-lenis';
import { ArrowDown, ArrowUpRight, Download } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { gsap, ScrollTrigger } from '../utils/animations';
import { profile } from '../constants/data';
import myPhoto from '../assets/Bhavi-pro.profile2.jpg';
import resumePdf from '../assets/Bhavendra_Kumar_Y.pdf';

const LazyScene = lazy(() => import('./Scene'));

const HeroSection = () => {
  const sectionRef = useRef(null);
  const portraitRef = useRef(null);
  const scrollProgressRef = useRef(0);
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
      if (!prefersReduced) {
        gsap.from('.hero-stagger', {
          y: 26,
          opacity: 0,
          duration: 0.85,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });

        ScrollTrigger.create({
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
          onUpdate: (self) => {
            scrollProgressRef.current = self.progress;
            if (portraitRef.current) {
              const scale = 1 + self.progress * 0.04;
              const yOffset = self.progress * 18;
              portraitRef.current.style.transform = `translate3d(0, ${yOffset}px, 0) scale(${scale})`;
            }
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (id) => {
    const target = document.getElementById(id);
    if (!target) return;
    if (lenis) {
      lenis.scrollTo(target, { offset: -72, duration: 1.1 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-screen w-full overflow-hidden bg-[#050505] pt-24 pb-10 flex flex-col justify-between"
    >
      {/* Centered Studio Radial Spotlight */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center z-0">
        <div className="studio-spotlight w-[460px] h-[460px] sm:w-[620px] sm:h-[620px] lg:w-[760px] lg:h-[760px] rounded-full" />
      </div>

      {/* Selective, non-blocking 3D stage on desktop */}
      {enable3D && (
        <Suspense fallback={null}>
          <LazyScene scrollProgressRef={scrollProgressRef} />
        </Suspense>
      )}

      {/* Main 3-Part Editorial Composition */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 lg:px-12 my-auto py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-6">
          {/* Left: Headline + Primary CTAs + GitHub/LinkedIn */}
          <div className="lg:col-span-5 order-2 lg:order-1 text-center lg:text-left space-y-6">
            <div className="hero-stagger">
              <p className="font-mono text-[11px] sm:text-xs tracking-[0.26em] text-zinc-400 uppercase mb-3">
                HI, I&apos;M {profile.fullName.toUpperCase()}
              </p>
              <h1 className="font-display font-extrabold text-3xl sm:text-5xl xl:text-[3.35rem] leading-[1.03] tracking-tight text-white">
                {profile.heroHeadline}
              </h1>
            </div>

            <div className="hero-stagger flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1">
              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => scrollToSection('projects')}
                className="px-6 py-3 rounded-full bg-white text-black text-xs font-semibold tracking-wide hover:bg-zinc-200 transition-colors inline-flex items-center gap-1.5 shadow-[0_0_25px_rgba(255,255,255,0.14)] cursor-pointer"
              >
                View Projects
                <ArrowUpRight className="w-3.5 h-3.5" />
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => scrollToSection('contact')}
                className="px-6 py-3 rounded-full bg-white/[0.06] border border-white/15 backdrop-blur-md text-white text-xs font-semibold tracking-wide hover:bg-white/15 transition-colors cursor-pointer"
              >
                Contact Me
              </motion.button>
            </div>

            {/* Verified Socials + Résumé */}
            <div className="hero-stagger flex flex-wrap items-center justify-center lg:justify-start gap-2.5 pt-1">
              <a
                href="https://github.com/bhavendra-kumar"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono text-zinc-300 hover:text-white hover:border-white/30 transition-colors"
              >
                <FaGithub className="w-3.5 h-3.5" />
                GitHub
              </a>

              <a
                href="https://www.linkedin.com/in/bhavendra-kumar-y-700bb2306/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono text-zinc-300 hover:text-white hover:border-white/30 transition-colors"
              >
                <FaLinkedinIn className="w-3.5 h-3.5" />
                LinkedIn
              </a>

              <a
                href={resumePdf}
                download="Bhavendra_Kumar_Y_Resume.pdf"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono text-zinc-300 hover:text-white hover:border-white/30 transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                Résumé
              </a>
            </div>
          </div>

          {/* Center: Dominant Studio-Lit Portrait */}
          <div className="lg:col-span-4 order-1 lg:order-2 flex justify-center">
            <div
              ref={portraitRef}
              className="hero-stagger relative w-[250px] h-[310px] sm:w-[320px] sm:h-[400px] lg:w-[350px] lg:h-[445px] transition-transform duration-150 ease-out"
            >
              <div className="absolute -inset-4 rounded-full bg-white/10 blur-3xl opacity-30 pointer-events-none" />
              <div className="relative w-full h-full rounded-[2rem] overflow-hidden border border-white/10 bg-[#0b0b0e] shadow-[0_25px_70px_rgba(0,0,0,0.85)]">
                <img
                  src={myPhoto}
                  alt="Bhavendra Kumar"
                  className="w-full h-full object-cover object-top contrast-[1.06] brightness-[0.98]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/90 via-transparent to-black/15" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between px-3.5 py-2 rounded-xl bg-black/60 backdrop-blur-md border border-white/10">
                  <span className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-zinc-200 uppercase">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    {profile.status}
                  </span>
                  <span className="font-mono text-[10px] text-zinc-400">{profile.location}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Supporting Problem-Solver Introduction */}
          <div className="lg:col-span-3 order-3 text-center lg:text-right flex flex-col items-center lg:items-end justify-center space-y-4">
            <div className="hero-stagger max-w-xs space-y-3">
              <p className="font-mono text-[11px] tracking-[0.22em] text-zinc-400 uppercase">
                // DEVELOPER &amp; PROBLEM SOLVER
              </p>
              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                {profile.heroSupport}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Cue */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between pt-4">
        <button
          type="button"
          onClick={() => scrollToSection('about')}
          className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.22em] text-zinc-400 hover:text-white uppercase transition-colors cursor-pointer"
        >
          <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
          Scroll To Explore
        </button>

        <span className="hidden sm:inline font-mono text-[11px] tracking-[0.2em] text-zinc-500">
          PORTFOLIO // 2026
        </span>
      </div>
    </section>
  );
};

export default HeroSection;
