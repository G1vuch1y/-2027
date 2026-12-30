import { useEffect, useRef } from 'react';
import { playFireworkPop } from '../utils/chimeAudio';

interface FireworksCanvasProps {
  salvoNonce: number;
  soundEnabled: boolean;
  onBurst?: () => void;
}

interface FireworkParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
  size: number;
  trail: Array<{ x: number; y: number }>;
}

const PALETTES = [
  ['#F3DBA8', '#E5C17B', '#FAF5EB'],
  ['#F6C5A2', '#E8A582', '#FAF5EB'],
  ['#E5C17B', '#C99B50', '#FFF6DF'],
  ['#DFC89E', '#B8D4C2', '#FAF5EB'],
];

export function FireworksCanvas({ salvoNonce, soundEnabled, onBurst }: FireworksCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<FireworkParticle[]>([]);
  const soundRef = useRef(soundEnabled);
  const onBurstRef = useRef(onBurst);

  useEffect(() => {
    soundRef.current = soundEnabled;
  }, [soundEnabled]);

  useEffect(() => {
    onBurstRef.current = onBurst;
  }, [onBurst]);

  const spawnBurst = (x: number, y: number, count = 48) => {
    const palette = PALETTES[Math.floor(Math.random() * PALETTES.length)];
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.2;
      const speed = 1.6 + Math.random() * 4.2;
      particlesRef.current.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 0,
        maxLife: 48 + Math.random() * 32,
        color: palette[Math.floor(Math.random() * palette.length)],
        size: 1.4 + Math.random() * 2.1,
        trail: [],
      });
    }
    playFireworkPop(soundRef.current);
    onBurstRef.current?.();
  };

  useEffect(() => {
    if (salvoNonce <= 0) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const w = canvas.clientWidth || window.innerWidth;
    const h = canvas.clientHeight || window.innerHeight;
    const timers: number[] = [];

    const positions = [
      { x: w * 0.25, y: h * 0.34, delay: 0 },
      { x: w * 0.52, y: h * 0.24, delay: 220 },
      { x: w * 0.76, y: h * 0.36, delay: 440 },
      { x: w * 0.4, y: h * 0.42, delay: 720 },
      { x: w * 0.64, y: h * 0.26, delay: 940 },
    ];

    positions.forEach((p) => {
      const id = window.setTimeout(() => spawnBurst(p.x, p.y, 52), p.delay);
      timers.push(id);
    });

    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [salvoNonce]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = canvas.clientWidth || window.innerWidth;
    let height = canvas.clientHeight || window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const resize = () => {
      width = canvas.parentElement?.clientWidth || window.innerWidth;
      height = canvas.parentElement?.clientHeight || window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    // Gentle opening burst so the sky feels alive right away
    const introTimer = window.setTimeout(() => {
      spawnBurst(width * 0.32, height * 0.3, 44);
    }, 350);
    const introTimer2 = window.setTimeout(() => {
      spawnBurst(width * 0.68, height * 0.25, 44);
    }, 950);

    const ambientInterval = prefersReduced
      ? 0
      : window.setInterval(() => {
          if (particlesRef.current.length < 180) {
            spawnBurst(
              width * (0.18 + Math.random() * 0.64),
              height * (0.16 + Math.random() * 0.34),
              36,
            );
          }
        }, 3600);

    let rafId = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      const list = particlesRef.current;
      for (let i = list.length - 1; i >= 0; i--) {
        const p = list[i];
        p.trail.push({ x: p.x, y: p.y });
        if (p.trail.length > 5) p.trail.shift();

        p.life += 1;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.036;
        p.vx *= 0.976;
        p.vy *= 0.976;

        const t = p.life / p.maxLife;
        if (t >= 1) {
          list.splice(i, 1);
          continue;
        }

        const alpha = Math.pow(1 - t, 1.35);

        if (p.trail.length > 1) {
          ctx.beginPath();
          ctx.moveTo(p.trail[0].x, p.trail[0].y);
          for (let j = 1; j < p.trail.length; j++) {
            ctx.lineTo(p.trail[j].x, p.trail[j].y);
          }
          ctx.strokeStyle = p.color;
          ctx.globalAlpha = alpha * 0.35;
          ctx.lineWidth = Math.max(0.8, p.size * 0.7);
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * (1 - t * 0.35), 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = alpha;
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      rafId = window.requestAnimationFrame(render);
    };

    render();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(introTimer);
      window.clearTimeout(introTimer2);
      if (ambientInterval) window.clearInterval(ambientInterval);
      window.removeEventListener('resize', resize);
    };
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    spawnBurst(e.clientX - rect.left, e.clientY - rect.top, 52);
  };

  return (
    <canvas
      ref={canvasRef}
      data-testid="fireworks-canvas"
      onClick={handleClick}
      className="absolute inset-0 w-full h-full cursor-crosshair z-10"
      aria-label="Небо для праздничного салюта — нажми в любом месте, чтобы запустить вспышку"
    />
  );
}
