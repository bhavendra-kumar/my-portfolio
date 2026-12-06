import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import { useLenis } from '@studio-freight/react-lenis';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import Magnetic from './Magnetic';
import { gsap } from '../utils/animations';
import { navLinks, profile } from '../constants/data';

const Header = () => {
  const headerRef = useRef(null);
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');
  const lenis = useLenis();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setIsScrolled(latest > 32);
  });

  // Coordinated navigation entrance synced after initial PageIntro curtain
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced || !headerRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.header-stagger',
        { y: -10, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.36,
          stagger: 0.025,
          delay: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );
    }, headerRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const sections = navLinks
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);

    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: [0.1, 0.3, 0.6] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleNavigate = (id) => {
    setActiveId(id);
    setMobileOpen(false);
    if (id === 'home') {
      if (lenis) {
        lenis.scrollTo(0, { duration: 0.65 });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    const target = document.getElementById(id);
    if (!target) return;

    if (lenis) {
      lenis.scrollTo(target, { offset: -72, duration: 0.7 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-[#050505]/85 backdrop-blur-xl border-b border-white/10 py-3.5'
          : 'bg-gradient-to-b from-[#050505]/75 via-[#050505]/30 to-transparent py-5'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 flex items-center justify-between">
        {/* Brand Wordmark */}
        <motion.button
          type="button"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => handleNavigate('home')}
          className="header-stagger font-display text-xl sm:text-2xl font-bold tracking-tight text-white hover:opacity-85 transition-opacity cursor-pointer drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]"
        >
          {profile.brand}
        </motion.button>

        {/* Desktop Nav Links with Hover Glow & Active Indicator */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Primary Navigation">
          {navLinks.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavigate(item.id)}
              className={`header-stagger group relative text-xs font-medium tracking-wide transition-colors cursor-pointer py-1 drop-shadow-[0_1px_6px_rgba(0,0,0,0.75)] ${
                activeId === item.id ? 'text-white' : 'text-zinc-300 hover:text-white'
              }`}
            >
              {item.label}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-0.5 left-0 w-0 h-px bg-white/50 group-hover:w-full transition-all duration-300"
              />
              {activeId === item.id && (
                <motion.span
                  layoutId="nav-active-pill"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  className="absolute -bottom-0.5 left-0 right-0 h-px bg-white shadow-[0_0_8px_rgba(255,255,255,0.6)]"
                />
              )}
            </button>
          ))}
        </nav>

        {/* Desktop Magnetic Hire Me CTA + Mobile Toggle */}
        <div className="header-stagger flex items-center gap-3">
          <Magnetic strength={0.2}>
            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => handleNavigate('contact')}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-black/45 backdrop-blur-md border border-white/25 text-white text-xs font-medium tracking-wide hover:bg-white hover:text-black hover:border-white hover:shadow-[0_0_24px_rgba(255,255,255,0.2)] transition-all cursor-pointer group"
            >
              Hire Me
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </motion.button>
          </Magnetic>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-full border border-white/15 bg-white/5 text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden bg-[#0a0a0c]/95 backdrop-blur-2xl border-b border-white/10 max-h-[calc(100vh-4.25rem)] overflow-y-auto"
          >
            <div className="px-6 py-5 flex flex-col gap-2">
              {navLinks.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigate(item.id)}
                  className={`text-left py-2.5 px-3 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                    activeId === item.id
                      ? 'bg-white/10 text-white'
                      : 'text-zinc-300 hover:text-white hover:bg-white/[0.04]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => handleNavigate('contact')}
                className="mt-2 w-full py-3 rounded-full bg-white text-black text-xs font-semibold tracking-wide cursor-pointer active:scale-95 transition-transform"
              >
                Hire Me
              </button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
