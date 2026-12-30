import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Flame, RotateCcw } from 'lucide-react';
import { LETTER_PARAGRAPHS, LETTER_POEM } from '../data/greetingContent';

interface LetterChapterProps {
  recipientName: string;
  senderLabel: string;
  personalNote: string;
  onCandleToggle: (lit: boolean) => void;
  onNext: () => void;
}

type BurnState = 'intact' | 'burning' | 'burned';

interface EmberParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  maxLife: number;
  color: string;
}

export function LetterChapter({
  recipientName,
  senderLabel,
  personalNote,
  onCandleToggle,
  onNext,
}: LetterChapterProps) {
  const [burnState, setBurnState] = useState<BurnState>('intact');
  const [burnProgress, setBurnProgress] = useState(0); // 0 -> 100
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const articleRef = useRef<HTMLElement | null>(null);

  const handleLightCandle = () => {
    if (burnState !== 'intact') return;
    setBurnState('burning');
    setBurnProgress(0);
    onCandleToggle(true);
  };

  const handleRestore = () => {
    setBurnState('intact');
    setBurnProgress(0);
    onCandleToggle(false);
  };

  useEffect(() => {
    if (burnState !== 'burning') return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setBurnProgress(100);
      setBurnState('burned');
      return;
    }

    const canvas = canvasRef.current;
    const host = articleRef.current;
    const width = host?.offsetWidth || 680;
    const height = host?.offsetHeight || 560;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const ctx = canvas?.getContext('2d') || null;

    if (canvas && ctx) {
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    const embers: EmberParticle[] = [];
    const colors = ['#FFF2C6', '#FFCF70', '#F28E36', '#C9442A', '#E5C17B'];
    const durationMs = 2000;
    const startedAt = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - startedAt;
      const rawT = Math.min(1, elapsed / durationMs);
      // Smooth ease-in-out burn progression from bottom to top
      const eased = rawT < 0.5 ? 2 * rawT * rawT : 1 - Math.pow(-2 * rawT + 2, 2) / 2;
      const pct = eased * 100;
      setBurnProgress(pct);

      if (ctx) {
        ctx.clearRect(0, 0, width, height);
        const frontY = height * (1 - eased);

        // Draw glowing jagged flame/ember front line across the paper
        if (rawT < 0.99) {
          ctx.save();
          const glowGrad = ctx.createLinearGradient(0, frontY - 38, 0, frontY + 26);
          glowGrad.addColorStop(0, 'rgba(255, 207, 112, 0)');
          glowGrad.addColorStop(0.55, 'rgba(242, 142, 54, 0.72)');
          glowGrad.addColorStop(0.8, 'rgba(255, 240, 185, 0.95)');
          glowGrad.addColorStop(1, 'rgba(120, 32, 20, 0)');
          ctx.fillStyle = glowGrad;
          ctx.fillRect(0, frontY - 38, width, 64);

          ctx.beginPath();
          ctx.moveTo(0, frontY);
          const steps = 28;
          for (let i = 0; i <= steps; i++) {
            const x = (width / steps) * i;
            const wave =
              Math.sin(i * 1.4 + elapsed * 0.014) * 7 +
              Math.cos(i * 2.7 - elapsed * 0.019) * 4;
            ctx.lineTo(x, frontY + wave);
          }
          ctx.strokeStyle = '#FFF4C8';
          ctx.lineWidth = 3;
          ctx.stroke();

          ctx.strokeStyle = '#D95D24';
          ctx.lineWidth = 8;
          ctx.globalAlpha = 0.45;
          ctx.stroke();
          ctx.restore();

          // Spawn rising embers and golden ash sparks along the burning edge
          const spawnCount = 7;
          for (let i = 0; i < spawnCount; i++) {
            embers.push({
              x: Math.random() * width,
              y: frontY + (Math.random() - 0.5) * 14,
              vx: (Math.random() - 0.5) * 1.4,
              vy: -1.4 - Math.random() * 2.8,
              size: 1.4 + Math.random() * 2.8,
              life: 0,
              maxLife: 34 + Math.random() * 34,
              color: colors[Math.floor(Math.random() * colors.length)],
            });
          }
        }

        for (let i = embers.length - 1; i >= 0; i--) {
          const e = embers[i];
          e.life += 1;
          e.x += e.vx + Math.sin(e.life * 0.16 + i) * 0.45;
          e.y += e.vy;
          e.vy *= 0.99;

          const p = e.life / e.maxLife;
          if (p >= 1) {
            embers.splice(i, 1);
            continue;
          }

          ctx.globalAlpha = Math.pow(1 - p, 1.3);
          ctx.fillStyle = e.color;
          ctx.beginPath();
          ctx.arc(e.x, e.y, e.size * (1 - p * 0.55), 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = 1;
        }
      }

      if (rawT < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setBurnState('burned');
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [burnState]);

  const isWarm = burnState !== 'intact';

  return (
    <section
      className="relative w-full max-w-[920px] mx-auto px-5 sm:px-8 pt-20 md:pt-28 pb-28 md:pb-20 flex flex-col items-center"
      aria-label="Письмо маме"
    >
      {/* Subtle warm radial glow behind paper when lit / burning */}
      <div
        className={`pointer-events-none fixed inset-0 transition-opacity duration-700 z-0 ${
          isWarm ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(242, 158, 76, 0.2) 0%, transparent 62%)',
        }}
        aria-hidden="true"
      />

      {/* Quiet chapter eyebrow */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-[680px] flex items-center justify-between gap-4 mb-6"
      >
        <p className="text-sm text-[#E5C17B] tracking-wide">
          Глава 02 · Тёплые слова
        </p>
        <span className="text-xs text-[#DDD3C3]/75 tabular-nums">
          Декабрь 2026
        </span>
      </motion.div>

      {/* Letter stage */}
      <div className="relative w-full max-w-[680px] min-h-[420px] flex flex-col justify-center">
        <AnimatePresence mode="wait">
          {burnState !== 'burned' ? (
            <motion.div
              key="letter-paper-wrap"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full"
            >
              <article
                ref={articleRef}
                data-burn-state={burnState}
                style={
                  burnState === 'burning'
                    ? {
                        clipPath: `inset(0 0 ${Math.min(100, burnProgress)}% 0 round 16px)`,
                        filter: `sepia(${Math.min(0.6, burnProgress / 160)}) brightness(${Math.max(0.75, 1 - burnProgress / 380)})`,
                      }
                    : undefined
                }
                className={`relative w-full rounded-2xl cotton-paper text-[#1C2420] px-7 sm:px-12 lg:px-14 py-10 sm:py-14 transition-shadow duration-500 ${
                  burnState === 'burning'
                    ? 'shadow-[0_24px_80px_rgba(242,142,54,0.38)]'
                    : 'shadow-[0_28px_72px_rgba(0,0,0,0.5)]'
                }`}
              >
                {/* Top stamp line */}
                <div className="flex items-center justify-between gap-4 pb-6 mb-8 border-b border-[#1C2420]/12">
                  <span className="text-xs text-[#59605B] tracking-wide tabular-nums">
                    Для самой дорогой
                  </span>
                  <div className="flex items-center gap-2 text-xs text-[#9E2A2B] font-medium">
                    <span className="w-2.5 h-2.5 rounded-full wax-seal-surface inline-block" aria-hidden="true" />
                    <span>Личное письмо</span>
                  </div>
                </div>

                <h1 className="font-display text-4xl sm:text-5xl font-medium text-[#1C2420] leading-tight mb-7">
                  Дорогая <span className="italic">{recipientName}</span>,
                </h1>

                <div className="space-y-5 text-[15px] sm:text-base leading-[1.82] text-[#28312C] max-w-[60ch]">
                  {LETTER_PARAGRAPHS.map((paragraph, idx) => (
                    <motion.p
                      key={idx}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.65,
                        delay: 0.1 + idx * 0.08,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                    >
                      {paragraph}
                    </motion.p>
                  ))}

                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
                    className="my-7 py-6 border-y border-[#1C2420]/10 font-display italic text-xl sm:text-[1.45rem] leading-[1.6] text-[#1C2420] text-center"
                  >
                    {LETTER_POEM.map((line, i) =>
                      line === '' ? (
                        <div key={i} className="h-4" aria-hidden="true" />
                      ) : (
                        <p key={i}>{line}</p>
                      ),
                    )}
                  </motion.div>

                  {personalNote && (
                    <motion.p
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.65, delay: 0.48, ease: [0.16, 1, 0.3, 1] }}
                      className="pt-1 font-display italic text-lg sm:text-xl text-[#59605B] leading-snug"
                    >
                      P.S. {personalNote}
                    </motion.p>
                  )}
                </div>

                <div className="mt-10 pt-7 border-t border-[#1C2420]/12 flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <p className="text-xs text-[#59605B] mb-1">Всегда рядом,</p>
                    <p className="font-display italic text-2xl sm:text-3xl text-[#1C2420]">
                      {senderLabel}
                    </p>
                  </div>

                  <span className="font-display text-lg text-[#9E2A2B] tabular-nums">
                    2027
                  </span>
                </div>
              </article>

              {/* Glowing flame edge & rising ember overlay canvas during burn */}
              {burnState === 'burning' && (
                <canvas
                  ref={canvasRef}
                  data-testid="burn-canvas"
                  className="pointer-events-none absolute inset-0 w-full h-full z-20 overflow-visible"
                  aria-hidden="true"
                />
              )}
            </motion.div>
          ) : (
            <motion.div
              key="letter-burned-keepsake"
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              data-burn-state="burned"
              className="w-full rounded-2xl bg-[#111C18]/90 border border-[#E5C17B]/28 px-8 sm:px-14 py-14 sm:py-16 text-center shadow-[0_28px_72px_rgba(229,193,123,0.12)]"
            >
              <div className="mx-auto mb-6 w-14 h-14 rounded-full bg-[#E5C17B]/12 border border-[#E5C17B]/40 flex items-center justify-center candle-glow">
                <Flame className="w-6 h-6 text-[#F3DBA8] fill-[#E5C17B]/70" aria-hidden="true" />
              </div>

              <h2 className="font-display text-3xl sm:text-5xl font-medium text-[#FAF5EB] leading-tight mb-4 text-balance">
                Тёплые слова сохранились в сердце
              </h2>
              <p className="text-sm sm:text-base text-[#DDD3C3] max-w-md mx-auto leading-relaxed mb-8">
                Пусть всё хорошее, что написано в этом письме, обязательно сбудется в новом 2027 году.
              </p>

              <button
                type="button"
                onClick={handleRestore}
                className="h-11 px-5 rounded-full border border-[#E5C17B]/35 text-[#F3DBA8] text-xs font-medium hover:bg-[#E5C17B]/12 transition-colors inline-flex items-center gap-2 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5C17B]"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Вернуть письмо</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom action bar — «Зажечь свечу» moved to the end of the letter */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="mt-9 flex flex-wrap items-center justify-center gap-3"
      >
        {burnState === 'intact' && (
          <button
            type="button"
            onClick={handleLightCandle}
            className="h-12 px-6 rounded-full border border-[#E5C17B]/45 text-[#F3DBA8] text-sm font-medium hover:bg-[#E5C17B]/14 hover:border-[#E5C17B]/75 active:scale-[0.98] transition-all inline-flex items-center gap-2 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5C17B]"
          >
            <Flame className="w-4 h-4 text-[#E5C17B]" aria-hidden="true" />
            <span>Зажечь свечу</span>
          </button>
        )}

        <button
          type="button"
          onClick={onNext}
          className="h-12 px-7 rounded-full bg-[#E5C17B] text-[#0B1210] text-sm font-semibold hover:bg-[#F3DBA8] active:scale-[0.98] transition-all inline-flex items-center gap-2 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3DBA8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1210]"
        >
          <span>Открыть пожелания</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </motion.div>
    </section>
  );
}
