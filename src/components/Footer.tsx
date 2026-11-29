import { ArrowUp } from 'lucide-react';
import { STUDIO_PHONE_DISPLAY, STUDIO_PHONE_RAW } from '../lib/whatsapp';

const FOOTER_LINKS = [
  { id: 'home', label: 'HOME' },
  { id: 'about', label: 'ABOUT' },
  { id: 'works', label: 'WORKS' },
  { id: 'specialities', label: 'SPECIALITIES' },
  { id: 'contact', label: 'CONTACT' },
];

const SPECIALITY_CHIPS = ['WEDDINGS', 'PORTRAIT', 'EVENTS', 'CANDID'];

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0a0414] text-white border-t border-white/[0.06] overflow-hidden">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* 4 Columns */}
        <div className="py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          <div>
            <div className="text-[13px] font-extrabold tracking-[0.14em] uppercase">
              HAPPY MOMENT{' '}
              <span className="text-[#a855f7]">PHOTOGRAPHY</span>
            </div>
            <p className="mt-3 text-sm text-white/55 leading-relaxed max-w-xs">
              Thoughtful visual storytelling turning genuine moments into
              timeless heirloom memories.
            </p>
          </div>

          <div>
            <div className="font-mono-label text-[10px] tracking-[0.18em] uppercase text-[#a78bfa]">
              LOCATION
            </div>
            <p className="mt-2.5 text-sm text-white/85 leading-relaxed">
              Kushwaha Nagar, Oliganj, Arrah, Bihar 802301
            </p>
          </div>

          <div>
            <div className="font-mono-label text-[10px] tracking-[0.18em] uppercase text-[#a78bfa]">
              CONTACT
            </div>
            <a
              href={`tel:${STUDIO_PHONE_RAW}`}
              className="mt-2.5 inline-block text-sm font-bold text-white hover:text-[#c084fc] transition-colors"
            >
              {STUDIO_PHONE_DISPLAY}
            </a>
          </div>

          <div>
            <div className="font-mono-label text-[10px] tracking-[0.18em] uppercase text-[#a78bfa]">
              SPECIALITIES
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {SPECIALITY_CHIPS.map((chip) => (
                <span
                  key={chip}
                  className="border border-[#7c3aed]/40 text-[#c4b5fd] rounded-full px-3.5 py-1 font-mono-label text-[10px] uppercase tracking-wider"
                >
                  {chip}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Divider & Nav Row */}
        <div className="border-t border-white/10 py-6 flex flex-wrap items-center justify-between gap-4">
          <nav className="flex flex-wrap items-center gap-6" aria-label="Footer Navigation">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(link.id);
                }}
                className="text-[11px] font-semibold tracking-[0.16em] uppercase text-white/55 hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={scrollToTop}
            className="border border-white/20 hover:border-white/50 text-white rounded-full px-5 py-2 text-[11px] font-bold uppercase tracking-[0.14em] inline-flex items-center gap-2 transition-colors cursor-pointer"
          >
            <span>BACK TO TOP</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Divider & Copyright Row */}
        <div className="border-t border-white/10 py-6 flex flex-wrap items-center justify-between gap-4 text-[11px] font-mono-label tracking-[0.14em] uppercase">
          <span className="text-white font-bold">
            © 2026 HAPPY MOMENT PHOTOGRAPHY
          </span>
          <span className="text-white/45">
            ALL RIGHTS RESERVED • ARRAH, BIHAR
          </span>
        </div>
      </div>

      {/* Giant Ghost Italic Serif Text Cropped at Bottom */}
      <div
        className="font-serif-accent italic text-[68px] sm:text-[130px] lg:text-[180px] leading-[0.82] text-white/[0.06] text-center select-none pointer-events-none -mb-3 sm:-mb-6"
        aria-hidden="true"
      >
        Happy Moment
      </div>
    </footer>
  );
}
