import { motion } from 'motion/react';
import { Star, Quote, ArrowUpRight } from 'lucide-react';
import { reviewsList, GOOGLE_REVIEWS_URL } from '../data/reviews';

export function Reviews() {
  const duplicatedReviews = [...reviewsList, ...reviewsList];

  return (
    <section className="bg-[#faf7ff] text-[#0f0f0f] py-20 sm:py-24 border-t border-[#ede4ff] overflow-hidden">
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
                // 04 CLIENT WORDS
              </span>
              <span className="w-24 h-px bg-[#7c3aed]/25" />
            </div>
            <h2 className="mt-3 text-[38px] sm:text-[48px] lg:text-[54px] font-extrabold tracking-tight leading-[1.08] text-[#0f0f0f]">
              Loved by{' '}
              <span className="font-serif-accent italic font-normal text-[#7c3aed]">
                Arrah
              </span>
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="inline-flex items-center gap-3 bg-white border border-[#ede4ff] rounded-full px-5 py-2.5 shadow-sm">
              <div className="flex items-center gap-0.5" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star
                    key={idx}
                    className="w-3.5 h-3.5 fill-[#7c3aed] text-[#7c3aed]"
                  />
                ))}
              </div>
              <span className="text-xs font-semibold text-[#0f0f0f]">
                4.9 / 5 · Based on 26+ Google reviews
              </span>
            </div>

            <a
              href={GOOGLE_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-[#0f0f0f] hover:bg-black text-white rounded-full px-6 py-3 text-[11px] font-bold uppercase tracking-[0.14em] inline-flex items-center gap-2 transition-all self-start sm:self-auto"
            >
              <span>Read all reviews on Google</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </motion.div>
      </div>

      {/* Auto-Scrolling Horizontal Marquee of Review Cards */}
      <div className="mt-12 relative">
        <div className="animate-marquee gap-5 px-4">
          {duplicatedReviews.map((review, index) => (
            <article
              key={`${review.name}-${index}`}
              className="bg-white border border-[#ede4ff] rounded-[24px] p-6 shadow-[0_6px_24px_rgba(124,58,237,0.04)] w-[300px] sm:w-[340px] shrink-0 flex flex-col justify-between hover:-translate-y-1 transition-transform duration-300"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#f3ebff] text-[#7c3aed] flex items-center justify-center">
                    <Quote className="w-4 h-4" />
                  </div>
                  <div className="flex items-center gap-0.5" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="w-3.5 h-3.5 fill-[#7c3aed] text-[#7c3aed]"
                      />
                    ))}
                  </div>
                </div>

                <p className="mt-4 text-[15px] text-[#1a1625] leading-relaxed font-medium">
                  &ldquo;{review.text}&rdquo;
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#f3ebff] flex items-center justify-between gap-2">
                <span className="text-sm font-bold text-[#0f0f0f] truncate">
                  {review.name}
                </span>
                <span className="font-mono-label text-[11px] text-[#5b5670] shrink-0">
                  {review.date}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
