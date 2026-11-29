import { MessageSquare } from 'lucide-react';
import { DEFAULT_WHATSAPP_URL } from '../lib/whatsapp';

export function WhatsAppFloat() {
  return (
    <a
      href={DEFAULT_WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Happy Moment Photography on WhatsApp Studio"
      className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 bg-[#0f0f0f]/95 hover:bg-[#1a0a33] border border-white/15 hover:border-[#7c3aed]/70 text-white rounded-full px-4 py-2.5 sm:px-5 sm:py-3 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.14em] inline-flex items-center gap-2 shadow-2xl shadow-black/60 backdrop-blur-md transition-all"
    >
      <span className="w-2 h-2 rounded-full bg-[#7c3aed] shrink-0" />
      <MessageSquare className="w-3.5 h-3.5 text-white shrink-0" />
      <span>WHATSAPP STUDIO</span>
    </a>
  );
}
