import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { QrCode, Volume2, VolumeX } from 'lucide-react';
import { AtmosphereCanvas } from './components/AtmosphereCanvas';
import { EnvelopeCover } from './components/EnvelopeCover';
import { FinaleChapter } from './components/FinaleChapter';
import { GreetingChapter } from './components/GreetingChapter';
import { LetterChapter } from './components/LetterChapter';
import { QrShareModal } from './components/QrShareModal';
import { WishesChapter } from './components/WishesChapter';
import { CHAPTER_NAV, WISH_CARDS, type ChapterId } from './data/greetingContent';
import { backgroundMusic } from './utils/backgroundMusic';
import {
  playCardChime,
  playLanternChime,
  playOpenChime,
} from './utils/chimeAudio';
import {
  createSkyWish,
  parseGreetingParams,
  parseStoredWishes,
  type GreetingPersonalization,
  type SkyWish,
} from './utils/greetingParams';

const WISHES_STORAGE_KEY = 'mom_ny_2027_sky_wishes_v1';

const CHAPTER_TRANSITION = {
  initial: { opacity: 0, y: 18, scale: 0.985 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: -14, scale: 1.008 },
  transition: { duration: 0.42, ease: [0.16, 1, 0.3, 1] as const },
};

export default function App() {
  const [personalization, setPersonalization] = useState<
    Omit<GreetingPersonalization, 'autostart'>
  >(() => {
    const parsed = parseGreetingParams(
      typeof window !== 'undefined' ? window.location.search : '',
    );
    return { to: parsed.to, from: parsed.from, note: parsed.note };
  });

  const [chapter, setChapter] = useState<ChapterId>(() => {
    if (typeof window === 'undefined') return 'intro';
    const parsed = parseGreetingParams(window.location.search);
    return parsed.autostart ? 'greeting' : 'intro';
  });

  const [openedWishCards, setOpenedWishCards] = useState<string[]>([]);
  const [skyWishes, setSkyWishes] = useState<SkyWish[]>(() => {
    if (typeof window === 'undefined') return [];
    return parseStoredWishes(window.localStorage.getItem(WISHES_STORAGE_KEY));
  });

  const [soundEnabled, setSoundEnabled] = useState(false);
  const [musicMutedByUser, setMusicMutedByUser] = useState(false);
  const [burstNonce, setBurstNonce] = useState(0);
  const [stormNonce, setStormNonce] = useState(0);
  const [warmth, setWarmth] = useState(false);
  const [qrOpen, setQrOpen] = useState(false);

  useEffect(() => {
    document.body.dataset.chapter = chapter;
  }, [chapter]);

  useEffect(() => {
    return () => {
      backgroundMusic.stop();
    };
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(WISHES_STORAGE_KEY, JSON.stringify(skyWishes));
    } catch {
      // Ignore storage quota errors in restricted browsing contexts
    }
  }, [skyWishes]);

  const navigateTo = (next: ChapterId) => {
    setChapter(next);
    if (next !== 'letter') {
      setWarmth(false);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenEnvelope = () => {
    setBurstNonce((n) => n + 1);
    if (!musicMutedByUser) {
      setSoundEnabled(true);
      backgroundMusic.start();
      playOpenChime(true);
    }
    navigateTo('greeting');
  };

  const handleToggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    if (next) {
      setMusicMutedByUser(false);
      backgroundMusic.start();
      playCardChime(true, 4);
    } else {
      setMusicMutedByUser(true);
      backgroundMusic.stop();
    }
  };

  const handleToggleWishCard = (id: string, index: number) => {
    setOpenedWishCards((prev) => {
      const exists = prev.includes(id);
      if (!exists) {
        playCardChime(soundEnabled, index);
        const updated = [...prev, id];
        if (updated.length === WISH_CARDS.length) {
          setBurstNonce((n) => n + 1);
        }
        return updated;
      }
      return prev.filter((item) => item !== id);
    });
  };

  const handleOpenAllWishes = () => {
    setOpenedWishCards(WISH_CARDS.map((c) => c.id));
    setBurstNonce((n) => n + 1);
    playOpenChime(soundEnabled);
  };

  const handleAddSkyWish = (rawText: string): boolean => {
    const created = createSkyWish(rawText);
    if (!created) return false;
    setSkyWishes((prev) => [created, ...prev].slice(0, 12));
    setBurstNonce((n) => n + 1);
    playLanternChime(soundEnabled);
    return true;
  };

  const handleDeleteSkyWish = (id: string) => {
    setSkyWishes((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearSkyWishes = () => {
    setSkyWishes([]);
  };

  const handleReplay = () => {
    setWarmth(false);
    navigateTo('intro');
  };

  const showChrome = chapter !== 'intro';

  return (
    <div className="relative min-h-[100dvh] bg-[#0B1210] text-[#F5EFE6] overflow-x-clip">
      {/* Persistent snowfall & golden celebration storm layer */}
      <AtmosphereCanvas burstNonce={burstNonce} stormNonce={stormNonce} warmth={warmth} />

      {/* Clean 3-zone top navigation bar (hidden on envelope cover) */}
      <AnimatePresence>
        {showChrome && (
          <motion.header
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-0 inset-x-0 z-40 h-16 px-5 sm:px-8 lg:px-10 bg-[#0B1210]/78 backdrop-blur-md border-b border-[#E5C17B]/14 flex items-center justify-between gap-8"
          >
            {/* Zone 1: Single wordmark */}
            <button
              type="button"
              onClick={() => navigateTo('greeting')}
              className="font-display text-xl sm:text-[1.35rem] font-medium text-[#FAF5EB] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5C17B] rounded"
            >
              С Новым 2027
            </button>

            {/* Zone 2: Desktop chapter links */}
            <nav
              aria-label="Главы поздравления"
              className="hidden md:flex items-center gap-7 text-sm"
            >
              {CHAPTER_NAV.map((item) => {
                const isActive = chapter === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => navigateTo(item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative py-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5C17B] rounded ${
                      isActive ? 'text-[#F3DBA8]' : 'text-[#DDD3C3]/80 hover:text-[#FAF5EB]'
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-underline"
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        className="absolute inset-x-0 -bottom-[1px] h-[1.5px] bg-[#E5C17B]"
                      />
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Zone 3: Music toggle + primary QR-code action */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleToggleSound}
                aria-label={soundEnabled ? 'Выключить музыку' : 'Включить музыку'}
                aria-pressed={soundEnabled}
                data-playing={soundEnabled ? 'true' : 'false'}
                className="h-10 px-3 rounded-full text-[#DDD3C3] hover:text-[#F3DBA8] hover:bg-[#16241F] inline-flex items-center gap-2 transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5C17B]"
              >
                {soundEnabled ? (
                  <>
                    <span className="inline-flex items-end gap-[2.5px] h-3.5" aria-hidden="true">
                      <span className="eq-bar w-[2px] h-3 bg-[#E5C17B] rounded-full" />
                      <span className="eq-bar w-[2px] h-3.5 bg-[#E5C17B] rounded-full" style={{ animationDelay: '-0.35s' }} />
                      <span className="eq-bar w-[2px] h-2.5 bg-[#E5C17B] rounded-full" style={{ animationDelay: '-0.7s' }} />
                    </span>
                    <Volume2 className="w-4 h-4 text-[#E5C17B]" aria-hidden="true" />
                  </>
                ) : (
                  <VolumeX className="w-4 h-4" aria-hidden="true" />
                )}
              </button>

              <button
                type="button"
                onClick={() => setQrOpen(true)}
                className="h-10 px-4 rounded-full bg-[#E5C17B] text-[#0B1210] text-xs font-semibold hover:bg-[#F3DBA8] active:scale-[0.98] transition-all inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3DBA8]"
              >
                <QrCode className="w-3.5 h-3.5" aria-hidden="true" />
                <span>QR-код</span>
              </button>
            </div>
          </motion.header>
        )}
      </AnimatePresence>

      {/* Main animated chapter stage */}
      <main className="relative z-20 min-h-[100dvh]">
        <AnimatePresence mode="wait">
          {chapter === 'intro' && (
            <motion.div
              key="intro"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 1.03 }}
              transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
            >
              <EnvelopeCover
                recipientName={personalization.to}
                musicEnabled={soundEnabled}
                onToggleMusic={handleToggleSound}
                onOpen={handleOpenEnvelope}
                onOpenQr={() => setQrOpen(true)}
              />
            </motion.div>
          )}

          {chapter === 'greeting' && (
            <motion.div key="greeting" {...CHAPTER_TRANSITION}>
              <GreetingChapter
                recipientName={personalization.to}
                senderLabel={personalization.from}
                onNext={() => navigateTo('letter')}
                onCelebrate={() => {
                  setStormNonce((n) => n + 1);
                  setBurstNonce((n) => n + 1);
                  playOpenChime(soundEnabled);
                }}
              />
            </motion.div>
          )}

          {chapter === 'letter' && (
            <motion.div key="letter" {...CHAPTER_TRANSITION}>
              <LetterChapter
                recipientName={personalization.to}
                senderLabel={personalization.from}
                personalNote={personalization.note}
                onCandleToggle={(lit) => {
                  setWarmth(lit);
                  if (lit) {
                    setBurstNonce((n) => n + 1);
                    playCardChime(soundEnabled, 3);
                  }
                }}
                onNext={() => navigateTo('wishes')}
              />
            </motion.div>
          )}

          {chapter === 'wishes' && (
            <motion.div key="wishes" {...CHAPTER_TRANSITION}>
              <WishesChapter
                openedIds={openedWishCards}
                onToggleCard={handleToggleWishCard}
                onOpenAll={handleOpenAllWishes}
                onNext={() => navigateTo('finale')}
              />
            </motion.div>
          )}

          {chapter === 'finale' && (
            <motion.div key="finale" {...CHAPTER_TRANSITION}>
              <FinaleChapter
                recipientName={personalization.to}
                senderLabel={personalization.from}
                wishes={skyWishes}
                soundEnabled={soundEnabled}
                onAddWish={handleAddSkyWish}
                onDeleteWish={handleDeleteSkyWish}
                onClearWishes={handleClearSkyWishes}
                onOpenQr={() => setQrOpen(true)}
                onReplay={handleReplay}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Compact mobile thumb-zone chapter navigation bar (≤15% viewport cap: 56px + 64px top = 120px ≈ 14.2% of 844px) */}
      <AnimatePresence>
        {showChrome && (
          <motion.nav
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Мобильная навигация по главам"
            className="md:hidden fixed bottom-0 inset-x-0 z-40 h-14 px-2 bg-[#0B1210]/90 backdrop-blur-md border-t border-[#E5C17B]/18 grid grid-cols-4 items-center"
          >
            {CHAPTER_NAV.map((item) => {
              const isActive = chapter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateTo(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`h-full text-[12px] font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#E5C17B] ${
                    isActive
                      ? 'text-[#F3DBA8] underline underline-offset-4'
                      : 'text-[#DDD3C3]/75'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </motion.nav>
        )}
      </AnimatePresence>

      {/* Real SVG QR code generator + personalization modal */}
      <QrShareModal
        open={qrOpen}
        initialPersonalization={personalization}
        onClose={() => setQrOpen(false)}
        onApplyPersonalization={(next) => {
          setPersonalization(next);
          setBurstNonce((n) => n + 1);
        }}
      />
    </div>
  );
}
