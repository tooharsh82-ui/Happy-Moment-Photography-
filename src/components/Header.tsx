import { useState, useEffect } from 'react';
import { Phone, ArrowUpRight, Menu, X } from 'lucide-react';
import {
  DEFAULT_WHATSAPP_URL,
  STUDIO_PHONE_DISPLAY,
  STUDIO_PHONE_RAW,
} from '../lib/whatsapp';

const NAV_ITEMS = [
  { id: 'home', label: 'HOME' },
  { id: 'about', label: 'ABOUT' },
  { id: 'works', label: 'WORKS' },
  { id: 'specialities', label: 'SPECIALITIES' },
  { id: 'contact', label: 'CONTACT' },
];

export function Header() {
  const [activeId, setActiveId] = useState<string>('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 32);

      const scrollPos = window.scrollY + 140;
      let current = 'home';
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollPos) {
          current = item.id;
        }
      }
      setActiveId(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const scrollToSection = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 border-b border-white/[0.06] backdrop-blur-md ${
          scrolled ? 'bg-[#0b0415]/96 shadow-lg shadow-black/30' : 'bg-[#140a24]/92'
        }`}
      >
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 h-[72px] flex items-center justify-between gap-4">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('home');
            }}
            className="flex items-center gap-2.5 shrink-0 group"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-[#7c3aed] group-hover:scale-110 transition-transform" />
            <span className="text-[12px] sm:text-[13px] font-extrabold tracking-[0.14em] uppercase text-white">
              HAPPY MOMENT{' '}
              <span className="text-[#a855f7] font-extrabold">PHOTOGRAPHY</span>
            </span>
          </a>

          {/* Center Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="Main Navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.id);
                  }}
                  className={`relative py-1 text-[11px] font-semibold tracking-[0.16em] uppercase transition-colors ${
                    isActive ? 'text-white' : 'text-white/65 hover:text-white'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#a855f7] rounded-full" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right CTA Pills */}
          <div className="hidden md:flex items-center gap-3 shrink-0">
            <a
              href={`tel:${STUDIO_PHONE_RAW}`}
              className="border border-white/15 bg-white/[0.03] hover:border-white/35 text-white/90 rounded-full px-4 py-2 text-[11px] font-semibold tracking-wider inline-flex items-center gap-2 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#a78bfa]" />
              <span>{STUDIO_PHONE_DISPLAY}</span>
            </a>

            <a
              href={DEFAULT_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-[#7c3aed] hover:bg-[#6d28d9] text-white rounded-full px-5 py-2 text-[11px] font-bold uppercase tracking-[0.14em] inline-flex items-center gap-1.5 transition-all shadow-md shadow-[#7c3aed]/25"
            >
              <span>WHATSAPP</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="lg:hidden w-10 h-10 rounded-full border border-white/15 bg-white/[0.04] flex items-center justify-center text-white hover:border-white/30 transition-colors"
            aria-label="Open navigation menu"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Mobile Full-Screen Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 bg-[#0b0415]/98 backdrop-blur-xl flex flex-col justify-between p-6 sm:p-10 lg:hidden">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#7c3aed]" />
              <span className="text-xs font-extrabold tracking-[0.14em] uppercase text-white">
                HAPPY MOMENT <span className="text-[#a855f7]">PHOTOGRAPHY</span>
              </span>
            </div>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-white"
              aria-label="Close navigation menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="flex flex-col gap-5 my-auto" aria-label="Mobile Navigation">
            {NAV_ITEMS.map((item, idx) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.id);
                  }}
                  className={`flex items-center gap-4 text-2xl font-bold tracking-[0.1em] uppercase transition-colors ${
                    isActive ? 'text-[#a78bfa]' : 'text-white/80 hover:text-white'
                  }`}
                >
                  <span className="font-mono-label text-xs text-[#7c3aed]">
                    0{idx + 1}
                  </span>
                  <span>{item.label}</span>
                </a>
              );
            })}
          </nav>

          <div className="flex flex-col gap-3 pt-6 border-t border-white/10">
            <a
              href={`tel:${STUDIO_PHONE_RAW}`}
              className="border border-white/20 rounded-full py-3.5 px-6 text-xs font-semibold tracking-wider text-white inline-flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4 text-[#a78bfa]" />
              <span>{STUDIO_PHONE_DISPLAY}</span>
            </a>
            <a
              href={DEFAULT_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#7c3aed] text-white rounded-full py-3.5 px-6 text-xs font-bold uppercase tracking-[0.14em] inline-flex items-center justify-center gap-2"
            >
              <span>WHATSAPP STUDIO</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </>
  );
}
