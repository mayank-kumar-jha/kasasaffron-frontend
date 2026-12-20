import { useEffect, useRef } from 'react';

/**
 * Subtle, warm-glowing falling snow overlay inspired by luxury editorial holiday scenes.
 * Pointer-events disabled so all buttons/scroll interactions stay untouched.
 */
export default function ChristmasSnow() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Subtle, varied snowflake particles: tiny crisp dots + occasional soft bokeh glows
    const count = Math.min(Math.max(Math.round(width / 18), 42), 95);
    const flakes = Array.from({ length: count }, (_, i) => {
      const isBokeh = i % 7 === 0;
      const radius = isBokeh
        ? 3.2 + Math.random() * 4.2
        : 0.9 + Math.random() * 2.1;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        r: radius,
        speedY: isBokeh
          ? 0.16 + Math.random() * 0.24
          : 0.28 + Math.random() * 0.45,
        drift: 0.15 + Math.random() * 0.35,
        phase: Math.random() * Math.PI * 2,
        phaseSpeed: 0.004 + Math.random() * 0.007,
        baseAlpha: isBokeh
          ? 0.2 + Math.random() * 0.22
          : 0.35 + Math.random() * 0.42,
        twinkleOffset: Math.random() * Math.PI * 2,
        twinkleSpeed: 0.012 + Math.random() * 0.02,
        isBokeh,
      };
    });

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      for (const f of flakes) {
        if (!prefersReducedMotion) {
          f.y += f.speedY;
          f.phase += f.phaseSpeed;
          f.twinkleOffset += f.twinkleSpeed;
          f.x += Math.sin(f.phase) * f.drift;

          if (f.y - f.r * 2 > height) {
            f.y = -f.r * 2 - Math.random() * 20;
            f.x = Math.random() * width;
          }
          if (f.x - f.r * 2 > width) f.x = -f.r * 2;
          if (f.x + f.r * 2 < 0) f.x = width + f.r * 2;
        }

        const twinkle = 0.72 + 0.28 * Math.sin(f.twinkleOffset);
        const alpha = f.baseAlpha * twinkle;

        const glowRadius = f.isBokeh ? f.r * 2.2 : f.r * 1.9;
        const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, glowRadius);
        grad.addColorStop(0, `rgba(255, 253, 249, ${Math.min(alpha * 1.15, 0.92).toFixed(3)})`);
        grad.addColorStop(0.42, `rgba(255, 247, 236, ${(alpha * 0.65).toFixed(3)})`);
        grad.addColorStop(1, 'rgba(255, 247, 236, 0)');

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(f.x, f.y, glowRadius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    let rafId;
    if (prefersReducedMotion) {
      drawFrame();
    } else {
      const loop = () => {
        drawFrame();
        rafId = requestAnimationFrame(loop);
      };
      rafId = requestAnimationFrame(loop);
    }

    return () => {
      window.removeEventListener('resize', handleResize);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="kasa-christmas-snow"
      style={{
        position: 'fixed',
        inset: 0,
        width: '100vw',
        height: '100vh',
        pointerEvents: 'none',
        zIndex: 85,
      }}
    />
  );
}
