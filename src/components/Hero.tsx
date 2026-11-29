import { motion } from 'motion/react';
import { Award, ArrowUpRight, Eye, Star } from 'lucide-react';
import { siteImages } from '../data/siteImages';
import { DEFAULT_WHATSAPP_URL } from '../lib/whatsapp';
import { SafeImage } from './SafeImage';

export function Hero() {
  const ticks = Array.from({ length: 56 });

  const scrollToWorks = () => {
    const el = document.getElementById('works');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-[104px] sm:pt-[118px] pb-8 text-white"
      style={{
        background:
          'linear-gradient(155deg, #0b0415 0%, #1a0a33 46%, #4c1d95 86%, #5b21b6 100%)',
      }}
    >
      {/* Far-left vertical rotated studio label */}
      <div className="hidden xl:flex flex-col items-center gap-5 absolute left-5 top-1/2 -translate-y-1/2 z-10 select-none pointer-events-none">
        <span className="w-px h-14 bg-white/15" />
        <span
          className="font-mono-label text-[10px] tracking-[0.34em] uppercase text-white/40 whitespace-nowrap"
          style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
        >
          PHOTOGRAPHY • ARRAH, BIHAR
        </span>
        <span className="w-px h-14 bg-white/15" />
      </div>

      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="lg:col-span-6 xl:pl-4"
          >
            {/* Top Pill */}
            <div className="inline-flex items-center gap-2.5 border border-white/15 bg-white/[0.04] rounded-full px-4 py-1.5 backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-[#8b5cf6]" />
              <span className="font-mono-label text-[10px] tracking-[0.2em] uppercase text-white/85">
                LUXURY WEDDING &amp; PORTRAIT ATELIER • BIHAR
              </span>
            </div>

            {/* Headline */}
            <h1 className="mt-7 tracking-[-0.03em]">
              <span className="block text-[46px] sm:text-[62px] lg:text-[72px] font-extrabold leading-[0.98] text-white">
                Capturing
              </span>
              <span className="block text-[46px] sm:text-[62px] lg:text-[72px] font-extrabold leading-[0.98] text-white">
                stories
              </span>
              <span className="block font-serif-accent italic font-normal text-[40px] sm:text-[54px] lg:text-[64px] leading-[1.05] text-[#a78bfa] mt-1">
                that last a lifetime
              </span>
            </h1>

            {/* Subtitle */}
            <p className="mt-5 text-[15px] sm:text-base text-white/75 leading-relaxed max-w-[500px]">
              Thoughtful photography turning genuine celebrations into timeless
              heirloom cinema. Based in Kushwaha Nagar, Oliganj, Arrah, Bihar.
            </p>

            {/* Glass Feature Card */}
            <div className="mt-6 bg-white/[0.04] border border-white/12 rounded-[20px] p-4 sm:p-5 flex items-start gap-4 max-w-[510px] backdrop-blur-sm">
              <div className="w-10 h-10 rounded-full bg-[#7c3aed]/25 border border-[#a78bfa]/30 flex items-center justify-center shrink-0 mt-0.5">
                <Award className="w-4 h-4 text-[#c084fc]" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-bold text-white">
                    Signature Collections from ₹30,000
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#c084fc]">
                    <Star className="w-3.5 h-3.5 fill-[#c084fc] text-[#c084fc]" />
                    4.9 Star
                  </span>
                </div>
                <p className="text-xs text-white/65 mt-1 leading-relaxed">
                  Full-day dual cinematographer coverage, calibrated color
                  chemistry &amp; archival albums.
                </p>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <a
                href={DEFAULT_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-[#7c3aed] hover:bg-[#6d28d9] text-white rounded-full px-7 py-3.5 text-[11px] sm:text-xs font-bold uppercase tracking-[0.14em] inline-flex items-center gap-2 transition-all shadow-lg shadow-[#7c3aed]/35"
              >
                <span>CHAT ON WHATSAPP</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <button
                type="button"
                onClick={scrollToWorks}
                className="border border-white/25 hover:border-white/55 hover:bg-white/[0.05] text-white rounded-full px-7 py-3.5 text-[11px] sm:text-xs font-bold uppercase tracking-[0.14em] transition-all cursor-pointer"
              >
                VIEW SELECTED WORKS
              </button>
            </div>

            {/* Stats Row */}
            <div className="mt-10 pt-6 border-t border-white/12 grid grid-cols-3 gap-4 sm:gap-6 max-w-[500px]">
              <div>
                <div className="font-mono-label text-[10px] tracking-[0.18em] uppercase text-[#a78bfa]">
                  STORIES
                </div>
                <div className="text-sm sm:text-base font-bold text-white mt-1 leading-snug">
                  1,200+
                  <br />
                  Documented
                </div>
              </div>
              <div>
                <div className="font-mono-label text-[10px] tracking-[0.18em] uppercase text-[#a78bfa]">
                  STUDIO
                </div>
                <div className="text-sm sm:text-base font-bold text-white mt-1">
                  Arrah, Bihar
                </div>
              </div>
              <div>
                <div className="font-mono-label text-[10px] tracking-[0.18em] uppercase text-[#a78bfa]">
                  SINCE
                </div>
                <div className="text-sm sm:text-base font-bold text-white mt-1">
                  2021
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column - Dual Layered Photos */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.12, ease: 'easeOut' }}
            className="lg:col-span-6 relative pb-8 sm:pb-10"
          >
            <div className="relative max-w-[540px] mx-auto lg:ml-auto">
              {/* Main Tall Rounded Photo */}
              <div className="relative rounded-[28px] overflow-hidden border border-white/15 shadow-2xl aspect-[4/5] bg-[#1a0a33]">
                <SafeImage
                  src={siteImages.heroMain.src}
                  alt={siteImages.heroMain.alt}
                  loading="eager"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/75 via-black/25 to-transparent pointer-events-none" />
                <div className="absolute bottom-5 left-6">
                  <span className="font-mono-label text-[11px] tracking-[0.25em] uppercase text-white/90">
                    SIGNATURE EDIT
                  </span>
                </div>
              </div>

              {/* Overlapping Smaller Rounded Card at Bottom-Right */}
              <div className="absolute -bottom-6 right-2 sm:-right-4 w-[165px] sm:w-[205px] aspect-[4/5] rounded-[22px] overflow-hidden border-2 border-white/25 shadow-2xl bg-[#140a24]">
                <SafeImage
                  src={siteImages.heroSecondary.src}
                  alt={siteImages.heroSecondary.alt}
                  loading="eager"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/85 via-black/35 to-transparent pointer-events-none" />
                <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                  <span className="text-xs sm:text-sm font-bold text-white">
                    Wedding
                  </span>
                  <span className="font-mono-label text-[9px] uppercase tracking-wider border border-white/35 rounded-full px-2.5 py-0.5 text-white/90">
                    CINEMA
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Tick-Mark Ruler & Ghost PHOTO Text */}
        <div className="mt-14 pt-5">
          {/* Tick-mark ruler line */}
          <div
            className="flex items-center justify-between w-full overflow-hidden py-2"
            aria-hidden="true"
          >
            {ticks.map((_, index) => (
              <span
                key={index}
                className="w-px h-2.5 bg-white/25 shrink-0"
              />
            ))}
          </div>

          <div className="mt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div
              className="text-[76px] sm:text-[132px] lg:text-[175px] font-extrabold leading-[0.88] tracking-tight text-white/[0.12] select-none pointer-events-none"
              aria-hidden="true"
            >
              PHOTO
            </div>

            <div className="sm:pb-3 self-start sm:self-center">
              <button
                type="button"
                onClick={scrollToWorks}
                className="group bg-[#0f0f0f] hover:bg-black text-white border border-white/10 rounded-full px-7 py-3.5 text-[11px] font-bold uppercase tracking-[0.16em] inline-flex items-center gap-2.5 shadow-xl transition-all cursor-pointer"
              >
                <Eye className="w-4 h-4 text-[#a78bfa]" />
                <span>VIEW PORTFOLIO</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
