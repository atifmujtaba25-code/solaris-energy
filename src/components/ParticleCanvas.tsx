'use client';
// ============================================================
//  SOLARIS ENERGY — ParticleCanvas.tsx
//  Paste this file at: src/components/ParticleCanvas.tsx
// ============================================================

import { useEffect, useRef } from 'react';

interface Particle {
  x: number; y: number;
  size: number; speed: number;
  opacity: number; color: string;
  drift: number;
}

export default function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const colors  = ['#00d4ff', '#f5c842'];
    const count   = 80;
    let particles: Particle[] = [];
    let rafId:     number;

    const resize = () => {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const make = (): Particle => ({
      x:       Math.random() * canvas.width,
      y:       Math.random() * canvas.height,
      size:    1 + Math.random() * 2,
      speed:   0.2 + Math.random() * 0.6,
      opacity: 0.1 + Math.random() * 0.5,
      color:   colors[Math.floor(Math.random() * colors.length)],
      drift:   (Math.random() - 0.5) * 0.35,
    });

    const reset = (p: Particle) => {
      p.x       = Math.random() * canvas.width;
      p.y       = canvas.height + 10;
      p.size    = 1 + Math.random() * 2;
      p.speed   = 0.2 + Math.random() * 0.6;
      p.opacity = 0.1 + Math.random() * 0.5;
      p.color   = colors[Math.floor(Math.random() * colors.length)];
      p.drift   = (Math.random() - 0.5) * 0.35;
    };

    const init = () => {
      particles = Array.from({ length: count }, make);
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.y -= p.speed;
        p.x += p.drift;
        if (p.y < -20 || p.x < -20 || p.x > canvas.width + 20) reset(p);

        ctx.beginPath();
        ctx.globalAlpha = p.opacity;
        ctx.fillStyle   = p.color;
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const p2   = particles[j];
          const dx   = p.x - p2.x;
          const dy   = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 150) {
            ctx.beginPath();
            ctx.globalAlpha = (1 - dist / 150) * 0.11;
            ctx.strokeStyle = p.color;
            ctx.lineWidth   = 0.5;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      }
      ctx.globalAlpha = 1;
      rafId = requestAnimationFrame(draw);
    };

    resize();
    init();
    draw();

    const onResize = () => { resize(); init(); };
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      id="particle-canvas"
      aria-hidden="true"
    />
  );
}
