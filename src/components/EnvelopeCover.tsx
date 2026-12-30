import { useState } from 'react';
import { motion } from 'framer-motion';
import { QrCode, Volume2, VolumeX } from 'lucide-react';
import { MEDIA_ASSETS } from '../data/greetingContent';

interface EnvelopeCoverProps {
  recipientName: string;
  musicEnabled: boolean;
  onToggleMusic: () => void;
  onOpen: () => void;
  onOpenQr: () => void;
}

export function EnvelopeCover({
  recipientName,
  musicEnabled,
  onToggleMusic,
  onOpen,
  onOpenQr,
}: EnvelopeCoverProps) {
  const [isOpening, setIsOpening] = useState(false);

  const handleOpen = () => {
    if (isOpening) return;
    setIsOpening(true);
    window.setTimeout(() => {
      onOpen();
    }, 680);
  };

  return (
    <section
      className="relative min-h-[100dvh] w-full flex flex-col items-center justify-center px-6 py-12 overflow-hidden"
      aria-label="Обложка новогодней открытки"
    >
      {/* Full-bleed atmospheric winter cabin twilight backdrop */}
      <motion.div
        initial={{ scale: 1.06, opacity: 0.72 }}
        animate={{ scale: isOpening ? 1.14 : 1.02, opacity: 1 }}
        transition={{ duration: isOpening ? 0.9 : 1.8, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0 bg-[#0A101B]"
      >
        <img
          src={MEDIA_ASSETS.coverCabin}
          alt="Зимний деревянный дом с тёплым светом в окне под звёздным небом"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center opacity-58"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 44%, rgba(10, 16, 27, 0.32) 0%, rgba(10, 16, 27, 0.84) 76%, rgba(10, 16, 27, 0.97) 100%)',
          }}
        />
      </motion.div>

      <div className="relative z-20 flex flex-col items-center text-center max-w-2xl w-full">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: isOpening ? 0 : 1, y: isOpening ? -10 : 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-sm text-[#E2B96F] tracking-wide mb-3"
        >
          Новогоднее поздравление · 2027
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: isOpening ? 0 : 1, y: isOpening ? -16 : 0 }}
          transition={{ duration: 0.75, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-balance text-5xl sm:text-6xl lg:text-7xl font-medium text-[#F6F1E7] leading-[1.06] mb-10"
        >
          Для тебя, <span className="italic text-[#F3D59B]">{recipientName}</span>
        </motion.h1>

        {/* Interactive copper-wax sealed sapphire envelope */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{
            opacity: isOpening ? 0 : 1,
            y: isOpening ? 16 : 0,
            scale: isOpening ? 1.08 : 1,
          }}
          transition={{ duration: isOpening ? 0.65 : 0.9, delay: isOpening ? 0 : 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-[340px] sm:max-w-[380px] aspect-[16/10] mb-10 perspective-1200"
        >
          <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-[#162236] via-[#101929] to-[#0B1220] border border-[#E2B96F]/32 shadow-[0_32px_64px_rgba(0,0,0,0.68)] overflow-hidden">
            {/* Inner parchment letter peeking out on open */}
            <motion.div
              animate={{ y: isOpening ? -56 : 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-x-5 top-5 bottom-3 rounded-lg bg-[#F6F1E7] shadow-md flex items-center justify-center"
            >
              <span className="font-display italic text-xl text-[#17202E]/85">
                С Новым годом
              </span>
            </motion.div>

            {/* Bottom envelope folds */}
            <svg viewBox="0 0 380 238" preserveAspectRatio="none" className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true">
              <path d="M0 0 L190 132 L380 0 L380 238 L0 238 Z" fill="#121C2E" />
              <path d="M0 238 L190 118 L380 238" fill="none" stroke="rgba(226, 185, 111, 0.24)" strokeWidth="1" />
              <path d="M0 0 L190 132 L380 0" fill="none" stroke="rgba(226, 185, 111, 0.28)" strokeWidth="1" />
            </svg>

            {/* Top hinged flap */}
            <motion.div
              animate={{ rotateX: isOpening ? 165 : 0 }}
              transition={{ duration: 0.52, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformOrigin: 'top center' }}
              className="absolute inset-x-0 top-0 h-[58%] preserve-3d z-10 pointer-events-none"
            >
              <svg viewBox="0 0 380 138" preserveAspectRatio="none" className="w-full h-full drop-shadow-md" aria-hidden="true">
                <path d="M0 0 L380 0 L190 134 Z" fill="#18253B" stroke="rgba(226,185,111,0.36)" strokeWidth="1" />
              </svg>
            </motion.div>

            {/* Burgundy-copper wax seal button */}
            <motion.button
              type="button"
              onClick={handleOpen}
              whileHover={{ scale: 1.07 }}
              whileTap={{ scale: 0.94 }}
              animate={{
                scale: isOpening ? 0.4 : 1,
                opacity: isOpening ? 0 : 1,
              }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              aria-label="Сорвать печать и открыть поздравление"
              className="absolute left-1/2 top-[52%] -translate-x-1/2 -translate-y-1/2 z-20 w-[76px] h-[76px] rounded-full wax-seal-surface border border-[#E2B96F]/45 flex flex-col items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3D59B] focus-visible:ring-offset-4 focus-visible:ring-offset-[#0A101B]"
            >
              <span className="font-display text-xl font-semibold text-[#F6F1E7] tracking-wider tabular-nums leading-none">
                2027
              </span>
            </motion.button>
          </div>
        </motion.div>

        <motion.button
          type="button"
          onClick={handleOpen}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: isOpening ? 0 : 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="h-12 px-8 rounded-full bg-[#E2B96F] text-[#0A101B] text-sm font-semibold hover:bg-[#F3D59B] active:scale-[0.98] transition-all duration-200 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3D59B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A101B]"
        >
          Открыть поздравление
        </motion.button>

        {/* Quiet discreet music & QR triggers */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isOpening ? 0 : 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-x-4 gap-y-1"
        >
          <button
            type="button"
            onClick={onToggleMusic}
            aria-pressed={musicEnabled}
            aria-label={musicEnabled ? 'Выключить музыку' : 'Включить музыку'}
            className="inline-flex items-center gap-2 min-h-[44px] px-3 text-xs text-[#C8D7E8]/85 hover:text-[#F3D59B] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2B96F] rounded-lg"
          >
            {musicEnabled ? (
              <>
                <Volume2 className="w-4 h-4 text-[#E2B96F]" aria-hidden="true" />
                <span className="text-[#F3D59B]">Музыка играет</span>
              </>
            ) : (
              <>
                <VolumeX className="w-4 h-4" aria-hidden="true" />
                <span>Включить музыку</span>
              </>
            )}
          </button>

          <span className="text-[#E2B96F]/30 hidden sm:inline" aria-hidden="true">·</span>

          <button
            type="button"
            onClick={onOpenQr}
            className="inline-flex items-center gap-2 min-h-[44px] px-3 text-xs text-[#C8D7E8]/85 hover:text-[#F3D59B] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2B96F] rounded-lg"
          >
            <QrCode className="w-4 h-4" aria-hidden="true" />
            <span>QR-код и подпись для папы</span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
