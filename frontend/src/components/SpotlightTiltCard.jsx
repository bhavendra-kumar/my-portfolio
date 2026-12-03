import React, { useEffect, useRef, useState } from 'react';

/**
 * Shared container providing subtle 3D pointer tilt and a radial cursor spotlight.
 * Updates DOM transforms directly to avoid React re-renders during pointer movement.
 */
const SpotlightTiltCard = ({
  children,
  className = '',
  tiltMax = 5,
  enableTilt = true,
  spotlightColor = 'rgba(255, 255, 255, 0.08)',
  ...props
}) => {
  const cardRef = useRef(null);
  const glowRef = useRef(null);
  const [interactive, setInteractive] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setInteractive(fine && !reduced);
  }, []);

  const handleMouseMove = (e) => {
    if (!interactive || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    if (glowRef.current) {
      glowRef.current.style.opacity = '1';
      glowRef.current.style.background = `radial-gradient(420px circle at ${px * 100}% ${py * 100}%, ${spotlightColor}, transparent 65%)`;
    }

    if (enableTilt) {
      const rx = (0.5 - py) * (tiltMax * 2);
      const ry = (px - 0.5) * (tiltMax * 2);
      cardRef.current.style.transform = `perspective(1100px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translate3d(0, -3px, 0)`;
    }
  };

  const handleMouseLeave = () => {
    if (glowRef.current) {
      glowRef.current.style.opacity = '0';
    }
    if (cardRef.current && enableTilt) {
      cardRef.current.style.transform =
        'perspective(1100px) rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)';
    }
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative transition-transform duration-300 ease-out will-change-transform ${className}`}
      {...props}
    >
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 z-[1]"
      />
      {children}
    </div>
  );
};

export default SpotlightTiltCard;
