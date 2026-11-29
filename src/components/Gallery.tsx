import { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { Eye } from 'lucide-react';
import {
  galleryItems,
  type GalleryItem,
  type GalleryCategory,
} from '../data/gallery';
import { SafeImage } from './SafeImage';
import { Lightbox } from './Lightbox';

type FilterChip = 'All' | 'Weddings' | 'Portraits' | 'Candid' | 'Events';

const FILTER_CHIPS: { label: FilterChip; category?: GalleryCategory }[] = [
  { label: 'All' },
  { label: 'Weddings', category: 'WEDDINGS' },
  { label: 'Portraits', category: 'PORTRAITS' },
  { label: 'Candid', category: 'CANDID' },
  { label: 'Events', category: 'EVENTS' },
];

interface StoryCardProps {
  item: GalleryItem;
  onOpen: (item: GalleryItem) => void;
  className?: string;
  featured?: boolean;
  showSubtitle?: boolean;
}

function StoryCard({
  item,
  onOpen,
  className = '',
  featured = false,
  showSubtitle = false,
}: StoryCardProps) {
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => onOpen(item)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpen(item);
        }
      }}
      className={`group relative rounded-[24px] overflow-hidden bg-[#1a0a33] cursor-pointer shadow-[0_10px_30px_rgba(15,15,15,0.08)] hover:-translate-y-1 transition-all duration-300 ${className}`}
    >
      <SafeImage
        src={item.src}
        alt={item.alt}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      />

      {/* Top-Left Pill Badge */}
      <div className="absolute top-4 left-4 z-10">
        <span className="inline-flex items-center bg-[#7c3aed] text-white rounded-full px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] shadow-md">
          {item.id} • {item.category}
        </span>
      </div>

      {/* Bottom Gradient & Metadata */}
      <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 bg-gradient-to-t from-black/85 via-black/40 to-transparent flex items-end justify-between gap-4">
        <div className="min-w-0">
          <div className="font-mono-label text-[10px] uppercase tracking-[0.18em] text-[#c084fc]">
            {featured ? `${item.category} • FEATURED` : item.category}
          </div>
          <h3
            className={`font-serif-accent text-white font-normal leading-tight mt-1 ${
              featured ? 'text-2xl sm:text-3xl lg:text-[34px]' : 'text-xl sm:text-2xl'
            }`}
          >
            {item.title}
          </h3>
          {(featured || showSubtitle) && item.subtitle && (
            <p className="text-xs sm:text-[13px] text-white/75 mt-1.5 line-clamp-2 max-w-md leading-relaxed">
              {item.subtitle}
            </p>
          )}
        </div>

        <span
          className="w-9 h-9 rounded-full bg-white/15 backdrop-blur-md border border-white/25 flex items-center justify-center text-white shrink-0 group-hover:bg-[#7c3aed] group-hover:border-[#7c3aed] transition-colors"
          aria-hidden="true"
        >
          <Eye className="w-4 h-4" />
        </span>
      </div>
    </div>
  );
}

