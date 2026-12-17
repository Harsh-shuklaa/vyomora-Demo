import { motion } from 'framer-motion';
import { MapPin, Compass, CalendarCheck, Briefcase, Route, Building, TrendingUp } from 'lucide-react';
import { LOCATION_ADVANTAGES } from '../data/projectData';

const CARD_ICONS = [Briefcase, Route, Building, TrendingUp];

export default function LocationSection({ onSiteVisitClick }) {
  return (
    <section id="location" className="py-20 lg:py-28 bg-[#F3EFE8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.22em] text-[#9E7B4F] font-semibold mb-3">
              Location Advantages
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#1C1B19]">
              Hinjawadi, Pune — Growth &amp; Connectivity
            </h2>
            <p className="text-sm sm:text-base text-[#6B655D] mt-3 leading-relaxed">
              Positioned in West Pune’s premier technology and residential corridor. Map
              illustration below is a schematic placeholder; exact site coordinates are shared on
              enquiry.
            </p>
          </div>

          <button
            type="button"
            onClick={onSiteVisitClick}
            className="inline-flex items-center gap-2 bg-[#1C1B19] hover:bg-[#33302C] text-white text-xs uppercase tracking-[0.16em] font-medium px-6 py-3.5 rounded-sm transition-colors cursor-pointer self-start lg:self-auto"
          >
            <CalendarCheck className="w-4 h-4 text-[#C6A97E]" />
            <span>Book a Site Visit</span>
          </button>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          {/* Bespoke Schematic Map Placeholder */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 bg-[#FAF8F5] border border-[#E7E1D6] rounded-sm p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden"
          >
            <div className="flex items-center justify-between mb-4 relative z-10">
              <div className="flex items-center gap-2">
                <Compass className="w-4 h-4 text-[#9E7B4F]" />
                <span className="text-xs uppercase tracking-[0.16em] font-semibold text-[#1C1B19]">
                  Hinjawadi Micro-Market Map (Schematic)
                </span>
              </div>
              <span className="text-[10px] uppercase tracking-wider px-2.5 py-1 bg-[#F3EFE8] border border-[#E7E1D6] text-[#6B655D] rounded-sm">
                Map Placeholder
              </span>
            </div>

            {/* Architectural SVG Schematic */}
            <div className="relative flex-1 min-h-[280px] sm:min-h-[340px] bg-[#F3EFE8]/70 border border-[#E7E1D6] rounded-sm overflow-hidden flex items-center justify-center">
              <svg
                viewBox="0 0 600 400"
                className="w-full h-full"
                role="img"
                aria-label="Schematic location map of Hinjawadi, Pune"
              >
                {/* Subtle Grid */}
                <defs>
                  <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path
                      d="M 40 0 L 0 0 0 40"
                      fill="none"
                      stroke="#E7E1D6"
                      strokeWidth="1"
                    />
                  </pattern>
                </defs>
                <rect width="600" height="400" fill="url(#grid)" />

                {/* Schematic Arterial Roads */}
                <path
                  d="M 40 80 Q 220 120 560 70"
                  fill="none"
                  stroke="#D5CBBF"
                  strokeWidth="10"
                  strokeLinecap="round"
                />
                <path
                  d="M 120 360 Q 260 220 480 40"
                  fill="none"
                  stroke="#DFD6C9"
                  strokeWidth="7"
                  strokeLinecap="round"
                />
                <path
                  d="M 70 250 Q 320 260 540 290"
                  fill="none"
                  stroke="#E7E1D6"
                  strokeWidth="6"
                  strokeDasharray="8 6"
                />

                {/* Corridor Labels (No invented distances or times) */}
                <g fontFamily="Plus Jakarta Sans, sans-serif" fontSize="11" fill="#6B655D">
                  <rect x="64" y="42" width="178" height="26" rx="3" fill="#FAF8F5" stroke="#E7E1D6" />
                  <text x="153" y="59" textAnchor="middle" fontWeight="600">
                    Mumbai–Pune Expressway Corridor
                  </text>

                  <rect x="370" y="122" width="150" height="26" rx="3" fill="#FAF8F5" stroke="#E7E1D6" />
                  <text x="445" y="139" textAnchor="middle" fontWeight="600">
                    Hinjawadi IT Park Zone
                  </text>

                  <rect x="78" y="294" width="164" height="26" rx="3" fill="#FAF8F5" stroke="#E7E1D6" />
                  <text x="160" y="311" textAnchor="middle" fontWeight="600">
                    West Pune Social &amp; Retail
                  </text>

                  <rect x="355" y="316" width="162" height="26" rx="3" fill="#FAF8F5" stroke="#E7E1D6" />
                  <text x="436" y="333" textAnchor="middle" fontWeight="600">
                    Wakad / Baner Arterial Link
                  </text>
                </g>

                {/* Vyomora Pin */}
                <g transform="translate(290, 195)">
                  <circle cx="0" cy="0" r="38" fill="#9E7B4F" fillOpacity="0.14" />
                  <circle cx="0" cy="0" r="22" fill="#9E7B4F" fillOpacity="0.25" />
                  <circle cx="0" cy="0" r="9" fill="#9E7B4F" stroke="#FAF8F5" strokeWidth="3" />
                  <rect
                    x="-54"
                    y="-44"
                    width="108"
                    height="26"
                    rx="3"
                    fill="#1C1B19"
                  />
                  <text
                    x="0"
                    y="-27"
                    textAnchor="middle"
                    fill="#FAF8F5"
                    fontSize="11"
                    fontWeight="600"
                    letterSpacing="2"
                  >
                    VYOMORA
                  </text>
                </g>
              </svg>
            </div>

            <div className="mt-4 flex items-center justify-between text-xs text-[#6B655D]">
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#9E7B4F]" />
                <span>Hinjawadi, Pune • Maharashtra</span>
              </span>
              <span>Indicative representation only</span>
            </div>
          </motion.div>

          {/* 4 Location Advantage Cards */}
          <div className="lg:col-span-6 grid sm:grid-cols-2 gap-5">
            {LOCATION_ADVANTAGES.map((adv, idx) => {
              const Icon = CARD_ICONS[idx % CARD_ICONS.length];
              return (
                <motion.div
                  key={adv.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className="bg-[#FAF8F5] border border-[#E7E1D6] p-6 rounded-sm flex flex-col justify-between"
                >
                  <div>
                    <div className="w-10 h-10 rounded-sm bg-[#F3EFE8] border border-[#E7E1D6] flex items-center justify-center text-[#9E7B4F] mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <p className="text-[10px] uppercase tracking-[0.18em] text-[#9E7B4F] font-semibold">
                      {adv.category}
                    </p>
                    <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#1C1B19] mt-1">
                      {adv.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#6B655D] leading-relaxed mt-2.5">
                      {adv.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
