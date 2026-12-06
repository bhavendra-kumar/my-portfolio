import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, GraduationCap, MapPin, X, ZoomIn } from 'lucide-react';
import SpotlightTiltCard from './SpotlightTiltCard';
import { gsap } from '../utils/animations';
import { certificates, educationItems } from '../constants/data';

const Education = () => {
  const sectionRef = useRef(null);
  const [selectedCert, setSelectedCert] = useState(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.education-reveal',
        { y: 34, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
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
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!selectedCert) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedCert(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedCert]);

  return (
    <section
      ref={sectionRef}
      id="education"
      className="relative overflow-hidden py-14 sm:py-16 lg:py-20 px-5 sm:px-8 lg:px-12 bg-transparent border-t border-white/[0.06]"
    >
      <div
        aria-hidden="true"
        className="section-aura pointer-events-none absolute top-12 right-[-6%] w-[28rem] h-[28rem] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.055)_0%,transparent_70%)] blur-2xl"
      />
      <div className="relative z-[2] max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-10 sm:mb-14">
          <div className="education-reveal">
            <p className="font-mono text-xs tracking-[0.25em] text-zinc-500 uppercase mb-3">
              // 05. EDUCATION
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-white tracking-tight">
              Education &amp; Certifications
            </h2>
          </div>
          <p className="education-reveal text-sm text-zinc-400 max-w-md leading-relaxed">
            Academic foundations in software product engineering alongside verified industry certifications.
          </p>
        </div>

        {/* Dedicated Education Block */}
        <div className="space-y-6 mb-16">
          {educationItems.map((edu) => (
            <SpotlightTiltCard
              key={edu.degree}
              tiltMax={2.5}
              className="education-reveal rounded-3xl bg-[#0c0c0e]/85 backdrop-blur-md border border-white/10 hover:border-white/25 p-5 sm:p-8 lg:p-10 transition-colors"
            >
              <div className="relative z-[2]">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-zinc-400 uppercase">
                    <GraduationCap className="w-4 h-4 text-zinc-300" />
                    {edu.category}
                  </span>

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-400 px-3 py-1 rounded-full bg-white/[0.03] border border-white/10">
                      <MapPin className="w-3 h-3" />
                      {edu.location}
                    </span>
                    <motion.span
                      whileHover={{ scale: 1.04 }}
                      className="font-mono text-[11px] tracking-[0.14em] text-zinc-200 px-3 py-1 rounded-full bg-white/[0.06] border border-white/15"
                    >
                      {edu.period}
                    </motion.span>
                  </div>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mb-2">
                  {edu.degree}
                </h3>
                <p className="text-base text-zinc-300 font-medium mb-5">
                  {edu.institution}
                </p>

                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-4 border-t border-white/[0.08]">
                  {edu.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm text-zinc-400 leading-relaxed"
                    >
                      <span className="mt-2 w-1 h-1 rounded-full bg-zinc-400 shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </SpotlightTiltCard>
          ))}
        </div>

        {/* Verified Certificates Sub-section */}
        <div>
          <div className="education-reveal flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
            <div>
              <p className="font-mono text-xs tracking-[0.22em] text-zinc-500 uppercase mb-2">
                // VERIFIED CREDENTIALS
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                Certifications
              </h3>
            </div>
            <p className="font-mono text-xs text-zinc-400">
              Select any certificate to inspect full credential.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {certificates.map((cert) => (
              <SpotlightTiltCard
                key={cert.title}
                tiltMax={4}
                className="education-reveal rounded-3xl bg-[#0c0c0e]/85 backdrop-blur-md border border-white/10 hover:border-white/30 transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setSelectedCert(cert)}
                  className="relative z-[2] w-full h-full text-left group p-5 flex flex-col justify-between cursor-pointer"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="font-mono text-[10px] tracking-[0.18em] text-zinc-400">
                        {cert.code}
                      </span>
                      <span className="font-mono text-[10px] text-zinc-400">
                        {cert.date}
                      </span>
                    </div>

                    <div className="relative rounded-2xl overflow-hidden aspect-[16/11] bg-zinc-900 mb-5">
                      <img
                        src={cert.img}
                        alt={cert.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white text-black font-mono text-[10px] font-semibold shadow-lg">
                          <ZoomIn className="w-3.5 h-3.5" />
                          VIEW CERTIFICATE
                        </span>
                      </div>
                    </div>

                    <p className="font-mono text-[10px] tracking-[0.16em] text-zinc-400 uppercase mb-1.5">
                      {cert.issuer}
                    </p>
                    <h4 className="font-display text-lg font-bold text-white mb-2">
                      {cert.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed mb-4">
                      {cert.desc}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between gap-2 font-mono text-[10px] text-zinc-500">
                    <span className="truncate">{cert.credentialId}</span>
                    <Award className="w-3.5 h-3.5 text-zinc-400 group-hover:text-white transition-colors shrink-0" />
                  </div>
                </button>
              </SpotlightTiltCard>
            ))}
          </div>
        </div>
      </div>

      {/* Animated Certificate Lightbox Modal */}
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
                <button
                  type="button"
                  aria-label="Close certificate preview"
                  onClick={() => setSelectedCert(null)}
                  className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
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

export default Education;
