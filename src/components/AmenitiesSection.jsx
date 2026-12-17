import { motion } from 'framer-motion';
import {
  Waves,
  Dumbbell,
  Building2,
  Trees,
  Smile,
  Gamepad2,
  ShieldCheck,
  Info,
} from 'lucide-react';
import { AMENITIES } from '../data/projectData';

const ICON_MAP = {
  Waves,
  Dumbbell,
  Building2,
  Trees,
  Smile,
  Gamepad2,
  ShieldCheck,
};

export default function AmenitiesSection() {
  const featuredAmenities = AMENITIES.slice(0, 4);
  const additionalAmenities = AMENITIES.slice(4);

  return (
    <section id="amenities" className="py-20 lg:py-28 bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.22em] text-[#9E7B4F] font-semibold mb-3">
              Curated Lifestyle
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#1C1B19]">
              Amenities for Mindful Living
            </h2>
          </div>

          <div className="inline-flex items-start gap-2.5 bg-[#F3EFE8] border border-[#E7E1D6] px-4 py-3 rounded-sm max-w-md">
            <Info className="w-4 h-4 text-[#9E7B4F] shrink-0 mt-0.5" />
            <p className="text-[11px] sm:text-xs text-[#6B655D] leading-relaxed">
              <strong className="text-[#1C1B19] font-medium">Demo Placeholder Notice:</strong>{' '}
              Representative lifestyle amenities shown below are indicative for agency demo
              purposes and subject to final project specifications.
            </p>
          </div>
        </div>

        {/* 4 Visual Amenity Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {featuredAmenities.map((item, idx) => {
            const Icon = ICON_MAP[item.iconName] || Building2;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="group bg-[#F3EFE8]/60 border border-[#E7E1D6] rounded-sm overflow-hidden flex flex-col"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#E7E1D6]">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-3 right-3 bg-[#FAF8F5]/90 backdrop-blur-xs text-[#6B655D] text-[9px] uppercase tracking-[0.14em] px-2 py-1 rounded-sm border border-[#E7E1D6]">
                    Demo Placeholder
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex items-center gap-2.5 mb-2.5">
                    <div className="w-8 h-8 rounded-sm bg-[#FAF8F5] border border-[#E7E1D6] flex items-center justify-center text-[#9E7B4F]">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.16em] text-[#9E7B4F] font-medium">
                        {item.category}
                      </p>
                      <h3 className="font-serif text-xl font-semibold text-[#1C1B19] leading-tight">
                        {item.title}
                      </h3>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-[#6B655D] leading-relaxed mt-1">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Remaining 3 Representative Amenity Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {additionalAmenities.map((item, idx) => {
            const Icon = ICON_MAP[item.iconName] || Building2;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="bg-[#F3EFE8]/60 border border-[#E7E1D6] p-6 rounded-sm flex items-start gap-4"
              >
                <div className="w-11 h-11 rounded-sm bg-[#FAF8F5] border border-[#E7E1D6] flex items-center justify-center text-[#9E7B4F] shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[10px] uppercase tracking-[0.16em] text-[#9E7B4F] font-medium">
                      {item.category}
                    </span>
                    <span className="text-[9px] uppercase tracking-wider px-1.5 py-0.5 bg-[#FAF8F5] border border-[#E7E1D6] text-[#6B655D] rounded-xs">
                      Placeholder
                    </span>
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-[#1C1B19] mt-0.5">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#6B655D] leading-relaxed mt-1.5">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
