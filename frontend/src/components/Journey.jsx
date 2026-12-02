import React, { useEffect, useRef, useState } from 'react';
import { Award, X, ZoomIn } from 'lucide-react';
import { gsap } from '../utils/animations';
import { certificates, journeyTimeline } from '../constants/data';

const Journey = () => {
  const sectionRef = useRef(null);
  const [selectedCert, setSelectedCert] = useState(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.journey-reveal', {
        y: 26,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });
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
      id="journey"
      className="py-24 sm:py-32 px-5 sm:px-8 lg:px-12 bg-[#050505] border-t border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <p className="font-mono text-xs tracking-[0.25em] text-zinc-500 uppercase mb-3">
              // 04. DEVELOPMENT JOURNEY
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-white tracking-tight">
              Experience, Education &amp; Credentials
            </h2>
          </div>
          <p className="text-sm text-zinc-400 max-w-md leading-relaxed">
            Academic foundations, work-integrated full-stack experience, leadership milestones, and verified certifications.
          </p>
        </div>

        {/* Timeline Presentation */}
        <div className="relative pl-6 sm:pl-10 border-l border-white/15 space-y-8 mb-20">
          {journeyTimeline.map((item) => (
            <div key={item.title} className="journey-reveal relative">
              <span className="absolute -left-[29px] sm:-left-[45px] top-6 w-2.5 h-2.5 rounded-full bg-white ring-4 ring-[#050505]" />

              <div className="rounded-3xl bg-[#0c0c0e] border border-white/10 p-6 sm:p-8 hover:border-white/25 transition-colors">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="font-mono text-[11px] tracking-[0.18em] text-zinc-400 uppercase">
                    {item.category}
                  </span>
                  <span className="font-mono text-[11px] tracking-[0.14em] text-zinc-300 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10">
                    {item.period}
                  </span>
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-bold text-white mb-1">
                  {item.title}
                </h3>
                <p className="text-sm text-zinc-400 font-medium mb-4">{item.org}</p>

                <ul className="space-y-2">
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
              </div>
            </div>
          ))}
        </div>

        {/* Verified Certificates */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
            <div>
              <p className="font-mono text-xs tracking-[0.22em] text-zinc-500 uppercase mb-2">
                // VERIFIED CERTIFICATES
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                Certifications
              </h3>
            </div>
            <p className="font-mono text-xs text-zinc-400">
              Select any certificate to inspect full credential.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {certificates.map((cert) => (
              <button
                key={cert.title}
                type="button"
                onClick={() => setSelectedCert(cert)}
                className="journey-reveal text-left group rounded-3xl bg-[#0c0c0e] border border-white/10 hover:border-white/30 p-5 flex flex-col justify-between transition-all duration-300 cursor-pointer"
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
                    <div className="absolute inset-0 bg-black/45 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white text-black font-mono text-[10px] font-semibold">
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

                <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between font-mono text-[10px] text-zinc-500">
                  <span>{cert.credentialId}</span>
                  <Award className="w-3.5 h-3.5 text-zinc-400 group-hover:text-white transition-colors" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Certificate Lightbox Modal */}
      {selectedCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedCert.title}
          onClick={() => setSelectedCert(null)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full rounded-3xl bg-[#0c0c0e] border border-white/15 p-4 sm:p-6 shadow-2xl"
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
          </div>
        </div>
      )}
    </section>
  );
};

export default Journey;
