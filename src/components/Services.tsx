import { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { Award, ArrowUpRight, Plus, Minus } from 'lucide-react';
import {
  servicesList,
  SERVICE_FILTERS,
  type ServiceFilterGroup,
} from '../data/services';
import { buildWhatsAppUrl, CUSTOM_COVERAGE_WHATSAPP_URL } from '../lib/whatsapp';

const INITIAL_VISIBLE_COUNT = 3;

export function Services() {
  const [activeFilter, setActiveFilter] = useState<ServiceFilterGroup>('All (26)');
  const [showAll, setShowAll] = useState(false);

  const filteredServices = useMemo(() => {
    if (activeFilter === 'All (26)') return servicesList;
    return servicesList.filter((s) => s.filterGroup === activeFilter);
  }, [activeFilter]);

  const visibleServices = useMemo(() => {
    if (showAll) return filteredServices;
    return filteredServices.slice(0, INITIAL_VISIBLE_COUNT);
  }, [filteredServices, showAll]);

  const hasMore = filteredServices.length > INITIAL_VISIBLE_COUNT;

  const handleFilterChange = (filter: ServiceFilterGroup) => {
    setActiveFilter(filter);
  };

  return (
    <section
      id="specialities"
      className="bg-[#faf7ff] text-[#0f0f0f] py-20 sm:py-24 border-t border-[#ede4ff]"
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
                // 03 SERVICES &amp; SPECIALITIES
              </span>
              <span className="w-24 h-px bg-[#7c3aed]/25" />
            </div>
            <h2 className="mt-3 text-[38px] sm:text-[48px] lg:text-[54px] font-extrabold tracking-tight leading-[1.08] text-[#0f0f0f]">
              Our Craft &amp;{' '}
              <span className="font-serif-accent italic font-normal text-[#7c3aed]">
                Specialities
              </span>
            </h2>
          </div>

          <div className="max-w-[440px]">
            <p className="text-[#5b5670] text-sm sm:text-[15px] leading-relaxed">
              Covering every chapter of life&apos;s celebrations with dedicated
              lenscraft, refined aesthetic sensitivity, and high-fidelity
              archival output.
            </p>
            <div className="mt-4 inline-flex items-center gap-2.5 bg-white border border-[#ede4ff] rounded-full px-5 py-2.5 text-xs font-semibold text-[#0f0f0f] shadow-sm">
              <Award className="w-4 h-4 text-[#7c3aed] shrink-0" />
              <span>Tailored Wedding Cinema starting from ₹30,000</span>
            </div>
          </div>
        </motion.div>

        {/* Filter Pills */}
        <div className="mt-9 pb-6 border-b border-[#ede4ff] flex flex-wrap items-center gap-2.5">
          {SERVICE_FILTERS.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => handleFilterChange(filter)}
                className={`rounded-full px-5 py-2.5 text-xs font-semibold transition-all cursor-pointer border ${
                  isActive
                    ? 'bg-[#7c3aed] text-white border-[#7c3aed] shadow-md shadow-[#7c3aed]/20'
                    : 'bg-white text-[#5b5670] border-[#ede4ff] hover:border-[#c084fc] hover:text-[#0f0f0f]'
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {/* Service Cards Grid (3 columns when previewing 3 cards, 4 columns when expanded) */}
        <div
          className={`mt-8 grid grid-cols-1 gap-5 ${
            !showAll && visibleServices.length <= 3
              ? 'md:grid-cols-3'
              : 'sm:grid-cols-2 lg:grid-cols-4'
          }`}
        >
          {visibleServices.map((service) => {
            const whatsappUrl = buildWhatsAppUrl(
              `Hello Happy Moment Photography! I would like to inquire about "${service.title}" (#${service.number}). Please share availability and packages.`
            );

            return (
              <a
                key={service.number}
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-white border border-[#ede4ff] rounded-[24px] p-6 shadow-[0_6px_24px_rgba(124,58,237,0.04)] hover:-translate-y-1 hover:shadow-[0_14px_32px_rgba(124,58,237,0.09)] hover:border-[#d8c4ff] transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-label text-xs font-semibold text-[#7c3aed]">
                      {service.number}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono-label text-[10px] uppercase tracking-[0.14em] text-[#5b5670]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#7c3aed]" />
                      {service.category}
                    </span>
                  </div>

                  <h3 className="mt-4 text-[17px] font-bold text-[#0f0f0f] tracking-tight group-hover:text-[#7c3aed] transition-colors">
                    {service.title}
                  </h3>

                  <p className="mt-2 text-[13px] text-[#5b5670] leading-relaxed line-clamp-2">
                    {service.description}
                  </p>
                </div>

                <div>
                  <div className="border-t border-[#f3ebff] my-5" />
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#3f3a52]">
                      Inquire via WhatsApp
                    </span>
                    <span className="w-9 h-9 rounded-full bg-[#f5f0ff] text-[#7c3aed] flex items-center justify-center group-hover:bg-[#7c3aed] group-hover:text-white transition-colors">
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:rotate-12" />
                    </span>
                  </div>
                </div>
              </a>
            );
          })}
        </div>

        {/* View More / Fewer Plus Toggle Button */}
        {hasMore && (
          <div className="mt-10 flex flex-col items-center text-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="bg-[#0f0f0f] hover:bg-black text-white rounded-full px-8 py-4 text-[11px] font-bold uppercase tracking-[0.15em] inline-flex items-center gap-3 shadow-lg hover:-translate-y-0.5 transition-all cursor-pointer"
            >
              <span>
                {showAll
                  ? 'SHOW FEWER SPECIALITIES'
                  : `VIEW MORE SPECIALITIES (${filteredServices.length - INITIAL_VISIBLE_COUNT} MORE)`}
              </span>
              {showAll ? (
                <Minus className="w-4 h-4 text-[#a78bfa]" />
              ) : (
                <Plus className="w-4 h-4 text-[#a78bfa]" />
              )}
            </button>

            <p className="mt-3 font-mono-label text-[10px] tracking-[0.2em] uppercase text-[#5b5670]">
              {showAll
                ? `SHOWING ALL ${filteredServices.length} SPECIALITIES`
                : `COMPLETE ${filteredServices.length}-SPECIALITY STUDIO CATALOGUE`}
            </p>
          </div>
        )}

        {/* Bottom Custom Coverage CTA */}
        <div className="mt-12 text-center text-sm text-[#5b5670]">
          Need custom coverage combining multiple ceremonies or days?{' '}
          <a
            href={CUSTOM_COVERAGE_WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#7c3aed] font-semibold underline underline-offset-4 hover:text-[#6d28d9] transition-colors"
          >
            Chat directly with our lead photographer on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