export function Gallery() {
  const [activeFilter, setActiveFilter] = useState<FilterChip>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const activeItems = useMemo(() => {
    if (activeFilter === 'All') return galleryItems;
    const chip = FILTER_CHIPS.find((c) => c.label === activeFilter);
    if (!chip?.category) return galleryItems;
    return galleryItems.filter((item) => item.category === chip.category);
  }, [activeFilter]);

  const openLightboxForItem = (item: GalleryItem) => {
    const idx = activeItems.findIndex((i) => i.id === item.id);
    if (idx !== -1) {
      setLightboxIndex(idx);
    }
  };

  const handlePrev = () => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + activeItems.length) % activeItems.length
    );
  };

  const handleNext = () => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % activeItems.length
    );
  };

  return (
    <section
      id="works"
      className="bg-[#faf7ff] text-[#0f0f0f] py-16 sm:py-22 border-t border-[#ede4ff]"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6"
        >
          <div>
            <div className="flex items-center gap-4">
              <span className="font-mono-label text-[11px] tracking-[0.2em] uppercase text-[#7c3aed] font-medium">
                // 02 CURATED ARCHIVE
              </span>
              <span className="w-24 h-px bg-[#7c3aed]/25" />
            </div>
            <h2 className="mt-3 text-[38px] sm:text-[48px] lg:text-[54px] font-extrabold tracking-tight leading-[1.08] text-[#0f0f0f]">
              Selected{' '}
              <span className="font-serif-accent italic font-normal text-[#7c3aed]">
                Stories
              </span>
            </h2>
          </div>

          <div className="max-w-[430px]">
            <p className="text-[#5b5670] text-sm sm:text-[15px] leading-relaxed">
              A chronological glimpse of royal brides, quiet tears, laughter in
              the rain, and sacred heritage across Bihar.
            </p>
            <div className="mt-2.5 inline-flex items-center gap-2 text-xs font-medium text-[#7c3aed]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#7c3aed]" />
              <span>
                Click any photograph to view high-resolution editorial details
              </span>
            </div>
          </div>
        </motion.div>

        {/* Category Filter Chips */}
        <div className="mt-8 flex flex-wrap items-center gap-2.5 pb-6 border-b border-[#ede4ff]">
          {FILTER_CHIPS.map((chip) => {
            const isSelected = activeFilter === chip.label;
            return (
              <button
                key={chip.label}
                type="button"
                onClick={() => setActiveFilter(chip.label)}
                className={`rounded-full px-5 py-2 text-xs font-semibold transition-all cursor-pointer border ${
                  isSelected
                    ? 'bg-[#7c3aed] text-white border-[#7c3aed] shadow-md shadow-[#7c3aed]/20'
                    : 'bg-white text-[#5b5670] border-[#ede4ff] hover:border-[#c084fc]'
                }`}
              >
                {chip.label}
              </button>
            );
          })}
        </div>

        {/* Gallery Content */}
        {activeFilter === 'All' ? (
          <div className="mt-10">
            {/* Bento Block 1: Item 01 (left 2x2) + Items 02, 03, 04 (right) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              <div className="lg:col-span-7">
                <StoryCard
                  item={galleryItems[0]}
                  onOpen={openLightboxForItem}
                  featured
                  className="h-[440px] sm:h-[540px] lg:h-full lg:min-h-[620px]"
                />
              </div>

              <div className="lg:col-span-5 flex flex-col gap-5">
                <StoryCard
                  item={galleryItems[1]}
                  onOpen={openLightboxForItem}
                  className="aspect-[16/10]"
                />
                <div className="grid grid-cols-2 gap-5 flex-1">
                  <StoryCard
                    item={galleryItems[2]}
                    onOpen={openLightboxForItem}
                    className="aspect-[4/5]"
                  />
                  <StoryCard
                    item={galleryItems[3]}
                    onOpen={openLightboxForItem}
                    className="aspect-[4/5]"
                  />
                </div>
              </div>
            </div>

            {/* Bento Block 2: Items 05-07 (3-column tall row) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-5">
              {galleryItems.slice(4, 7).map((item) => (
                <StoryCard
                  key={item.id}
                  item={item}
                  onOpen={openLightboxForItem}
                  className="aspect-[3/4]"
                />
              ))}
            </div>

            {/* Bento Block 3: Items 08-09 (2-column wide row) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-5">
              {galleryItems.slice(7, 9).map((item) => (
                <StoryCard
                  key={item.id}
                  item={item}
                  onOpen={openLightboxForItem}
                  showSubtitle
                  className="aspect-[16/11]"
                />
              ))}
            </div>

            {/* Bento Block 4: Items 10-13 (4-column tall row) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-5">
              {galleryItems.slice(9, 13).map((item) => (
                <StoryCard
                  key={item.id}
                  item={item}
                  onOpen={openLightboxForItem}
                  className="aspect-[3/4]"
                />
              ))}
            </div>

          </div>
        ) : (
          /* Filtered 4-column Archive Grid */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-8">
            {activeItems.map((item) => (
              <StoryCard
                key={item.id}
                item={item}
                onOpen={openLightboxForItem}
                className="aspect-[3/4]"
              />
            ))}
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      <Lightbox
        items={activeItems}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </section>
  );
}
