import { useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import {
  MessageSquare,
  Phone,
  ArrowUpRight,
  MapPin,
  Send,
  ChevronDown,
} from 'lucide-react';
import {
  buildWhatsAppUrl,
  DEFAULT_WHATSAPP_URL,
  STUDIO_PHONE_DISPLAY,
  STUDIO_PHONE_RAW,
} from '../lib/whatsapp';

const OCCASIONS = [
  'Wedding Photography',
  'Pre-Wedding Shoot',
  'Cinematic Videography',
  'Maternity & Newborn',
  'Portrait / Glamour',
  'Event / Birthday',
  'Commercial / Corporate',
  'Photo Printing',
];

const DIRECTIONS_URL =
  'https://www.google.com/maps/dir/?api=1&destination=Happy+Moment+photography%2C+HM8Q%2B99P%2C+Kushwaha+Nagar%2C+Oliganj%2C+Arrah%2C+Bihar%2C+802301&destination_place_id=ChIJp9VC5khfjTkRVPygqoZtCsA';

const MAP_EMBED_URL =
  'https://www.google.com/maps?q=Happy+Moment+Photography+HM8Q%2B99P+Oliganj+Arrah&output=embed';

export function Contact() {
  const [occasion, setOccasion] = useState(OCCASIONS[0]);
  const [name, setName] = useState('');
  const [tentativeDate, setTentativeDate] = useState('');
  const [note, setNote] = useState('');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const lines = [
      'Hello Happy Moment Photography!',
      `Occasion: ${occasion}`,
      name.trim() ? `Name: ${name.trim()}` : null,
      tentativeDate.trim() ? `Tentative Date: ${tentativeDate.trim()}` : null,
      note.trim() ? `Note: ${note.trim()}` : null,
    ].filter(Boolean);

    const url = buildWhatsAppUrl(lines.join('\n'));
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  return (
    <section
      id="contact"
      className="text-white py-20 sm:py-24 lg:py-28"
      style={{
        background:
          'linear-gradient(155deg, #0b0415 0%, #1a0a33 52%, #3b1578 100%)',
      }}
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6"
          >
            <h2 className="tracking-tight">
              <span className="block text-[38px] sm:text-[48px] lg:text-[54px] font-extrabold leading-[1.05] text-white">
                Let&apos;s Create
              </span>
              <span className="block font-serif-accent italic font-normal text-[40px] sm:text-[50px] lg:text-[56px] leading-[1.08] text-[#a78bfa] mt-1">
                Something Memorable.
              </span>
            </h2>

            <p className="mt-4 text-white/70 text-[15px] leading-relaxed max-w-md">
              Have a special moment coming up? We&apos;d love to help turn it
              into a memory you&apos;ll always have.
            </p>

            {/* Direct Studio Line Glass Card */}
            <div className="mt-7 bg-white/[0.04] border border-white/12 rounded-[24px] p-6 sm:p-7 backdrop-blur-sm">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono-label text-[10px] tracking-[0.18em] uppercase text-white/60">
                  DIRECT STUDIO LINE &amp; WHATSAPP
                </span>
                <span className="bg-[#7c3aed]/25 border border-[#a78bfa]/30 text-[#c4b5fd] rounded-full px-3.5 py-1 font-mono-label text-[10px] font-semibold uppercase tracking-wider">
                  FROM ₹30,000
                </span>
              </div>

              <div className="mt-3 text-3xl sm:text-[36px] font-extrabold tracking-tight text-white">
                {STUDIO_PHONE_DISPLAY}
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a
                  href={DEFAULT_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group bg-[#7c3aed] hover:bg-[#6d28d9] text-white rounded-full px-6 py-3 text-[11px] font-bold uppercase tracking-[0.14em] inline-flex items-center gap-2 transition-all shadow-lg shadow-[#7c3aed]/30"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>CHAT ON WHATSAPP</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                <a
                  href={`tel:${STUDIO_PHONE_RAW}`}
                  className="border border-white/20 hover:border-white/45 hover:bg-white/[0.04] text-white rounded-full px-6 py-3 text-[11px] font-bold uppercase tracking-[0.14em] inline-flex items-center gap-2 transition-all"
                >
                  <Phone className="w-3.5 h-3.5 text-[#a78bfa]" />
                  <span>CALL DIRECTLY</span>
                </a>
              </div>
            </div>

            {/* Two Small Glass Tiles */}
            <div className="mt-4 grid sm:grid-cols-2 gap-4">
              <div className="bg-white/[0.04] border border-white/12 rounded-[20px] p-5 backdrop-blur-sm">
                <div className="font-mono-label text-[10px] tracking-[0.16em] uppercase text-white/55">
                  STUDIO HOURS
                </div>
                <div className="mt-1.5 text-sm font-bold text-white">
                  Mon – Sun: 9:00 AM – 9:00 PM
                </div>
              </div>
              <div className="bg-white/[0.04] border border-white/12 rounded-[20px] p-5 backdrop-blur-sm">
                <div className="font-mono-label text-[10px] tracking-[0.16em] uppercase text-white/55">
                  ON-LOCATION
                </div>
                <div className="mt-1.5 text-sm font-bold text-white">
                  Available Across Bihar &amp; India
                </div>
              </div>
            </div>

            {/* Instant Shoot Inquiry Form Card */}
            <div className="mt-5 bg-white/[0.04] border border-white/12 rounded-[28px] p-6 sm:p-8 backdrop-blur-sm">
              <div className="inline-flex items-center gap-2 font-mono-label text-[11px] tracking-[0.18em] uppercase text-[#a78bfa]">
                <span className="w-2 h-2 rounded-full bg-[#7c3aed]" />
                <span>INSTANT SHOOT INQUIRY</span>
              </div>
              <h3 className="mt-1.5 text-2xl font-bold text-white tracking-tight">
                Plan Your Session
              </h3>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="occasion"
                    className="block text-xs font-medium text-white/75 mb-2"
                  >
                    Select Occasion
                  </label>
                  <div className="relative">
                    <select
                      id="occasion"
                      value={occasion}
                      onChange={(e) => setOccasion(e.target.value)}
                      className="w-full appearance-none bg-[#0d051a]/85 border border-white/15 rounded-xl px-4 py-3 pr-10 text-sm text-white focus:outline-none focus:border-[#7c3aed] focus:ring-2 focus:ring-[#7c3aed]/30 transition-all"
                    >
                      {OCCASIONS.map((item) => (
                        <option key={item} value={item} className="bg-[#140a24]">
                          {item}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="w-4 h-4 text-white/60 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="clientName"
                      className="block text-xs font-medium text-white/75 mb-2"
                    >
                      Your Name (Optional)
                    </label>
                    <input
                      id="clientName"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Priya Sharma"
                      className="w-full bg-[#0d051a]/85 border border-white/15 rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#7c3aed] focus:ring-2 focus:ring-[#7c3aed]/30 transition-all"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="tentativeDate"
                      className="block text-xs font-medium text-white/75 mb-2"
                    >
                      Tentative Date
                    </label>
                    <input
                      id="tentativeDate"
                      type="text"
                      value={tentativeDate}
                      onChange={(e) => setTentativeDate(e.target.value)}
                      placeholder="e.g. Nov 2026"
                      className="w-full bg-[#0d051a]/85 border border-white/15 rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#7c3aed] focus:ring-2 focus:ring-[#7c3aed]/30 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inquiryNote"
                    className="block text-xs font-medium text-white/75 mb-2"
                  >
                    Short Note or Questions
                  </label>
                  <input
                    id="inquiryNote"
                    type="text"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="e.g. Looking for 2-day wedding & candid coverage in Arrah"
                    className="w-full bg-[#0d051a]/85 border border-white/15 rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#7c3aed] focus:ring-2 focus:ring-[#7c3aed]/30 transition-all"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#7c3aed] hover:bg-[#6d28d9] text-white rounded-full py-3.5 px-6 text-xs font-bold uppercase tracking-[0.16em] inline-flex items-center justify-center gap-2.5 shadow-lg shadow-[#7c3aed]/30 transition-all cursor-pointer mt-2"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>SEND INQUIRY VIA WHATSAPP</span>
                </button>
              </form>
            </div>
          </motion.div>

          {/* Right Column - Studio Location & Map */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-6"
          >
            <div className="bg-white/[0.03] border border-white/10 rounded-[28px] p-6 sm:p-8 backdrop-blur-sm">
              <div className="inline-flex items-center gap-2 font-mono-label text-[11px] tracking-[0.18em] uppercase text-[#a78bfa]">
                <span className="w-2 h-2 rounded-full bg-[#7c3aed]" />
                <span>// STUDIO LOCATION</span>
              </div>

              <h3 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                Find{' '}
                <span className="font-serif-accent italic font-normal text-[#a78bfa]">
                  Us
                </span>
              </h3>

              {/* Address Card */}
              <div className="mt-6 bg-[#110722]/90 border border-white/10 rounded-[24px] p-6">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-full bg-[#7c3aed] text-white flex items-center justify-center shrink-0 shadow-lg shadow-[#7c3aed]/30">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-mono-label text-[11px] text-[#a78bfa]">
                      Plus Code: HM8Q+99P
                    </div>
                    <div className="mt-1 text-lg font-bold text-white">
                      Happy Moment Photography
                    </div>
                    <p className="mt-1 text-sm text-white/70 leading-relaxed">
                      Kushwaha Nagar, Oliganj,
                      <br />
                      Arrah, Bihar, 802301, India
                    </p>
                  </div>
                </div>

                <div className="border-t border-white/10 my-5" />

                <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
                  <span className="text-white/55">
                    Landmark: Near Oliganj Central
                  </span>
                  <a
                    href={DIRECTIONS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white font-bold inline-flex items-center gap-1.5 hover:text-[#c084fc] transition-colors"
                  >
                    <span>Get Directions</span>
                    <Send className="w-3.5 h-3.5 text-[#a78bfa]" />
                  </a>
                </div>
              </div>

              {/* Rounded Map Embed */}
              <div className="mt-5 relative rounded-[24px] overflow-hidden border border-white/15 h-[290px] sm:h-[330px] bg-[#140a24]">
                <iframe
                  title="Happy Moment Photography Studio Map - Arrah, Bihar"
                  src={MAP_EMBED_URL}
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
                <div className="absolute bottom-3 left-3 bg-[#140a24]/95 border border-white/15 text-white rounded-full px-3.5 py-1.5 text-xs font-medium inline-flex items-center gap-2 shadow-lg pointer-events-none">
                  <span className="w-2 h-2 rounded-full bg-[#7c3aed]" />
                  <span>Arrah, Bihar 802301</span>
                </div>
              </div>

              <div className="mt-3.5 flex justify-end">
                <a
                  href={DIRECTIONS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-white/75 hover:text-white underline underline-offset-4 inline-flex items-center gap-1 transition-colors"
                >
                  <span>Open full screen in Google Maps</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
