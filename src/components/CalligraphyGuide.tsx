'use client';

import { useEffect, useRef } from 'react';

const KEYFRAMES = [
  { x: 20, y: 40 },
  { x: 45, y: 25 },
  { x: 70, y: 40 },
  { x: 82, y: 60 },
  { x: 60, y: 75 },
  { x: 38, y: 70 }
];

export function CalligraphyGuide() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrame = 0;
    let progress = 0;

    const draw = () => {
      if (!ctx) return;
      const { width, height } = canvas;
      ctx.clearRect(0, 0, width, height);

      ctx.lineWidth = 6;
      ctx.lineCap = 'round';
      ctx.strokeStyle = 'rgba(45, 212, 191, 0.9)';
      ctx.beginPath();

      const steps = Math.max(2, Math.floor(progress * (KEYFRAMES.length - 1)));
      for (let i = 0; i < steps; i += 1) {
        const start = KEYFRAMES[i];
        const end = KEYFRAMES[i + 1] ?? start;
        if (i === 0) {
          ctx.moveTo((start.x / 100) * width, (start.y / 100) * height);
        }
        ctx.quadraticCurveTo((start.x / 100) * width, (start.y / 100) * height, (end.x / 100) * width, (end.y / 100) * height);
      }
      ctx.stroke();

      ctx.strokeStyle = 'rgba(15, 118, 110, 0.4)';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([6, 6]);
      ctx.strokeRect(10, 10, width - 20, height - 20);
      ctx.setLineDash([]);

      progress += 0.01;
      if (progress > 1) {
        progress = 0;
      }
      animationFrame = requestAnimationFrame(draw);
    };

    draw();

    return () => cancelAnimationFrame(animationFrame);
  }, []);

  return (
    <section className="card-surface flex flex-col gap-5 p-6">
      <header className="flex flex-col gap-1">
        <p className="badge w-fit">Calligraphy Flow</p>
        <h2 className="section-heading">Visualize the stroke order</h2>
        <p className="text-sm text-slate-300">
          Follow the glowing path to internalize the looping, continuous motion of the Naskh style غ.
        </p>
      </header>
      <canvas ref={canvasRef} width={420} height={240} className="mx-auto w-full max-w-[460px] rounded-3xl border border-slate-800 bg-slate-950/80" />
    </section>
  );
}
