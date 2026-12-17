import { motion } from 'framer-motion';
import { Maximize2, IndianRupee, Check, ArrowUpRight, Eye } from 'lucide-react';
import { RESIDENCES } from '../data/projectData';

export default function ResidencesSection({ onViewDetails, onEnquireResidence }) {
  return (
    <section id="residences" className="py-20 lg:py-28 bg-[#F3EFE8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-14">
          <p className="text-xs uppercase tracking-[0.22em] text-[#9E7B4F] font-semibold mb-3">
            Residential Configurations
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#1C1B19]">
            Thoughtfully Planned Homes
          </h2>
          <p className="text-sm sm:text-base text-[#6B655D] mt-3 leading-relaxed">
            Choose between spacious 2 BHK and 3 BHK residences. Indicative placeholders are shown
            below pending final unit-level release.
          </p>
        </div>

        {/* Cards */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-10">
          {RESIDENCES.map((res, index) => (
            <motion.article
              key={res.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-[#FAF8F5] border border-[#E7E1D6] rounded-sm overflow-hidden shadow-xs hover:shadow-md transition-shadow flex flex-col"
            >
              {/* Image */}
              <div className="relative aspect-[16/10] overflow-hidden bg-[#E7E1D6]">
                <img
                  src={res.image}
                  alt={res.name}
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute top-4 left-4 bg-[#1C1B19]/85 backdrop-blur-xs text-[#F3EFE8] text-[10px] uppercase tracking-[0.18em] px-3 py-1.5 rounded-sm">
                  {res.badge}
                </div>
              </div>

              {/* Content */}
              <div className="p-6 sm:p-8 flex-1 flex flex-col">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E7E1D6] pb-4">
                  <div>
                    <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1B19]">
                      {res.name}
                    </h3>
                    <p className="text-xs text-[#9E7B4F] uppercase tracking-[0.14em] mt-1 font-medium">
                      {res.configuration}
                    </p>
                  </div>
                </div>

                {/* Placeholders */}
                <div className="grid sm:grid-cols-2 gap-3 my-5">
                  <div className="bg-[#F3EFE8] border border-[#E7E1D6] p-3.5 rounded-sm">
                    <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-[#6B655D]">
                      <Maximize2 className="w-3.5 h-3.5 text-[#9E7B4F]" />
                      <span>Area</span>
                    </div>
                    <p className="text-xs sm:text-sm font-semibold text-[#1C1B19] mt-1">
                      {res.areaPlaceholder}
                    </p>
                  </div>

                  <div className="bg-[#F3EFE8] border border-[#E7E1D6] p-3.5 rounded-sm">
                    <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-[#6B655D]">
                      <IndianRupee className="w-3.5 h-3.5 text-[#9E7B4F]" />
                      <span>Pricing</span>
                    </div>
                    <p className="text-xs sm:text-sm font-semibold text-[#1C1B19] mt-1">
                      {res.pricePlaceholder}
                    </p>
                  </div>
                </div>

                <p className="text-sm text-[#6B655D] leading-relaxed mb-5">{res.summary}</p>

                <ul className="space-y-2 mb-7">
                  {res.highlights.map((hl) => (
                    <li key={hl} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#33302C]">
                      <Check className="w-4 h-4 text-[#9E7B4F] shrink-0 mt-0.5" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>

                {/* Actions */}
                <div className="mt-auto pt-4 border-t border-[#E7E1D6] grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => onViewDetails(res)}
                    className="inline-flex items-center justify-center gap-2 border border-[#1C1B19]/25 hover:border-[#1C1B19] text-[#1C1B19] text-xs uppercase tracking-[0.14em] font-medium py-3.5 px-4 rounded-sm transition-colors cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5 text-[#9E7B4F]" />
                    <span>View Details</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onEnquireResidence(res.id === '2bhk' ? '2 BHK' : '3 BHK')}
                    className="inline-flex items-center justify-center gap-2 bg-[#9E7B4F] hover:bg-[#7F603A] text-white text-xs uppercase tracking-[0.14em] font-medium py-3.5 px-4 rounded-sm transition-colors cursor-pointer"
                  >
                    <span>Enquire Now</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
