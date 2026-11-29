import { motion } from 'motion/react';
import { Sparkles, Eye, Award, ArrowUpRight } from 'lucide-react';
import { siteImages } from '../data/siteImages';
import { CONSULTATION_WHATSAPP_URL } from '../lib/whatsapp';
import { SafeImage } from './SafeImage';

const FEATURES = [
  {
    icon: Sparkles,
    title: 'Artistic Vision',
    text: 'Refined framing, natural light mastery, and warm balanced color palettes.',
  },
  {
    icon: Eye,
    title: 'Observational Stealth',
    text: 'Non-disruptive coverage allowing genuine emotions to breathe naturally.',
  },
  {
    icon: Award,
    title: 'Master Archival Prints',
    text: 'Museum-grade pigment layflat albums created to be touched and treasured for decades.',
  },
];

export function About() {
  return (
    <section
      id="about"
      className="bg-[#faf7ff] text-[#0f0f0f] py-20 sm:py-24 lg:py-28"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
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
                // 01 STORY &amp; VISION
              </span>
              <span className="w-24 h-px bg-[#7c3aed]/25" />
            </div>
            <h2 className="mt-4 tracking-tight">
              <span className="block text-[38px] sm:text-[48px] lg:text-[54px] font-extrabold leading-[1.06] text-[#0f0f0f]">
                Preserving
              </span>
              <span className="block font-serif-accent italic font-normal text-[40px] sm:text-[50px] lg:text-[56px] leading-[1.06] text-[#7c3aed]">
                The Sacred &amp; Real
              </span>
            </h2>
          </div>

          <p className="text-[#5b5670] text-sm sm:text-[15px] leading-relaxed max-w-[380px] lg:text-left">
            Founded on the belief that wedding memories should feel as vivid
            thirty years later as they felt in the split-second they occurred.
          </p>
        </motion.div>

        {/* Two-column Body */}
        <div className="mt-12 lg:mt-14 grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <p className="text-[#1a1625] text-lg sm:text-[20px] leading-[1.6] font-normal">
              At <strong className="font-bold text-[#0f0f0f]">Happy Moment Photography</strong>,
              our studio in Kushwaha Nagar, Oliganj, Arrah is built on quiet
              observation rather than stage direction. We believe the true
              spirit of an Indian wedding lives in the unscripted pauses—the
              quiet tear during the Kanyadaan, the grandfather&apos;s gentle
              hand on the groom&apos;s shoulder, and the sheer jubilation of the
              Baraat.
            </p>

            <p className="mt-5 text-[#5b5670] text-[15px] leading-[1.7]">
              With every assignment, our dual-cinematographer crew brings
              fine-art sensibilities, cinema-grade optics, and respectful
              cultural understanding to document your family&apos;s heirloom
              milestones.
            </p>

            {/* Three Feature Cards */}
            <div className="mt-8 grid sm:grid-cols-3 gap-4">
              {FEATURES.map((feat) => {
                const Icon = feat.icon;
                return (
                  <div
                    key={feat.title}
                    className="bg-white border border-[#ede4ff] rounded-[24px] p-5 shadow-[0_8px_28px_rgba(124,58,237,0.04)] hover:-translate-y-1 hover:shadow-[0_14px_34px_rgba(124,58,237,0.08)] transition-all duration-300"
                  >
                    <div className="w-10 h-10 rounded-full bg-[#f3ebff] text-[#7c3aed] flex items-center justify-center mb-4">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="text-[15px] font-bold text-[#0f0f0f]">
                      {feat.title}
                    </h3>
                    <p className="mt-2 text-xs text-[#5b5670] leading-relaxed">
                      {feat.text}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Black Studio Promise Card */}
            <div className="mt-6 bg-[#0f0f0f] text-white rounded-[24px] p-7 sm:p-8 shadow-xl">
              <div className="font-mono-label text-[11px] tracking-[0.2em] uppercase text-[#a78bfa]">
                ✦ THE STUDIO PROMISE
              </div>
              <blockquote className="mt-3 font-serif-accent italic text-xl sm:text-[24px] leading-[1.4] text-white/95">
                &ldquo;We don&apos;t simply take pictures of how you look; we
                create photographs of how the day felt.&rdquo;
              </blockquote>
              <div className="mt-4 font-mono-label text-xs text-white/50">
                — Happy Moment Photography, Arrah, Bihar
              </div>
            </div>
          </motion.div>

          {/* Right Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.14 }}
            className="lg:col-span-5"
          >
            <div className="relative pb-10 sm:pl-4">
              {/* Tall Portrait Frame */}
              <div className="relative rounded-[28px] overflow-hidden bg-white border border-[#ede4ff] shadow-[0_18px_50px_rgba(124,58,237,0.1)] aspect-[4/5]">
                <SafeImage
                  src={siteImages.aboutMain.src}
                  alt={siteImages.aboutMain.alt}
                  className="w-full h-full object-cover"
                />
                {/* Decorative vertical BOUNDLESS label on left edge */}
                <div
                  className="absolute left-2.5 top-1/2 -translate-y-1/2 z-10 pointer-events-none select-none bg-white/75 backdrop-blur-xs px-1 py-3 rounded-full"
                  aria-hidden="true"
                >
                  <span
                    className="font-serif-accent text-lg sm:text-xl tracking-[0.18em] font-semibold text-[#7f1d1d] block"
                    style={{
                      writingMode: 'vertical-rl',
                      transform: 'rotate(180deg)',
                    }}
                  >
                    BOUNDLESS
                  </span>
                </div>
              </div>

              {/* Floating White Rounded Card overlapping bottom-left */}
              <div className="absolute bottom-2 left-0 sm:-left-4 w-[180px] sm:w-[215px] bg-white rounded-[24px] p-2.5 shadow-2xl border border-[#ede4ff] z-10">
                <div className="relative rounded-[18px] overflow-hidden aspect-[4/5] bg-[#1a0a33]">
                  <SafeImage
                    src={siteImages.aboutCollage.src}
                    alt={siteImages.aboutCollage.alt}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/85 via-black/35 to-transparent pointer-events-none" />
                  <div className="absolute bottom-3 left-3 right-3">
                    <div className="font-mono-label text-[9px] uppercase tracking-[0.18em] text-[#c084fc]">
                      CINEMATIC
                    </div>
                    <div className="font-serif-accent text-white text-sm sm:text-base font-medium leading-tight">
                      Arrah Traditions
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Consultation Link Below */}
            <div className="mt-4 flex justify-end">
              <a
                href={CONSULTATION_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group font-mono-label text-[11px] font-semibold tracking-[0.14em] uppercase text-[#7c3aed] hover:text-[#6d28d9] inline-flex items-center gap-1.5 transition-colors"
              >
                <span>SCHEDULE AN IN-PERSON CONSULTATION IN ARRAH</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
