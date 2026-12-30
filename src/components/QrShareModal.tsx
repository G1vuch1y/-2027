import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import QRCode from 'qrcode';
import { Check, Copy, Download, X } from 'lucide-react';
import {
  buildGreetingUrl,
  isLocalhostUrl,
  MAX_FIELD_LENGTH,
  type GreetingPersonalization,
} from '../utils/greetingParams';

interface QrShareModalProps {
  open: boolean;
  initialPersonalization: Omit<GreetingPersonalization, 'autostart'>;
  onClose: () => void;
  onApplyPersonalization: (next: Omit<GreetingPersonalization, 'autostart'>) => void;
}

export function QrShareModal({
  open,
  initialPersonalization,
  onClose,
  onApplyPersonalization,
}: QrShareModalProps) {
  const [baseUrl, setBaseUrl] = useState(() =>
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}`
      : 'https://example.com/',
  );
  const [to, setTo] = useState(initialPersonalization.to);
  const [from, setFrom] = useState(initialPersonalization.from);
  const [note, setNote] = useState(initialPersonalization.note);
  const [qrSvg, setQrSvg] = useState('');
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    if (!open) return;
    setTo(initialPersonalization.to);
    setFrom(initialPersonalization.from);
    setNote(initialPersonalization.note);
  }, [open, initialPersonalization]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const shareUrl = useMemo(
    () => buildGreetingUrl(baseUrl, { to, from, note }),
    [baseUrl, to, from, note],
  );

  const showLocalhostHint = isLocalhostUrl(shareUrl);

  useEffect(() => {
    if (!open) return;
    let active = true;
    QRCode.toString(shareUrl, {
      type: 'svg',
      margin: 2,
      width: 240,
      errorCorrectionLevel: 'M',
      color: {
        dark: '#0A101B',
        light: '#F6F1E7',
      },
    })
      .then((svg) => {
        if (active) setQrSvg(svg);
      })
      .catch(() => {
        if (active) setQrSvg('');
      });

    return () => {
      active = false;
    };
  }, [open, shareUrl]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleDownloadCard = async () => {
    setDownloading(true);
    try {
      const qrDataUrl = await QRCode.toDataURL(shareUrl, {
        width: 560,
        margin: 2,
        errorCorrectionLevel: 'M',
        color: {
          dark: '#0A101B',
          light: '#F6F1E7',
        },
      });

      const canvas = document.createElement('canvas');
      canvas.width = 900;
      canvas.height = 1140;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // Deep midnight sapphire background
      ctx.fillStyle = '#0A101B';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Amber brass hairline outer frame
      ctx.strokeStyle = 'rgba(226, 185, 111, 0.52)';
      ctx.lineWidth = 3;
      ctx.strokeRect(48, 48, canvas.width - 96, canvas.height - 96);

      // Heading text
      ctx.fillStyle = '#E2B96F';
      ctx.font = '500 28px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText('С Новым 2027 годом', canvas.width / 2, 138);

      ctx.fillStyle = '#F6F1E7';
      ctx.font = 'italic 58px Georgia, serif';
      ctx.fillText(`Для тебя, ${to.trim() || 'папочка'}`, canvas.width / 2, 214);

      // Draw crisp QR code inside warm parchment frame
      const qrImg = new Image();
      await new Promise<void>((resolve, reject) => {
        qrImg.onload = () => resolve();
        qrImg.onerror = () => reject(new Error('QR load failed'));
        qrImg.src = qrDataUrl;
      });

      const boxSize = 520;
      const boxX = (canvas.width - boxSize) / 2;
      const boxY = 290;
      ctx.fillStyle = '#F6F1E7';
      ctx.fillRect(boxX - 24, boxY - 24, boxSize + 48, boxSize + 48);
      ctx.drawImage(qrImg, boxX, boxY, boxSize, boxSize);

      // Caption below QR
      ctx.fillStyle = '#C8D7E8';
      ctx.font = '400 26px system-ui, sans-serif';
      ctx.fillText('Наведи камеру телефона на код,', canvas.width / 2, 920);
      ctx.fillText('чтобы открыть поздравление', canvas.width / 2, 960);

      ctx.fillStyle = '#E2B96F';
      ctx.font = 'italic 30px Georgia, serif';
      ctx.fillText(from.trim() || 'с гордостью и любовью', canvas.width / 2, 1030);

      const link = document.createElement('a');
      link.download = 'qr-novyi-god-papa-2027.png';
      link.href = canvas.toDataURL('image/png');
      link.click();
    } finally {
      setDownloading(false);
    }
  };

  const handleApplyAndClose = () => {
    onApplyPersonalization({ to, from, note });
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="qr-modal-title"
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[820px] max-h-[90dvh] overflow-y-auto rounded-2xl bg-[#101929] border border-[#E2B96F]/30 p-6 sm:p-8 shadow-[0_36px_90px_rgba(0,0,0,0.68)]"
          >
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <p className="text-xs text-[#E2B96F] tracking-wide mb-1">
                  Для печати или отправки в подарок
                </p>
                <h2
                  id="qr-modal-title"
                  className="font-display text-3xl sm:text-4xl text-[#F6F1E7] leading-tight"
                >
                  QR-код поздравления
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Закрыть окно QR-кода"
                className="w-11 h-11 rounded-full border border-[#E2B96F]/25 text-[#C8D7E8] hover:text-[#F6F1E7] hover:border-[#E2B96F]/60 flex items-center justify-center transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2B96F]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-7 items-start">
              {/* Left: crisp QR preview + download */}
              <div className="md:col-span-5 flex flex-col items-center">
                <div
                  data-testid="qr-svg-wrapper"
                  className="w-full max-w-[260px] aspect-square rounded-2xl bg-[#F6F1E7] p-4 shadow-lg flex items-center justify-center"
                >
                  {qrSvg ? (
                    <div
                      className="w-full h-full [&>svg]:w-full [&>svg]:h-full"
                      dangerouslySetInnerHTML={{ __html: qrSvg }}
                    />
                  ) : (
                    <span className="text-xs text-[#17202E]">Создаём QR-код...</span>
                  )}
                </div>

                <p className="mt-3 text-center text-xs text-[#C8D7E8]/85 max-w-[250px] leading-relaxed">
                  Распечатай на открытке или покажи с экрана — камера iPhone и Android откроет сайт сразу.
                </p>

                <button
                  type="button"
                  onClick={handleDownloadCard}
                  disabled={downloading}
                  className="mt-5 w-full max-w-[260px] h-11 px-5 rounded-xl bg-[#E2B96F] text-[#0A101B] text-sm font-semibold hover:bg-[#F3D59B] disabled:opacity-60 active:scale-[0.98] transition-all inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3D59B]"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>{downloading ? 'Готовим карточку...' : 'Скачать QR (PNG)'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="mt-2.5 w-full max-w-[260px] h-11 px-5 rounded-xl border border-[#E2B96F]/30 text-[#F6F1E7] text-xs font-medium hover:bg-[#1B2A44] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2B96F]"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-[#E2B96F]" aria-hidden="true" />
                      <span>Ссылка скопирована</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-[#E2B96F]" aria-hidden="true" />
                      <span>Копировать ссылку</span>
                    </>
                  )}
                </button>
              </div>

              {/* Right: personalization fields encoded straight into the QR link */}
              <div className="md:col-span-7 space-y-4">
                <div>
                  <label htmlFor="qr-to-input" className="block text-xs text-[#E2B96F] mb-1.5">
                    Как обратиться к папе
                  </label>
                  <input
                    id="qr-to-input"
                    type="text"
                    maxLength={MAX_FIELD_LENGTH.to}
                    value={to}
                    onChange={(e) => setTo(e.target.value)}
                    placeholder="папочка"
                    className="w-full h-11 px-3.5 rounded-xl bg-[#0A101B] border border-[#E2B96F]/25 text-sm text-[#F6F1E7] placeholder:text-[#C8D7E8]/40 focus:outline-none focus:border-[#E2B96F]"
                  />
                </div>

                <div>
                  <label htmlFor="qr-from-input" className="block text-xs text-[#E2B96F] mb-1.5">
                    Подпись в конце
                  </label>
                  <input
                    id="qr-from-input"
                    type="text"
                    maxLength={MAX_FIELD_LENGTH.from}
                    value={from}
                    onChange={(e) => setFrom(e.target.value)}
                    placeholder="с гордостью и любовью"
                    className="w-full h-11 px-3.5 rounded-xl bg-[#0A101B] border border-[#E2B96F]/25 text-sm text-[#F6F1E7] placeholder:text-[#C8D7E8]/40 focus:outline-none focus:border-[#E2B96F]"
                  />
                </div>

                <div>
                  <label htmlFor="qr-note-input" className="block text-xs text-[#E2B96F] mb-1.5">
                    Твоя личная строка в письме
                  </label>
                  <textarea
                    id="qr-note-input"
                    rows={3}
                    maxLength={MAX_FIELD_LENGTH.note}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    className="w-full p-3.5 rounded-xl bg-[#0A101B] border border-[#E2B96F]/25 text-sm text-[#F6F1E7] leading-relaxed focus:outline-none focus:border-[#E2B96F] resize-none"
                  />
                </div>

                <div>
                  <label htmlFor="qr-base-url" className="block text-xs text-[#C8D7E8]/80 mb-1.5">
                    Адрес опубликованного сайта для QR-кода
                  </label>
                  <input
                    id="qr-base-url"
                    type="url"
                    value={baseUrl}
                    onChange={(e) => setBaseUrl(e.target.value)}
                    className="w-full h-10 px-3.5 rounded-xl bg-[#0A101B] border border-[#E2B96F]/20 text-xs text-[#C8D7E8] focus:outline-none focus:border-[#E2B96F]"
                  />
                  {showLocalhostHint && (
                    <p className="mt-1.5 text-[11px] text-[#E2B96F]/90 leading-relaxed">
                      Сейчас открыт локальный адрес. После публикации вставь сюда публичную ссылку — тогда QR-код откроется с любого телефона.
                    </p>
                  )}
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={handleApplyAndClose}
                    className="h-11 px-6 rounded-xl bg-[#1B2A44] border border-[#E2B96F]/40 text-[#F6F1E7] text-sm font-medium hover:bg-[#233556] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2B96F]"
                  >
                    Применить на сайте
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
