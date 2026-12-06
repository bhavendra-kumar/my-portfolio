import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const DEFAULT_INTERVAL_MS = 3000;

/**
 * Reusable animated hero headline cycling automatically through role titles
 * with masked vertical, fade, blur-to-sharp, and word-staggered motion.
 * Owns its own cycle state so parent hero components do not re-render every swap.
 */
const RotatingHeroTitle = ({
  titles = [],
  intervalMs = DEFAULT_INTERVAL_MS,
  initialDelaySec = 0.2,
  isVisible: isVisibleProp,
  reducedMotion: reducedMotionProp,
  className = '',
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [cycleKey, setCycleKey] = useState(0);
  const [hasAdvanced, setHasAdvanced] = useState(false);

  const [internalVisible, setInternalVisible] = useState(() =>
    typeof document === 'undefined' ? true : !document.hidden
  );
  const [internalReduced, setInternalReduced] = useState(() =>
    typeof window === 'undefined'
      ? false
      : window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  useEffect(() => {
    if (isVisibleProp !== undefined && reducedMotionProp !== undefined) {
      return undefined;
    }

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onMotionChange = () => setInternalReduced(motionQuery.matches);
    const onVisibilityChange = () => setInternalVisible(!document.hidden);

    if (reducedMotionProp === undefined) {
      motionQuery.addEventListener('change', onMotionChange);
    }
    if (isVisibleProp === undefined) {
      document.addEventListener('visibilitychange', onVisibilityChange);
    }

    return () => {
      if (reducedMotionProp === undefined) {
        motionQuery.removeEventListener('change', onMotionChange);
      }
      if (isVisibleProp === undefined) {
        document.removeEventListener('visibilitychange', onVisibilityChange);
      }
    };
  }, [isVisibleProp, reducedMotionProp]);

  const isVisible = isVisibleProp ?? internalVisible;
  const reducedMotion = reducedMotionProp ?? internalReduced;

  useEffect(() => {
    if (!titles.length || titles.length < 2 || reducedMotion || !isVisible) {
      return undefined;
    }

    const timer = setTimeout(() => {
      setHasAdvanced(true);
      setActiveIndex((prev) => (prev + 1) % titles.length);
    }, intervalMs);

    return () => clearTimeout(timer);
  }, [activeIndex, cycleKey, intervalMs, isVisible, reducedMotion, titles.length]);

  if (!titles.length) return null;

  const active = titles[activeIndex] ?? titles[0];
  const topWords = active.top.split(' ');
  const bottomWords = active.bottom.split(' ');
  const baseEnterDelay = !hasAdvanced && activeIndex === 0 ? initialDelaySec : 0;

  const handleSelect = (idx) => {
    setHasAdvanced(true);
    setActiveIndex(idx);
    setCycleKey((prev) => prev + 1);
  };

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        delayChildren: reducedMotion ? 0 : baseEnterDelay,
        staggerChildren: reducedMotion ? 0 : 0.08,
      },
    },
    exit: {
      transition: {
        staggerChildren: reducedMotion ? 0 : 0.03,
      },
    },
  };

  const wordVariants = reducedMotion
    ? {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { duration: 0.16 } },
        exit: { opacity: 0, transition: { duration: 0.14 } },
      }
    : {
        hidden: {
          y: '108%',
          opacity: 0,
          filter: 'blur(6px)',
        },
        visible: {
          y: '0%',
          opacity: 1,
          filter: 'blur(0px)',
          transition: {
            duration: 0.52,
            ease: [0.22, 1, 0.36, 1],
          },
        },
        exit: {
          y: '-100%',
          opacity: 0,
          filter: 'blur(3px)',
          transition: {
            duration: 0.24,
            ease: [0.4, 0, 0.2, 1],
          },
        },
      };

  const renderLine = (words, lineKeyPrefix, lineClassName = '') => (
    <span
      className={`block whitespace-nowrap overflow-hidden py-[0.04em] ${lineClassName}`}
    >
      {words.map((word, idx) => (
        <span
          key={`${lineKeyPrefix}-${idx}-${word}`}
          className="inline-block overflow-hidden align-top mr-[0.26em] last:mr-0"
        >
          <motion.span
            variants={wordVariants}
            className="inline-block will-change-[transform,opacity,filter]"
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );

  return (
    <div className={className}>
      {/* Fixed 2-line height prevents layout shifts across title transitions */}
      <div className="min-h-[3.9rem] sm:min-h-[6.05rem] lg:min-h-[5.15rem] xl:min-h-[6.7rem] 2xl:min-h-[7.25rem] flex items-center">
        <h1 className="font-hero font-bold text-[clamp(1.8rem,8.5vw,2.2rem)] sm:text-[3rem] lg:text-[2.55rem] xl:text-[3.35rem] 2xl:text-[3.6rem] leading-[0.94] tracking-tight text-white uppercase drop-shadow-[0_6px_24px_rgba(0,0,0,0.8)]">
          <AnimatePresence mode="wait" initial={true}>
            <motion.span
              key={`hero-title-${active.id}`}
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="block"
            >
              {renderLine(topWords, `${active.id}-top`)}
              {renderLine(bottomWords, `${active.id}-bot`, 'text-zinc-200')}
            </motion.span>
          </AnimatePresence>
        </h1>
      </div>

      {/* Numbered Role Indicators: 01, 02, 03, 04 */}
      <div
        role="group"
        aria-label="Hero professional title selector"
        className="hero-left-stagger mt-3 flex items-center gap-1.5"
      >
        {titles.map((item, idx) => {
          const isSelected = idx === activeIndex;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelect(idx)}
              aria-label={`Show title ${item.id}: ${item.top} ${item.bottom}`}
              aria-pressed={isSelected}
              className={`relative font-mono text-[10px] px-2 py-0.5 rounded-full border transition-colors cursor-pointer ${
                isSelected
                  ? 'text-black border-white font-semibold shadow-[0_0_14px_rgba(255,255,255,0.2)]'
                  : 'bg-black/45 text-zinc-400 border-white/15 hover:text-white hover:border-white/40'
              }`}
            >
              {isSelected && (
                <motion.span
                  layoutId="hero-title-indicator"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-white z-0"
                />
              )}
              <span className="relative z-10">{item.id}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default RotatingHeroTitle;
