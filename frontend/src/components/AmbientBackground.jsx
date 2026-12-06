import React, { useEffect, useRef } from 'react';

/**
 * Shared living studio backdrop rendered behind lower portfolio sections.
 * Pauses canvas animation automatically when #home fills the viewport,
 * when the browser tab is hidden, or when reduced motion is preferred.
 */
const AmbientBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return undefined;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const finePointerQuery = window.matchMedia('(pointer: fine)');

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let rafId = null;
    let heroFullyCovers = true;
    let lastTime = performance.now();

    const pointer = { targetX: 0, targetY: 0, x: 0, y: 0 };

    const createParticles = (count) =>
      Array.from({ length: count }, (_, idx) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 0.9 + Math.random() * 1.9,
        vx: (Math.random() - 0.5) * 26,
        vy: -16 - Math.random() * 22,
        phase: idx * 0.7 + Math.random() * Math.PI * 2,
        alpha: 0.28 + Math.random() * 0.42,
        depth: 0.5 + Math.random() * 0.9,
      }));

    const createDiamonds = () => [
      { xr: 0.12, yr: 0.22, size: 7.5, speed: 0.85, phase: 0.4, alpha: 0.36 },
      { xr: 0.88, yr: 0.28, size: 6.5, speed: -0.78, phase: 1.8, alpha: 0.32 },
      { xr: 0.18, yr: 0.78, size: 7.0, speed: 0.72, phase: 3.1, alpha: 0.3 },
      { xr: 0.84, yr: 0.74, size: 8.5, speed: -0.9, phase: 4.5, alpha: 0.35 },
      { xr: 0.52, yr: 0.16, size: 6.0, speed: 0.65, phase: 2.3, alpha: 0.28 },
      { xr: 0.46, yr: 0.86, size: 6.5, speed: -0.7, phase: 5.2, alpha: 0.28 },
    ];

    let particles = createParticles(width < 768 ? 28 : 56);
    const diamonds = createDiamonds();

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      particles = createParticles(width < 768 ? 28 : 56);
    };

    const drawFrame = (now, dt) => {
      ctx.clearRect(0, 0, width, height);
      const t = now * 0.001;

      // Responsive damped pointer interpolation
      pointer.x += (pointer.targetX - pointer.x) * Math.min(1, dt * 5);
      pointer.y += (pointer.targetY - pointer.y) * Math.min(1, dt * 5);

      const cx = width * 0.5 + pointer.x * 40;
      const cy = height * 0.48 + pointer.y * 28;
      const baseRadius = Math.min(width, height) * 0.44;

      // Triple dynamic rotating monochrome orbital rings
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(t * 0.18);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.11)';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.ellipse(0, 0, baseRadius * 1.18, baseRadius * 0.58, 0.24, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-t * 0.14);
      ctx.strokeStyle = 'rgba(212, 212, 216, 0.085)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(0, 0, baseRadius * 0.92, baseRadius * 1.24, -0.35, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(t * 0.24);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.065)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(0, 0, baseRadius * 0.68, baseRadius * 0.42, 0.72, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Active floating & tumbling diamond facets
      diamonds.forEach((d) => {
        const dx =
          d.xr * width +
          Math.sin(t * 0.9 + d.phase) * 32 +
          pointer.x * 26;
        const dy =
          d.yr * height +
          Math.cos(t * 0.75 + d.phase) * 36 +
          pointer.y * 20;

        ctx.save();
        ctx.translate(dx, dy);
        ctx.rotate(t * d.speed + d.phase);
        ctx.fillStyle = `rgba(244, 244, 245, ${d.alpha * 0.5})`;
        ctx.strokeStyle = `rgba(255, 255, 255, ${d.alpha})`;
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(0, -d.size);
        ctx.lineTo(d.size * 0.72, 0);
        ctx.lineTo(0, d.size);
        ctx.lineTo(-d.size * 0.72, 0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      });

      // Brisk drifting monochrome stardust particles
      particles.forEach((p) => {
        p.x += p.vx * dt;
        p.y += p.vy * dt;

        if (p.y < -12) {
          p.y = height + 12;
          p.x = Math.random() * width;
        }
        if (p.x < -12) p.x = width + 12;
        if (p.x > width + 12) p.x = -12;

        const twinkle = 0.55 + 0.45 * Math.sin(t * 2.4 + p.phase);
        const alpha = p.alpha * twinkle;
        const px = p.x + pointer.x * 28 * p.depth;
        const py = p.y + pointer.y * 22 * p.depth;

        ctx.fillStyle = `rgba(244, 244, 245, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(px, py, p.r, 0, Math.PI * 2);
        ctx.fill();
      });
    };

    const shouldAnimate = () =>
      !motionQuery.matches && !document.hidden && !heroFullyCovers;

    const loop = (now) => {
      if (!shouldAnimate()) {
        rafId = null;
        return;
      }
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) * 0.001));
      lastTime = now;
      drawFrame(now, dt);
      rafId = requestAnimationFrame(loop);
    };

    const syncLoop = () => {
      if (motionQuery.matches) {
        if (rafId !== null) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
        drawFrame(0, 0);
        return;
      }

      if (shouldAnimate() && rafId === null) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(loop);
      } else if (!shouldAnimate() && rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    resize();

    const heroEl = document.getElementById('home');
    let heroObserver = null;
    if (heroEl && 'IntersectionObserver' in window) {
      heroObserver = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          heroFullyCovers = Boolean(entry && entry.intersectionRatio >= 0.94);
          syncLoop();
        },
        { threshold: [0, 0.5, 0.94, 1] }
      );
      heroObserver.observe(heroEl);
    } else {
      heroFullyCovers = false;
    }

    const onMouseMove = (e) => {
      if (!finePointerQuery.matches) return;
      pointer.targetX = e.clientX / width - 0.5;
      pointer.targetY = e.clientY / height - 0.5;
    };

    window.addEventListener('resize', resize, { passive: true });
    if (finePointerQuery.matches) {
      window.addEventListener('mousemove', onMouseMove, { passive: true });
    }
    document.addEventListener('visibilitychange', syncLoop);
    motionQuery.addEventListener('change', syncLoop);

    syncLoop();

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      heroObserver?.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('visibilitychange', syncLoop);
      motionQuery.removeEventListener('change', syncLoop);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1] overflow-hidden"
    >
      {/* Architectural dot matrix fades cleanly toward edges */}
      <div className="ambient-grid-pattern absolute inset-0" />

      {/* Active drifting monochrome studio glow spheres */}
      <div className="ambient-orb-primary absolute -top-24 -left-20 w-[40rem] h-[40rem] rounded-full will-change-transform" />
      <div className="ambient-orb-secondary absolute -bottom-28 -right-20 w-[44rem] h-[44rem] rounded-full will-change-transform" />

      {/* Particle & orbital arc canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 block" />
    </div>
  );
};

export default AmbientBackground;
