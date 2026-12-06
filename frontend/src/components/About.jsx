import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Compass, Layers, Sparkles } from 'lucide-react';
import SpotlightTiltCard from './SpotlightTiltCard';
import { gsap } from '../utils/animations';
import {
  buildApproach,
  interests,
  profile,
} from '../constants/data';
import aboutPhoto from '../assets/bhavendra-about.jpg';
import resumePdf from '../assets/Bhavi-Resume_updated.pdf';

const About = () => {
  const sectionRef = useRef(null);
  const portraitImgRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.about-reveal',
        { y: 34, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.62,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 90%',
            once: true,
          },
        }
      );

      if (portraitImgRef.current) {
        gsap.fromTo(
          portraitImgRef.current,
          { yPercent: -4, scale: 1.08 },
          {
            yPercent: 4,
            scale: 1.08,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative overflow-hidden py-14 sm:py-16 lg:py-20 px-5 sm:px-8 lg:px-12 bg-transparent border-t border-white/[0.06]"
    >
      {/* Subtle studio aura behind About portrait */}
      <div
        aria-hidden="true"
        className="section-aura pointer-events-none absolute -top-12 left-[-8%] w-[28rem] h-[28rem] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.06)_0%,transparent_70%)] blur-2xl"
      />
      <div className="relative z-[2] max-w-7xl mx-auto space-y-12">
        {/* Top Row: Desk Portrait + Personal Introduction */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <SpotlightTiltCard
            tiltMax={3}
            className="about-reveal lg:col-span-5 rounded-3xl bg-[#0c0c0e]/85 backdrop-blur-md border border-white/10 hover:border-white/25 p-4 flex flex-col justify-between group overflow-hidden"
          >
            <div className="relative z-[2] rounded-2xl overflow-hidden aspect-[5/4] lg:aspect-auto lg:h-full min-h-[280px] bg-zinc-900">
              <img
                ref={portraitImgRef}
                src={aboutPhoto}
                alt={`${profile.legalName} working at desk`}
                loading="lazy"
                className="w-full h-full object-cover object-[48%_28%] transition-transform duration-700 will-change-transform"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0c0c0e] via-[#0c0c0e]/45 to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between px-3.5 py-2 rounded-xl bg-black/65 backdrop-blur-md border border-white/10">
                <span className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-zinc-200 uppercase">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  {profile.status}
                </span>
                <span className="font-mono text-[10px] text-zinc-400">2026</span>
              </div>
            </div>

            <div className="relative z-[2] pt-4 px-1 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-[11px] sm:text-xs text-zinc-400 font-mono">
              <span>{profile.legalName.toUpperCase()}</span>
              <span className="text-zinc-300">{profile.location}</span>
            </div>
          </SpotlightTiltCard>

          <div className="lg:col-span-7 flex flex-col justify-between gap-6 py-1">
            <div className="space-y-4">
              <p className="about-reveal font-mono text-xs tracking-[0.25em] text-zinc-500 uppercase">
                // 01. ABOUT ME
              </p>
              <h2 className="about-reveal font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-[1.08] tracking-tight">
                {profile.aboutHeading}
              </h2>

              <div className="about-reveal space-y-3 text-zinc-300 text-sm sm:text-base leading-relaxed max-w-2xl">
                {profile.aboutParagraphs.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>

              {/* Builder Philosophy Quote */}
              <SpotlightTiltCard
                enableTilt={false}
                className="about-reveal rounded-2xl bg-[#0c0c0e]/85 backdrop-blur-md border border-white/10 hover:border-white/25 p-5 max-w-2xl transition-colors"
              >
                <div className="relative z-[2] flex items-start gap-3.5">
                  <Sparkles className="w-4 h-4 text-zinc-300 mt-1 shrink-0" />
                  <div className="space-y-1.5">
                    <p className="text-sm text-white font-medium leading-relaxed">
                      {profile.aboutQuote}
                    </p>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      {profile.aboutFootnote}
                    </p>
                  </div>
                </div>
              </SpotlightTiltCard>

              <div className="about-reveal pt-1">
                <motion.a
                  whileHover={{ x: 3 }}
                  href={resumePdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-xs tracking-wider text-zinc-200 hover:text-white border-b border-white/25 pb-1 transition-colors"
                >
                  Inspect Full Résumé (PDF)
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </motion.a>
              </div>
            </div>
          </div>
        </div>

        {/* 02. What I'm Interested In + 09. How I Approach Building */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <SpotlightTiltCard
            enableTilt={false}
            className="about-reveal lg:col-span-5 rounded-3xl bg-[#0c0c0e]/85 backdrop-blur-md border border-white/10 hover:border-white/25 p-5 sm:p-7 transition-colors"
          >
            <div className="relative z-[2] space-y-4">
              <div className="flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-zinc-400 uppercase">
                <Compass className="w-4 h-4 text-zinc-300" />
                <span>// WHAT I&apos;M INTERESTED IN</span>
              </div>
              <ul className="space-y-2.5">
                {interests.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-sm text-zinc-200"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-white/70 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </SpotlightTiltCard>

          <SpotlightTiltCard
            enableTilt={false}
            className="about-reveal lg:col-span-7 rounded-3xl bg-[#0c0c0e]/85 backdrop-blur-md border border-white/10 hover:border-white/25 p-5 sm:p-7 transition-colors"
          >
            <div className="relative z-[2] space-y-4">
              <div className="flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-zinc-400 uppercase">
                <Layers className="w-4 h-4 text-zinc-300" />
                <span>// HOW I APPROACH BUILDING</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {buildApproach.map((step, idx) => (
                  <div
                    key={step}
                    className="flex items-start gap-3 rounded-2xl bg-white/[0.02] border border-white/[0.07] p-3.5"
                  >
                    <span className="font-mono text-[11px] text-zinc-400 font-semibold shrink-0">
                      0{idx + 1}
                    </span>
                    <span className="text-xs sm:text-sm text-zinc-200 leading-snug">
                      {step}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </SpotlightTiltCard>
        </div>
      </div>
    </section>
  );
};

export default About;
