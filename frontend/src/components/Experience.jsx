import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Award,
  Briefcase,
  Sparkles,
  X,
} from 'lucide-react';
import SpotlightTiltCard from './SpotlightTiltCard';
import { gsap } from '../utils/animations';
import { experienceItems } from '../constants/data';

const Experience = () => {
  const sectionRef = useRef(null);
  const timelineWrapRef = useRef(null);
  const lineFillRef = useRef(null);
  const [selectedCert, setSelectedCert] = useState(null);

  useEffect(() => {
    if (!selectedCert) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedCert(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedCert]);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      // Scroll-linked timeline line drawing
      if (lineFillRef.current && timelineWrapRef.current) {
        gsap.fromTo(
          lineFillRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: timelineWrapRef.current,
              start: 'top 75%',
              end: 'bottom 68%',
              scrub: 0.55,
            },
          }
        );
      }

      gsap.fromTo(
        '.experience-reveal',
        { y: 34, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.62,
          stagger: 0.1,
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
        '.timeline-dot',
        { scale: 0, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.35,
          stagger: 0.1,
          ease: 'back.out(2)',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: timelineWrapRef.current,
            start: 'top 90%',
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
      id="experience"
      className="relative overflow-hidden py-14 sm:py-16 lg:py-20 px-5 sm:px-8 lg:px-12 bg-transparent border-t border-white/[0.06]"
    >
      <div
        aria-hidden="true"
        className="section-aura pointer-events-none absolute top-16 left-[-6%] w-[28rem] h-[28rem] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.055)_0%,transparent_70%)] blur-2xl"
      />
      <div className="relative z-[2] max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-10 sm:mb-14">
          <div className="experience-reveal">
            <p className="font-mono text-xs tracking-[0.25em] text-zinc-500 uppercase mb-3">
              // 04. EXPERIENCE
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-white tracking-tight">
              Experience &amp; Milestones
            </h2>
          </div>
          <p className="experience-reveal text-sm text-zinc-400 max-w-md leading-relaxed">
            Hands-on internship experience across full-stack application engineering and applied AI workflows.
          </p>
        </div>

        {/* Scroll-Linked Animated Timeline */}
        <div ref={timelineWrapRef} className="relative pl-6 sm:pl-10 space-y-8">
          {/* Base dim track + scrubbed bright fill track */}
          <div
            aria-hidden="true"
            className="absolute left-0 top-2 bottom-2 w-px bg-white/10"
          />
          <div
            ref={lineFillRef}
            aria-hidden="true"
            className="absolute left-0 top-2 bottom-2 w-[2px] -ml-[0.5px] bg-gradient-to-b from-white via-zinc-300 to-white/40 origin-top will-change-transform"
          />

          {experienceItems.map((item, idx) => {
            const Icon = idx === 0 ? Briefcase : Sparkles;
            return (
              <div key={item.title} className="experience-reveal relative">
                <span className="timeline-dot absolute -left-[29px] sm:-left-[45px] top-6 w-2.5 h-2.5 rounded-full bg-white ring-4 ring-[#050505] shadow-[0_0_12px_rgba(255,255,255,0.65)] animate-pulse" />

                <SpotlightTiltCard
                  enableTilt={false}
                  className="rounded-3xl bg-[#0c0c0e]/85 backdrop-blur-md border border-white/10 hover:border-white/25 p-5 sm:p-8 transition-colors"
                >
                  <div className="relative z-[2]">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                      <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-zinc-400 uppercase">
                        <Icon className="w-3.5 h-3.5 text-zinc-300" />
                        {item.category}
                      </span>
                      <motion.span
                        whileHover={{ scale: 1.04 }}
                        className="font-mono text-[11px] tracking-[0.14em] text-zinc-200 px-3 py-1 rounded-full bg-white/[0.05] border border-white/15"
                      >
                        {item.period}
                      </motion.span>
                    </div>

                    <h3 className="font-display text-xl sm:text-2xl font-bold text-white mb-1">
                      {item.title}
                    </h3>
                    <p className="text-sm text-zinc-400 font-medium mb-4">{item.org}</p>

                    <ul className="space-y-2.5">
                      {item.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-sm text-zinc-300 leading-relaxed"
                        >
                          <span className="mt-2 w-1 h-1 rounded-full bg-zinc-400 shrink-0" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    {(item.tags?.length > 0 || item.certificate) && (
                      <div className="mt-5 pt-4 border-t border-white/[0.06] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                        {item.tags?.length > 0 && (
                          <div className="space-y-2 min-w-0">
                            <p className="font-mono text-[10px] tracking-[0.18em] text-zinc-500 uppercase">
                              {item.tagsLabel || 'Technologies'}
                            </p>
                            <div className="flex flex-wrap gap-1.5">
                              {item.tags.map((tag) => (
                                <span
                                  key={tag}
                                  className="font-mono text-[10px] px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/10 text-zinc-300"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}

                        {item.certificate && (
                          <motion.button
                            type="button"
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.96 }}
                            onClick={() => setSelectedCert(item.certificate)}
                            className="self-start sm:self-end inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-black font-mono text-xs font-semibold hover:bg-zinc-200 transition-colors cursor-pointer shrink-0"
                          >
                            <Award className="w-3.5 h-3.5" />
                            View Certificate
                          </motion.button>
                        )}
                      </div>
                    )}
                  </div>
                </SpotlightTiltCard>
              </div>
            );
          })}
        </div>
      </div>

      {/* Certificate Lightbox Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={selectedCert.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full max-h-[90vh] overflow-y-auto rounded-3xl bg-[#0c0c0e] border border-white/15 p-4 sm:p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between gap-4 mb-4">
                <div>
                  <p className="font-mono text-[11px] text-zinc-400 uppercase">
                    {selectedCert.issuer} &bull; {selectedCert.date}
                  </p>
                  <h3 className="font-display text-xl font-bold text-white">
                    {selectedCert.title}
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  {selectedCert.pdf && (
                    <a
                      href={selectedCert.pdf}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hidden sm:inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 font-mono text-[11px] text-white transition-colors"
                    >
                      Open PDF
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                  <button
                    type="button"
                    aria-label="Close certificate preview"
                    onClick={() => setSelectedCert(null)}
                    className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>
              <img
                src={selectedCert.img}
                alt={selectedCert.title}
                className="w-full max-h-[72vh] object-contain rounded-2xl bg-black"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Experience;
