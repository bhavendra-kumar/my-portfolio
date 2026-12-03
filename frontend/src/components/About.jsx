import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import SpotlightTiltCard from './SpotlightTiltCard';
import { gsap } from '../utils/animations';
import { profile, profilePillars } from '../constants/data';
import myPhoto from '../assets/Bhavi-pro.profile2.jpg';
import resumePdf from '../assets/Bhavendra_Kumar_Y.pdf';

const About = () => {
  const sectionRef = useRef(null);
  const portraitImgRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.about-reveal', {
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });

      // Subtle scrubbed image parallax within overflow-hidden portrait frame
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
      className="relative py-24 sm:py-32 px-5 sm:px-8 lg:px-12 bg-[#050505] border-t border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Personal Profile Card with Spotlight + Image Parallax */}
          <SpotlightTiltCard
            tiltMax={3}
            className="about-reveal lg:col-span-4 rounded-3xl bg-[#0c0c0e] border border-white/10 hover:border-white/25 p-4 flex flex-col justify-between group overflow-hidden"
          >
            <div className="relative z-[2] rounded-2xl overflow-hidden aspect-[4/4.5] bg-zinc-900">
              <img
                ref={portraitImgRef}
                src={myPhoto}
                alt={`${profile.fullName} portrait`}
                loading="lazy"
                className="w-full h-full object-cover object-top transition-transform duration-700 will-change-transform"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0c0c0e] via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between px-3.5 py-2 rounded-xl bg-black/65 backdrop-blur-md border border-white/10">
                <span className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-zinc-200 uppercase">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  {profile.status}
                </span>
                <span className="font-mono text-[10px] text-zinc-400">2026</span>
              </div>
            </div>

            <div className="relative z-[2] pt-4 px-1 flex items-center justify-between text-xs text-zinc-400 font-mono">
              <span>{profile.legalName.toUpperCase()}</span>
              <span className="text-zinc-300">{profile.location}</span>
            </div>
          </SpotlightTiltCard>

          {/* Introduction, Approach, Education & Animated Info Cards */}
          <div className="lg:col-span-8 flex flex-col justify-between gap-8 py-1">
            <div className="space-y-5">
              <p className="about-reveal font-mono text-xs tracking-[0.25em] text-zinc-500 uppercase">
                // 01. ABOUT ME
              </p>
              <h2 className="about-reveal font-display text-3xl sm:text-5xl font-bold text-white leading-[1.08] tracking-tight">
                Curious Mind. <span className="text-zinc-400">Builder&apos;s Discipline.</span>
              </h2>
              <p className="about-reveal text-zinc-300 text-base sm:text-lg leading-relaxed max-w-2xl">
                {profile.aboutIntro}
              </p>

              {/* Problem-Solving Approach Callout with Hover Light */}
              <SpotlightTiltCard
                enableTilt={false}
                className="about-reveal rounded-2xl bg-[#0c0c0e] border border-white/10 hover:border-white/25 p-5 max-w-2xl transition-colors"
              >
                <div className="relative z-[2] flex items-start gap-3.5">
                  <Sparkles className="w-4 h-4 text-zinc-300 mt-1 shrink-0" />
                  <div>
                    <p className="font-mono text-[11px] tracking-[0.18em] text-zinc-400 uppercase mb-1">
                      Problem-Solving Approach
                    </p>
                    <p className="text-sm text-zinc-300 leading-relaxed">
                      {profile.problemSolvingApproach}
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

            {/* 3 Animated Highlight Cards with Hover Spotlight & Tilt */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {profilePillars.map((pillar) => (
                <SpotlightTiltCard
                  key={pillar.title}
                  tiltMax={4}
                  className="about-reveal rounded-2xl bg-[#0c0c0e] border border-white/10 hover:border-white/30 p-5 transition-colors"
                >
                  <div className="relative z-[2]">
                    <h3 className="font-display text-lg sm:text-xl font-bold text-white mb-1.5">
                      {pillar.title}
                    </h3>
                    <p className="font-mono text-[10px] tracking-[0.16em] text-zinc-400 uppercase">
                      {pillar.subtitle}
                    </p>
                  </div>
                </SpotlightTiltCard>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
