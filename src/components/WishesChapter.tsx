import { motion } from 'framer-motion';
import { ArrowRight, RotateCcw } from 'lucide-react';
import { WISH_CARDS } from '../data/greetingContent';
import { OrnamentMotif } from './OrnamentMotif';

interface WishesChapterProps {
  openedIds: string[];
  onToggleCard: (id: string, index: number) => void;
  onOpenAll: () => void;
  onNext: () => void;
}

export function WishesChapter({
  openedIds,
  onToggleCard,
  onOpenAll,
  onNext,
}: WishesChapterProps) {
  const openedSet = new Set(openedIds);
  const allOpened = openedIds.length === WISH_CARDS.length;

  return (
    <section
      className="relative w-full max-w-[1160px] mx-auto px-5 sm:px-8 lg:px-10 pt-20 md:pt-28 pb-28 md:pb-20"
      aria-label="Карточки пожеланий на 2027 год"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <p className="text-sm text-[#E2B96F] tracking-wide mb-3">
            Глава 03 · Шесть пожеланий на 2027 год
          </p>
          <h1 className="font-display text-balance text-4xl sm:text-5xl lg:text-[3.35rem] font-medium text-[#F6F1E7] leading-[1.08]">
            Открой каждую карточку
          </h1>
        </div>

        <div className="flex items-center gap-5">
          <p
            className="text-sm text-[#C8D7E8] tabular-nums whitespace-nowrap"
            aria-live="polite"
          >
            Открыто {openedIds.length} из {WISH_CARDS.length}
          </p>

          {!allOpened && (
            <button
              type="button"
              onClick={onOpenAll}
              className="text-xs text-[#E2B96F] hover:text-[#F3D59B] underline underline-offset-4 transition-colors cursor-pointer whitespace-nowrap min-h-[40px] px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2B96F] rounded"
            >
              Открыть все
            </button>
          )}
        </div>
      </div>

      {/* 3x2 responsive 3D flip card grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
        {WISH_CARDS.map((card, index) => {
          const isOpen = openedSet.has(card.id);
          return (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.65,
                delay: 0.05 * index,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="perspective-1200 h-[260px] sm:h-[276px]"
            >
              <button
                type="button"
                onClick={() => onToggleCard(card.id, index)}
                aria-expanded={isOpen}
                aria-label={`${card.frontTitle} — ${isOpen ? 'пожелание открыто, нажми чтобы перевернуть' : 'нажми чтобы открыть пожелание'}`}
                className="group relative w-full h-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3D59B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A101B] rounded-2xl"
              >
                <div
                  className="relative w-full h-full preserve-3d transition-transform duration-700"
                  style={{
                    transform: isOpen ? 'rotateY(180deg)' : 'rotateY(0deg)',
                    transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                >
                  {/* Front face with sapphire scrim over photography */}
                  <div className="backface-hidden absolute inset-0 rounded-2xl overflow-hidden bg-[#141F33] border border-[#E2B96F]/25 group-hover:border-[#E2B96F]/60 transition-colors flex flex-col justify-between p-6 sm:p-7 shadow-[0_18px_42px_rgba(0,0,0,0.45)]">
                    <img
                      src={card.image}
                      alt=""
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 w-full h-full object-cover opacity-65 group-hover:opacity-76 group-hover:scale-105 transition-all duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A101B]/94 via-[#0A101B]/48 to-[#0A101B]/28" />

                    <div className="relative z-10 flex items-start justify-between gap-4">
                      <span className="text-xs text-[#E2B96F] tabular-nums tracking-wide">
                        {card.indexLabel}
                      </span>
                      <OrnamentMotif
                        type={card.ornament}
                        className="w-10 h-10 text-[#E2B96F]/90 group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>

                    <div className="relative z-10">
                      <h2 className="font-display text-2xl sm:text-[1.75rem] text-[#F6F1E7] leading-tight mb-1.5">
                        {card.frontTitle}
                      </h2>
                      <p className="text-xs text-[#C8D7E8]/85">
                        {card.frontHint}
                      </p>
                    </div>
                  </div>

                  {/* Back face — warm parchment card revealing the wish */}
                  <div className="backface-hidden rotate-y-180 absolute inset-0 rounded-2xl cotton-paper text-[#17202E] border border-[#E2B96F]/55 p-6 sm:p-7 flex flex-col justify-between shadow-[0_24px_48px_rgba(0,0,0,0.5)]">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-xs text-[#8C3128] tabular-nums font-medium">
                        {card.indexLabel} · 2027
                      </span>
                      <RotateCcw className="w-3.5 h-3.5 text-[#4C5868]" aria-hidden="true" />
                    </div>

                    <div>
                      <h3 className="font-display text-2xl sm:text-[1.65rem] font-medium text-[#17202E] leading-tight mb-2.5">
                        {card.backTitle}
                      </h3>
                      <p className="text-[13.5px] sm:text-sm leading-[1.68] text-[#243144] whitespace-pre-line">
                        {card.backMessage}
                      </p>
                    </div>
                  </div>
                </div>
              </button>
            </motion.div>
          );
        })}
      </div>

      {/* Transition CTA to finale */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.35 }}
        className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-5 pt-8 border-t border-[#E2B96F]/18"
      >
        <p className="text-sm text-[#C8D7E8] text-center sm:text-left">
          {allOpened
            ? 'Все шесть карточек открыты — впереди праздничный салют над горами.'
            : 'Можешь открыть остальные карточки позже или перейти прямо к салюту.'}
        </p>

        <button
          type="button"
          onClick={onNext}
          className="h-12 px-7 rounded-full bg-[#E2B96F] text-[#0A101B] text-sm font-semibold hover:bg-[#F3D59B] active:scale-[0.98] transition-all inline-flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3D59B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A101B]"
        >
          <span>К салюту желаний</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </motion.div>
    </section>
  );
}
