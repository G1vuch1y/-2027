import { useEffect, useRef } from 'react';

interface AtmosphereCanvasProps {
  /** Increment to trigger a gentle golden sparkle burst from center */
  burstNonce?: number;
  /** Increment to trigger a massive sweeping full-page golden snowfall storm */
  stormNonce?: number;
  /** Warmer golden dust intensity when candle is lit or envelope opens */
  warmth?: boolean;
}

interface Snowflake {
  x: number;
  y: number;
  r: number;
  vy: number;
  vx: number;
  alpha: number;
  gold: boolean;
  phase: number;
}

interface StormFlake {
  x: number;
  y: number;
  r: number;
  vy: number;
  vx: number;
  alpha: number;
  phase: number;
  twinkleSpeed: number;
  color: string;
  star: boolean;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
}

const GOLD_PALETTE = ['#FFF6DF', '#F3DBA8', '#E5C17B', '#DFB160'];

export function AtmosphereCanvas({
  burstNonce = 0,
  stormNonce = 0,
  warmth = false,
}: AtmosphereCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const sparksRef = useRef<Spark[]>([]);
  const stormFlakesRef = useRef<StormFlake[]>([]);
  const warmthRef = useRef(warmth);
  const pointerRef = useRef({ x: 0, targetX: 0 });
  const stormGlowRef = useRef(0);

  useEffect(() => {
    warmthRef.current = warmth;
  }, [warmth]);

  useEffect(() => {
    if (burstNonce <= 0) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const w = canvas.clientWidth || window.innerWidth;
    const h = canvas.clientHeight || window.innerHeight;
    const cx = w * 0.5;
    const cy = h * 0.45;
    const palette = ['#F3DBA8', '#E5C17B', '#FAF5EB', '#D49A6A'];

    for (let i = 0; i < 42; i++) {
      const angle = (Math.PI * 2 * i) / 42 + (Math.random() - 0.5) * 0.25;
      const speed = 1.4 + Math.random() * 4.4;
      sparksRef.current.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.6,
        life: 0,
        maxLife: 48 + Math.random() * 34,
        size: 1.5 + Math.random() * 2.4,
        color: palette[i % palette.length],
      });
    }
  }, [burstNonce]);

  useEffect(() => {
    if (stormNonce <= 0) return;
    const w = window.innerWidth;
    const h = window.innerHeight;
    const count = w < 640 ? 150 : 260;

    stormGlowRef.current = 1;

    // Seed a dramatic sweeping cascade across the entire viewport width and above it
    for (let i = 0; i < count; i++) {
      const isBokeh = i % 11 === 0;
      const isStar = i % 7 === 0 && !isBokeh;
      stormFlakesRef.current.push({
        x: Math.random() * (w + 260) - 130,
        y: -Math.random() * h * 1.45 - 20,
        r: isBokeh
          ? 4.2 + Math.random() * 4.8
          : isStar
            ? 2.2 + Math.random() * 2.8
            : 1.2 + Math.random() * 2.6,
        vy: isBokeh ? 1.8 + Math.random() * 1.8 : 2.4 + Math.random() * 4.2,
        vx: (Math.random() - 0.28) * 1.9,
        alpha: isBokeh ? 0.16 + Math.random() * 0.2 : 0.45 + Math.random() * 0.52,
        phase: Math.random() * Math.PI * 2,
        twinkleSpeed: 0.04 + Math.random() * 0.08,
        color: GOLD_PALETTE[i % GOLD_PALETTE.length],
        star: isStar,
      });
    }

    // Keep particle array bounded if clicked repeatedly
    if (stormFlakesRef.current.length > 520) {
      stormFlakesRef.current.splice(0, stormFlakesRef.current.length - 520);
    }
  }, [stormNonce]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const flakeCount = width < 640 ? 38 : 68;
    const flakes: Snowflake[] = Array.from({ length: flakeCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0.9 + Math.random() * 2.1,
      vy: 0.25 + Math.random() * 0.55,
      vx: (Math.random() - 0.5) * 0.22,
      alpha: 0.16 + Math.random() * 0.42,
      gold: i % 5 === 0,
      phase: Math.random() * Math.PI * 2,
    }));

    const onPointerMove = (e: PointerEvent) => {
      const normalized = e.clientX / Math.max(width, 1) - 0.5;
      pointerRef.current.targetX = normalized * 0.55;
    };

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    let rafId = 0;
    let tick = 0;

    const draw = () => {
      tick += 0.012;
      ctx.clearRect(0, 0, width, height);

      // Subtle warm golden wash during active golden snowstorm
      if (stormGlowRef.current > 0.01) {
        const grad = ctx.createLinearGradient(0, 0, 0, height);
        grad.addColorStop(0, `rgba(229, 193, 123, ${stormGlowRef.current * 0.14})`);
        grad.addColorStop(0.55, `rgba(229, 193, 123, ${stormGlowRef.current * 0.05})`);
        grad.addColorStop(1, 'rgba(229, 193, 123, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
        stormGlowRef.current *= 0.988;
      } else {
        stormGlowRef.current = 0;
      }

      pointerRef.current.x += (pointerRef.current.targetX - pointerRef.current.x) * 0.04;
      const wind = pointerRef.current.x;

      for (const f of flakes) {
        if (!prefersReduced) {
          f.y += f.vy;
          f.x += f.vx + Math.sin(tick + f.phase) * 0.22 + wind;
          if (f.y > height + 8) {
            f.y = -8;
            f.x = Math.random() * width;
          }
          if (f.x > width + 8) f.x = -8;
          if (f.x < -8) f.x = width + 8;
        }

        const isWarm = warmthRef.current || f.gold;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = isWarm
          ? `rgba(229, 193, 123, ${f.alpha * (warmthRef.current ? 0.92 : 0.72)})`
          : `rgba(245, 239, 230, ${f.alpha})`;
        ctx.fill();
      }

      // Dramatic sweeping full-page golden snowstorm particles
      const storm = stormFlakesRef.current;
      for (let i = storm.length - 1; i >= 0; i--) {
        const s = storm[i];
        s.phase += s.twinkleSpeed;
        s.y += s.vy;
        s.x += s.vx + Math.sin(s.phase) * 0.85 + wind * 2.1;

        if (s.y > height + 24) {
          storm.splice(i, 1);
          continue;
        }

        const twinkle = 0.65 + 0.35 * Math.sin(s.phase * 1.8);
        const fadeOut = s.y > height * 0.84 ? Math.max(0, 1 - (s.y - height * 0.84) / (height * 0.18)) : 1;
        ctx.globalAlpha = s.alpha * twinkle * fadeOut;
        ctx.fillStyle = s.color;

        if (s.star) {
          ctx.save();
          ctx.translate(s.x, s.y);
          ctx.rotate(s.phase * 0.3);
          const arm = s.r * 1.65;
          ctx.beginPath();
          ctx.moveTo(0, -arm);
          ctx.lineTo(s.r * 0.45, -s.r * 0.45);
          ctx.lineTo(arm, 0);
          ctx.lineTo(s.r * 0.45, s.r * 0.45);
          ctx.lineTo(0, arm);
          ctx.lineTo(-s.r * 0.45, s.r * 0.45);
          ctx.lineTo(-arm, 0);
          ctx.lineTo(-s.r * 0.45, -s.r * 0.45);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        } else {
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }

      const sparks = sparksRef.current;
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.life += 1;
        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.045;
        s.vx *= 0.985;

        const progress = s.life / s.maxLife;
        if (progress >= 1) {
          sparks.splice(i, 1);
          continue;
        }

        const alpha = Math.pow(1 - progress, 1.5);
        ctx.beginPath();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = s.color;
        ctx.arc(s.x, s.y, s.size * (1 - progress * 0.45), 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      data-testid="atmosphere-canvas"
      className="fixed inset-0 pointer-events-none z-30"
      aria-hidden="true"
    />
  );
}
