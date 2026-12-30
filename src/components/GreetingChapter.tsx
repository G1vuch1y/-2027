import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { MEDIA_ASSETS, PROMISES } from '../data/greetingContent';

interface GreetingChapterProps {
  recipientName: string;
  senderLabel: string;
  onNext: () => void;
  onCelebrate: () => void;
}

export function GreetingChapter({
  recipientName,
  senderLabel,
  onNext,
  onCelebrate,
}: GreetingChapterProps) {
  return (
    <section
      className="relative w-full max-w-[1160px] mx-auto px-5 sm:px-8 lg:px-10 pt-20 md:pt-24 pb-28 md:pb-16"
      aria-label="Главная открытка"
    >
      {/* Balanced 2-column split hero */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-center">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="text-sm text-[#E2B96F] tracking-wide mb-3 tabular-nums"
          >
            31 декабря 2026 · 1 января 2027
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-balance text-5xl sm:text-6xl lg:text-[4rem] font-medium text-[#F6F1E7] leading-[1.08] mb-5"
          >
            С Новым годом, <span className="italic text-[#F3D59B]">{recipientName}</span>!
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="text-base sm:text-[17px] text-[#C8D7E8] leading-[1.7] max-w-lg mb-6"
          >
            Пусть 2027-й принесёт крепкое здоровье, спокойные вечера у тепла и только те задачи,
            которые хочется решать с азартом. Спасибо, что всегда держишь курс ровно и прикрываешь спину.
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="font-display italic text-xl text-[#E2B96F]/90 mb-8"
          >
            — {senderLabel}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-3"
          >
            <button
              type="button"
              onClick={onNext}
              className="h-12 px-7 rounded-full bg-[#E2B96F] text-[#0A101B] text-sm font-semibold hover:bg-[#F3D59B] active:scale-[0.98] transition-all inline-flex items-center gap-2 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3D59B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A101B]"
            >
              <span>Читать письмо</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onCelebrate}
              className="h-12 px-5 rounded-full border border-[#E2B96F]/35 text-[#F6F1E7] text-sm font-medium hover:bg-[#E2B96F]/12 hover:border-[#E2B96F]/65 active:scale-[0.98] transition-all inline-flex items-center gap-2 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2B96F]"
            >
              <Sparkles className="w-4 h-4 text-[#E2B96F]" aria-hidden="true" />
              <span>Золотой снег</span>
            </button>
          </motion.div>
        </div>

        {/* Right visual anchor — stately stone fireplace & leather armchair */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97, y: 14 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6"
        >
          <div className="relative w-full aspect-[4/5] sm:aspect-[4/3] lg:aspect-auto lg:h-[470px] rounded-2xl overflow-hidden bg-[#141F33] border border-[#E2B96F]/22 shadow-[0_28px_72px_rgba(0,0,0,0.55)]">
            <img
              src={MEDIA_ASSETS.heroFireplace}
              alt="Тёплый каменный камин и кожаное кресло в зимнем доме"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A101B]/72 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-5 left-6 right-6 flex items-baseline justify-between gap-4 text-[#F6F1E7]">
              <span className="font-display italic text-xl sm:text-2xl">
                Крепкого и светлого года
              </span>
              <span className="text-xs text-[#F3D59B] tabular-nums whitespace-nowrap">
                2027
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Full-width 3-column promises strip below the split */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
        className="mt-10 pt-8 border-t border-[#E2B96F]/18 grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10"
      >
        {PROMISES.map((item) => (
          <div key={item.index} className="flex flex-col gap-2.5">
            <span className="text-xs text-[#E2B96F] tabular-nums tracking-wide">
              {item.index}.
            </span>
            <h2 className="font-display text-2xl sm:text-[1.65rem] text-[#F6F1E7] leading-tight">
              {item.title}
            </h2>
            <p className="text-sm text-[#C8D7E8]/90 leading-relaxed">
              {item.text}
            </p>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
