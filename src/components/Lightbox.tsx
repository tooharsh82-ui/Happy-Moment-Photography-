import { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react';
import type { GalleryItem } from '../data/gallery';
import { buildWhatsAppUrl } from '../lib/whatsapp';
import { SafeImage } from './SafeImage';

interface LightboxProps {
  items: GalleryItem[];
  currentIndex: number | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function Lightbox({
  items,
  currentIndex,
  onClose,
  onPrev,
  onNext,
}: LightboxProps) {
  const isOpen = currentIndex !== null && items[currentIndex] !== undefined;
  const item = isOpen ? items[currentIndex] : null;

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose, onPrev, onNext]);

  if (!item || currentIndex === null) return null;

  const inquireUrl = buildWhatsAppUrl(
    `Hello Happy Moment Photography! I loved "${item.title}" (#${item.id} • ${item.category}) in your portfolio and would like to know about similar photography packages.`
  );

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0b0415]/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
    >
      {/* Top Bar */}
      <div
        className="flex items-center justify-between gap-4 max-w-[1320px] w-full mx-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3">
          <span className="bg-[#7c3aed] text-white rounded-full px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em]">
            {item.id} • {item.category}
          </span>
          <span className="font-mono-label text-xs text-white/60">
            {String(currentIndex + 1).padStart(2, '0')} /{' '}
            {String(items.length).padStart(2, '0')}
          </span>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 flex items-center justify-center text-white transition-colors cursor-pointer"
          aria-label="Close lightbox"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Main Image Area */}
      <div
        className="relative flex-1 flex items-center justify-center my-4 min-h-0"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onPrev}
          className="absolute left-0 sm:left-4 z-10 w-11 h-11 rounded-full bg-black/60 hover:bg-[#7c3aed] border border-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
          aria-label="Previous photograph"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <div className="max-h-[72vh] max-w-[900px] w-full h-full flex items-center justify-center px-12 sm:px-16">
          <SafeImage
            src={item.src}
            alt={item.alt}
            loading="eager"
            className="max-h-[72vh] w-auto max-w-full object-contain rounded-[24px] shadow-2xl border border-white/10"
          />
        </div>

        <button
          type="button"
          onClick={onNext}
          className="absolute right-0 sm:right-4 z-10 w-11 h-11 rounded-full bg-black/60 hover:bg-[#7c3aed] border border-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
          aria-label="Next photograph"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Bottom Caption & CTA */}
      <div
        className="max-w-[1320px] w-full mx-auto flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-t border-white/10 pt-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <div className="font-mono-label text-[10px] uppercase tracking-[0.18em] text-[#c084fc]">
            {item.category}
          </div>
          <h3 className="font-serif-accent text-2xl sm:text-3xl text-white mt-0.5">
            {item.title}
          </h3>
          {item.subtitle && (
            <p className="text-xs sm:text-sm text-white/65 mt-1 max-w-xl">
              {item.subtitle}
            </p>
          )}
        </div>

        <a
          href={inquireUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group bg-[#7c3aed] hover:bg-[#6d28d9] text-white rounded-full px-6 py-3 text-[11px] font-bold uppercase tracking-[0.14em] inline-flex items-center gap-2 self-start sm:self-auto shrink-0 transition-colors"
        >
          <span>INQUIRE ABOUT SIMILAR SHOOT</span>
          <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </div>
    </div>
  );
}
