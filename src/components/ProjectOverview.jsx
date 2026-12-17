import { motion } from 'framer-motion';
import { ShieldCheck, ArrowRight } from 'lucide-react';
import { OVERVIEW_HIGHLIGHTS, PROJECT_CONFIG } from '../data/projectData';

export default function ProjectOverview({ onEnquireClick }) {
  return (
    <section id="overview" className="py-20 lg:py-28 bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6"
          >
            <p className="text-xs uppercase tracking-[0.22em] text-[#9E7B4F] font-semibold mb-3">
              Project Overview
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#1C1B19] leading-[1.12]">
              Crafted for Elevated Living in Hinjawadi, Pune
            </h2>

            <div className="w-16 h-[1px] bg-[#9E7B4F] my-6" />

            <div className="space-y-4 text-[#33302C] text-sm sm:text-base leading-relaxed">
              <p>
                <strong className="font-semibold text-[#1C1B19]">Vyomora</strong> brings the
                enduring trust of{' '}
                <strong className="font-semibold text-[#1C1B19]">
                  {PROJECT_CONFIG.developer}
                </strong>{' '}
                to Hinjawadi, Pune — an address shaped around thoughtful architecture, natural light,
                and everyday serenity.
              </p>
              <p className="text-[#6B655D]">
                Designed with 2 BHK and 3 BHK configurations, the enclave balances calm residential
                privacy with proximity to Pune’s established technology and lifestyle corridor,
                making it equally compelling for Pune families and Delhi NCR homebuyers seeking
                long-term value.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onEnquireClick()}
                className="inline-flex items-center gap-2 bg-[#1C1B19] hover:bg-[#33302C] text-white text-xs uppercase tracking-[0.16em] font-medium px-6 py-3.5 rounded-sm transition-colors cursor-pointer"
              >
                <span>Request Project Dossier</span>
                <ArrowRight className="w-4 h-4 text-[#C6A97E]" />
              </button>

              <a
                href={PROJECT_CONFIG.reraWebsite}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs text-[#6B655D] hover:text-[#1C1B19] transition-colors"
              >
                <ShieldCheck className="w-4 h-4 text-[#9E7B4F]" />
                <span>
                  MahaRERA Reg: <strong className="text-[#1C1B19]">{PROJECT_CONFIG.reraNumber}</strong>
                </span>
              </a>
            </div>
          </motion.div>

          {/* Architectural Highlights Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-6 grid sm:grid-cols-2 gap-5"
          >
            {OVERVIEW_HIGHLIGHTS.map((item) => (
              <div
                key={item.label}
                className="bg-[#F3EFE8]/70 border border-[#E7E1D6] border-t-2 border-t-[#9E7B4F] p-6 rounded-sm"
              >
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#9E7B4F] font-semibold">
                  {item.label}
                </p>
                <p className="font-serif text-xl sm:text-2xl font-semibold text-[#1C1B19] mt-2">
                  {item.value}
                </p>
                <p className="text-xs text-[#6B655D] mt-2 leading-relaxed">{item.note}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
