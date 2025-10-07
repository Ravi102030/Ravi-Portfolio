import React, { useRef, useEffect } from 'react';
import './CursorEffect.scss';

export type CursorEffectType = 'simple' | 'splash' | 'bubbles';

interface CursorEffectsProps {
  effect?: CursorEffectType;
  mode?: string;
}

const CursorEffects: React.FC<CursorEffectsProps> = ({ effect = 'simple', mode = 'dark' }) => {
  // Simple glowing cursor
  const cursorRef = useRef<HTMLDivElement>(null);
  // Splash (particle) effect
  const canvasRef = useRef<HTMLCanvasElement>(null);
  // Bubbles effect
  const bubbleRefs = useRef<(HTMLDivElement | null)[]>([]);
  const positions = useRef(
    Array.from({ length: 8 }, () => ({
      x: window.innerWidth / 2,
      y: window.innerHeight / 2
    }))
  );
  const mouse = useRef({ x: window.innerWidth / 2, y: window.innerHeight / 2 });

  // Mouse tracking
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Simple effect
  useEffect(() => {
    if (effect !== 'simple') return;
    const moveCursor = (e: MouseEvent) => {
      if (cursorRef.current) {
        cursorRef.current.style.left = `${e.clientX}px`;
        cursorRef.current.style.top = `${e.clientY}px`;
      }
    };
    window.addEventListener('mousemove', moveCursor);
    return () => window.removeEventListener('mousemove', moveCursor);
  }, [effect]);

  // Splash effect
  useEffect(() => {
    if (effect !== 'splash') return;
    const PARTICLE_COUNT = 30;
    const PARTICLE_SIZE = 8;
    const COLORS = ['#00c8ff', '#00ffd0', '#fff', '#a0e9ff'];
    let animationId: number;
    let particles: any[] = [];
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);
    particles = Array.from({ length: PARTICLE_COUNT }, () => ({
      x: mouse.current.x,
      y: mouse.current.y,
      vx: 0,
      vy: 0,
      alpha: 1,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
    }));
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.vx += (mouse.current.x - p.x) * 0.08 + (Math.random() - 0.5) * 2;
        p.vy += (mouse.current.y - p.y) * 0.08 + (Math.random() - 0.5) * 2;
        p.vx *= 0.7;
        p.vy *= 0.7;
        p.x += p.vx;
        p.y += p.vy;
        p.alpha *= 0.97;
        if (p.alpha < 0.1) p.alpha = 1;
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.beginPath();
        ctx.arc(p.x, p.y, PARTICLE_SIZE, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 16;
        ctx.fill();
        ctx.restore();
      }
      animationId = requestAnimationFrame(animate);
    };
    animate();
    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationId);
    };
  }, [effect]);

  // Bubbles effect
  useEffect(() => {
    if (effect !== 'bubbles') return;
    let animationId: number;
    const BUBBLE_COUNT = 8;
    const BUBBLE_COLORS = [
      'rgba(0,200,255,0.25)',
      'rgba(0,255,200,0.18)',
      'rgba(255,255,255,0.18)',
      'rgba(160,233,255,0.22)'
    ];
    const animate = () => {
      positions.current[0].x += (mouse.current.x - positions.current[0].x) * 0.22;
      positions.current[0].y += (mouse.current.y - positions.current[0].y) * 0.22;
      for (let i = 1; i < BUBBLE_COUNT; i++) {
        positions.current[i].x += (positions.current[i - 1].x - positions.current[i].x) * 0.22;
        positions.current[i].y += (positions.current[i - 1].y - positions.current[i].y) * 0.22;
      }
      positions.current.forEach((pos, i) => {
        const ref = bubbleRefs.current[i];
        if (ref) {
          ref.style.left = `${pos.x}px`;
          ref.style.top = `${pos.y}px`;
        }
      });
      animationId = requestAnimationFrame(animate);
    };
    animate();
    return () => cancelAnimationFrame(animationId);
  }, [effect]);

  if (effect === 'simple') {
    return <div ref={cursorRef} className="custom-cursor-effect" />;
  }
  if (effect === 'splash') {
    return (
      <canvas
        ref={canvasRef}
        style={{
          position: 'fixed',
          left: 0,
          top: 0,
          width: '100vw',
          height: '100vh',
          pointerEvents: 'none',
          zIndex: 1,
        }}
      />
    );
  }
  if (effect === 'bubbles') {
    const BUBBLE_COUNT = 8;
    const BUBBLE_COLORS = mode === 'dark'
      ? [
          'rgba(0,200,255,0.25)',
          'rgba(0,255,200,0.18)',
          'rgba(255,255,255,0.18)',
          'rgba(160,233,255,0.22)'
        ]
      : [
          'rgba(80,0,202,0.35)',
          'rgba(0,0,0,0.22)',
          'rgba(80,0,202,0.28)',
          'rgba(0,0,0,0.18)',
          'rgba(0,150,255,0.25)',
          'rgba(0,0,0,0.30)',
          'rgba(80,0,202,0.22)',
          'rgba(0,0,0,0.25)'
        ];
    return (
      <>
        {Array.from({ length: BUBBLE_COUNT }).map((_, i) => (
          <div
            key={i}
            ref={el => (bubbleRefs.current[i] = el)}
            className="bubble-cursor-effect"
            style={{
              width: `${60 - i * 6}px`,
              height: `${60 - i * 6}px`,
              background: BUBBLE_COLORS[i % BUBBLE_COLORS.length],
              zIndex: 1 + i,
              filter: `blur(${i * 1.5}px)`,
              opacity: 0.7 - i * 0.08,
            }}
          />
        ))}
      </>
    );
  }
  return null;
};

export default CursorEffects;
