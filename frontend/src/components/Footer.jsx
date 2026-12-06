import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useLenis } from '@studio-freight/react-lenis';
import { ArrowUp } from 'lucide-react';
import Magnetic from './Magnetic';
import { gsap } from '../utils/animations';
import { profile, socialLinks } from '../constants/data';

const Footer = () => {
  const footerRef = useRef(null);
  const watermarkRef = useRef(null);
  const lenis = useLenis();

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.footer-reveal',
        { y: 16, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.42,
          stagger: 0.05,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 92%',
            once: true,
          },
        }
      );

      if (watermarkRef.current) {
        gsap.fromTo(
          watermarkRef.current,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: footerRef.current,
              start: 'top 95%',
              once: true,
            },
          }
        );
      }
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const scrollToTop = () => {
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.2 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer
      ref={footerRef}
      className="bg-[#050505]/70 backdrop-blur-sm border-t border-white/[0.08] pt-12 sm:pt-14 pb-8 sm:pb-10 px-5 sm:px-8 lg:px-12 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pb-12 text-xs">
          <div className="footer-reveal">
            <p className="font-mono text-[11px] tracking-[0.2em] text-zinc-500 uppercase mb-2">
              // Portfolio
            </p>
            <p className="text-zinc-300">{profile.legalName}</p>
            <p className="text-zinc-400">{profile.role}</p>
          </div>

          <div className="footer-reveal">
            <p className="font-mono text-[11px] tracking-[0.2em] text-zinc-500 uppercase mb-2">
              // Status
            </p>
            <p className="inline-flex items-center gap-2 text-emerald-400 font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              {profile.status}
            </p>
            <p className="text-zinc-400 mt-1">{profile.location}</p>
          </div>

          <div className="footer-reveal sm:text-right">
            <p className="font-mono text-[11px] tracking-[0.2em] text-zinc-500 uppercase mb-2">
              // Links
            </p>
            <div className="flex flex-wrap sm:justify-end gap-3">
              {socialLinks.map((s) => (
                <a
                  key={s.name}
                  href={s.url}
                  target={s.url.startsWith('mailto:') ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  className="font-mono text-zinc-400 hover:text-white transition-colors"
                >
                  {s.name}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Oversized Brand Watermark Reveal + Magnetic Back to Top */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 py-8 border-y border-white/[0.08]">
          <h2
            ref={watermarkRef}
            className="font-display font-extrabold text-[clamp(1.75rem,9.2vw,4.5rem)] md:text-[clamp(3.25rem,7.2vw,6.75rem)] leading-[0.95] tracking-tighter text-white select-none will-change-transform whitespace-nowrap"
          >
            {profile.watermark}
          </h2>

          <Magnetic strength={0.22}>
            <motion.button
              type="button"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={scrollToTop}
              className="group self-start md:self-end inline-flex items-center gap-2 font-mono text-xs tracking-wider text-zinc-300 hover:text-white px-4 py-2.5 rounded-full border border-white/15 bg-white/[0.03] hover:bg-white/10 hover:border-white/35 transition-all cursor-pointer shrink-0"
            >
              Back to Top
              <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform" />
            </motion.button>
          </Magnetic>
        </div>

        <div className="footer-reveal pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <span className="font-mono text-zinc-400">{profile.brand}</span>
          <p className="text-center">
            &copy; {new Date().getFullYear()} {profile.legalName} &bull; {profile.closingTagline}
          </p>
          <a
            href={`mailto:${profile.email}`}
            className="font-mono text-zinc-400 hover:text-white transition-colors"
          >
            {profile.email}
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
