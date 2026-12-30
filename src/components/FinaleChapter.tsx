import { FormEvent, useState } from 'react';
import { motion } from 'framer-motion';
import { QrCode, RotateCcw, Send, Sparkles, X } from 'lucide-react';
import { MEDIA_ASSETS } from '../data/greetingContent';
import {
  isWishAppropriate,
  MAX_FIELD_LENGTH,
  pluralizeRu,
  type SkyWish,
} from '../utils/greetingParams';
import { FireworksCanvas } from './FireworksCanvas';

interface FinaleChapterProps {
  recipientName: string;
  senderLabel: string;
  wishes: SkyWish[];
  soundEnabled: boolean;
  onAddWish: (text: string) => boolean;
  onDeleteWish: (id: string) => void;
  onClearWishes: () => void;
  onOpenQr: () => void;
  onReplay: () => void;
}

export function FinaleChapter({
  recipientName,
  senderLabel,
  wishes,
  soundEnabled,
  onAddWish,
  onDeleteWish,
  onClearWishes,
  onOpenQr,
  onReplay,
}: FinaleChapterProps) {
  const [wishInput, setWishInput] = useState('');
  const [validationError, setValidationError] = useState('');
  const [salvoNonce, setSalvoNonce] = useState(0);
  const [burstCount, setBurstCount] = useState(0);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = wishInput.trim();
    if (!trimmed) {
      setValidationError('Напиши хотя бы пару слов для своего желания.');
      return;
    }
    if (!isWishAppropriate(trimmed)) {
      setValidationError('Давай загадаем светлое и доброе желание на Новый год.');
      return;
    }
    const ok = onAddWish(trimmed);
    if (!ok) {
      setValidationError('Не удалось добавить желание. Попробуй написать иначе.');
      return;
    }
    setValidationError('');
    setWishInput('');
    setSalvoNonce((n) => n + 1);
  };

  return (
    <section
      className="relative min-h-[100dvh] w-full flex flex-col justify-between overflow-hidden pt-20 md:pt-24 pb-28 md:pb-14"
      aria-label="Финальный салют желаний"
    >
      {/* Serene starry winter night photo */}
      <div className="absolute inset-0 bg-[#0B1210]">
        <img
          src={MEDIA_ASSETS.starrySky}
          alt="Звёздное зимнее небо над заснеженным лесом"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-bottom opacity-80"
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(11,18,16,0.52) 0%, rgba(11,18,16,0.18) 45%, rgba(11,18,16,0.88) 100%)',
          }}
        />
      </div>

      {/* Floating paper lanterns representing saved wishes */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-10" aria-hidden="true">
        {wishes.slice(0, 8).map((wish, idx) => {
          const leftPercent = 12 + ((idx * 19) % 76);
          const durationSec = 16 + (idx % 4) * 3.5;
          const delaySec = -(idx * 2.7);
          return (
            <div
              key={wish.id}
              className="animate-lantern absolute bottom-20 flex flex-col items-center gap-1.5"
              style={{
                left: `${leftPercent}%`,
                ['--lantern-duration' as string]: `${durationSec}s`,
                ['--lantern-delay' as string]: `${delaySec}s`,
              }}
            >
              <div className="w-7 h-9 rounded-t-full rounded-b-md bg-gradient-to-t from-[#F3DBA8] via-[#E5C17B] to-[#FFF6DF] shadow-[0_0_24px_rgba(243,219,168,0.85)] opacity-90" />
              <span className="max-w-[140px] truncate text-[11px] text-[#FAF5EB]/90 bg-[#0B1210]/60 backdrop-blur-sm px-2 py-0.5 rounded">
                {wish.text}
              </span>
            </div>
          );
        })}
      </div>

      {/* Interactive Fireworks Layer */}
      <FireworksCanvas
        salvoNonce={salvoNonce}
        soundEnabled={soundEnabled}
        onBurst={() => setBurstCount((c) => c + 1)}
      />

      {/* Top poetic heading */}
      <div className="relative z-20 pointer-events-none max-w-[1160px] w-full mx-auto px-5 sm:px-8 lg:px-10 text-center pt-4 sm:pt-8">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-sm text-[#E5C17B] tracking-wide mb-3"
        >
          Глава 04 · Нажми на небо для салюта
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.08 }}
          className="font-display text-balance text-4xl sm:text-6xl font-medium text-[#FAF5EB] leading-[1.06] drop-shadow-md"
        >
          С Новым 2027 годом, <span className="italic text-[#F3DBA8]">{recipientName}</span>
        </motion.h1>
      </div>

      {/* Bottom wish lantern form & actions */}
      <div className="relative z-20 max-w-[680px] w-full mx-auto px-5 sm:px-8 mt-auto pt-36 sm:pt-44">
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-2xl bg-[#0E1815]/82 backdrop-blur-md border border-[#E5C17B]/28 p-5 sm:p-6 shadow-[0_24px_60px_rgba(0,0,0,0.55)]"
        >
          <label
            htmlFor="wish-input"
            className="block font-display text-2xl text-[#FAF5EB] mb-1.5"
          >
            Загадай желание на 2027 год
          </label>
          <p className="text-xs text-[#DDD3C3]/85 mb-4">
            Оно поднимется в небо светящимся фонариком и сохранится здесь на память.
          </p>

          <div className="flex flex-col sm:flex-row gap-3">
            <input
              id="wish-input"
              type="text"
              value={wishInput}
              maxLength={MAX_FIELD_LENGTH.wish}
              onChange={(e) => {
                setWishInput(e.target.value);
                if (validationError) setValidationError('');
              }}
              placeholder="Например: поехать летом к морю..."
              className="flex-1 h-12 px-4 rounded-xl bg-[#0B1210]/85 border border-[#E5C17B]/25 text-sm text-[#FAF5EB] placeholder:text-[#DDD3C3]/45 focus:outline-none focus:border-[#E5C17B]"
            />
            <button
              type="submit"
              className="h-12 px-6 rounded-xl bg-[#E5C17B] text-[#0B1210] text-sm font-semibold hover:bg-[#F3DBA8] active:scale-[0.98] transition-all inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3DBA8]"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
              <span>Запустить</span>
            </button>
          </div>

          {validationError && (
            <p className="mt-2.5 text-xs text-[#F3A8A8]" role="alert">
              {validationError}
            </p>
          )}

          {/* Subtle status & saved wishes summary */}
          <div className="mt-4 pt-4 border-t border-[#E5C17B]/15 flex flex-wrap items-center justify-between gap-3 text-xs text-[#DDD3C3]/85">
            <div className="flex items-center gap-3">
              <span className="tabular-nums">
                {wishes.length > 0
                  ? `В небе ${wishes.length} ${pluralizeRu(wishes.length, 'фонарик', 'фонарика', 'фонариков')}`
                  : 'Запусти свой первый фонарик'}
                <span aria-hidden="true"> · </span>
                <span data-testid="burst-count">Вспышек: {burstCount}</span>
              </span>

              {wishes.length > 0 && (
                <button
                  type="button"
                  onClick={onClearWishes}
                  className="text-[#DDD3C3]/70 hover:text-[#F3A8A8] underline underline-offset-4 transition-colors cursor-pointer"
                >
                  Очистить
                </button>
              )}
            </div>

            <span className="font-display italic text-base text-[#E5C17B]">
              {senderLabel}
            </span>
          </div>

          {wishes.length > 0 && (
            <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs text-[#FAF5EB]/85">
              {wishes.slice(0, 6).map((w) => (
                <li key={w.id} className="inline-flex items-center gap-1.5 max-w-full">
                  <span className="truncate">· {w.text}</span>
                  <button
                    type="button"
                    onClick={() => onDeleteWish(w.id)}
                    aria-label={`Удалить желание «${w.text}»`}
                    className="p-0.5 text-[#DDD3C3]/55 hover:text-[#F3A8A8] transition-colors cursor-pointer rounded focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#E5C17B]"
                  >
                    <X className="w-3 h-3" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </motion.form>

        {/* Bottom quiet controls */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => setSalvoNonce((n) => n + 1)}
            className="h-11 px-5 rounded-full bg-[#13201C]/85 border border-[#E5C17B]/35 text-[#FAF5EB] text-xs font-medium hover:bg-[#1D3029] transition-colors inline-flex items-center gap-2 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5C17B]"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#E5C17B]" aria-hidden="true" />
            <span>Залп салюта</span>
          </button>

          <button
            type="button"
            onClick={onOpenQr}
            className="h-11 px-5 rounded-full bg-[#13201C]/85 border border-[#E5C17B]/35 text-[#FAF5EB] text-xs font-medium hover:bg-[#1D3029] transition-colors inline-flex items-center gap-2 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5C17B]"
          >
            <QrCode className="w-3.5 h-3.5 text-[#E5C17B]" aria-hidden="true" />
            <span>Открыть QR-код</span>
          </button>

          <button
            type="button"
            onClick={onReplay}
            className="h-11 px-5 rounded-full bg-[#13201C]/85 border border-[#E5C17B]/25 text-[#DDD3C3] text-xs font-medium hover:text-[#FAF5EB] hover:border-[#E5C17B]/50 transition-colors inline-flex items-center gap-2 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5C17B]"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>С начала</span>
          </button>
        </div>
      </div>
    </section>
  );
}
