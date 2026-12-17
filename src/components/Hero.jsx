import { motion } from 'framer-motion';
import { ArrowDownRight, Download, CalendarCheck, PhoneCall, ShieldCheck } from 'lucide-react';
import { PROJECT_CONFIG } from '../data/projectData';

export default function Hero({ onExploreClick, onBrochureClick, onEnquireClick, onSiteVisitClick }) {
  return (
    <section
      id="hero"
      className="relative min-h-[92vh] lg:min-h-screen flex items-end pb-14 pt-28 lg:pb-20 overflow-hidden bg-[#1C1B19]"
    >
      {/* Background Architectural Image */}
      <img
        src="/images/hero-tower.jpg"
        alt="Vyomora luxury high-rise residential tower in Hinjawadi, Pune"
        className="absolute inset-0 w-full h-full object-cover object-center scale-[1.01]"
      />

      {/* Controlled Editorial Scrim for Crisp Typography */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#141311]/92 via-[#141311]/50 to-[#141311]/35" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#141311]/80 via-[#141311]/35 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-end">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="lg:col-span-7 text-white"
          >
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C6A97E]" />
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#F3EFE8] font-medium">
                {PROJECT_CONFIG.developer} • {PROJECT_CONFIG.location}
              </span>
            </div>

            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-medium tracking-[0.06em] leading-[1.02] text-white">
              {PROJECT_CONFIG.brandName}
            </h1>
            <p className="font-serif italic text-2xl sm:text-3xl lg:text-4xl text-[#E7D3B3] mt-2 font-normal">
              {PROJECT_CONFIG.tagline}
            </p>

            <div className="mt-6 space-y-1.5 max-w-xl">
              <p className="text-base sm:text-lg text-white/95 font-medium tracking-wide">
                {PROJECT_CONFIG.subtitle}
              </p>
              <p className="text-sm sm:text-base text-white/75 leading-relaxed">
                {PROJECT_CONFIG.heroDescription}
              </p>
            </div>

            {/* Hero Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onExploreClick}
                className="inline-flex items-center gap-2.5 bg-[#9E7B4F] hover:bg-[#7F603A] text-white text-xs uppercase tracking-[0.16em] font-medium px-7 py-4 rounded-sm transition-all cursor-pointer shadow-lg"
              >
                <span>Explore Residences</span>
                <ArrowDownRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onBrochureClick}
                className="inline-flex items-center gap-2.5 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white text-xs uppercase tracking-[0.16em] font-medium px-6 py-4 rounded-sm transition-all cursor-pointer"
              >
                <Download className="w-4 h-4 text-[#C6A97E]" />
                <span>Download Brochure</span>
              </button>
            </div>
          </motion.div>

          {/* Right Premium Enquiry Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
            className="lg:col-span-5"
          >
            <div className="bg-[#FAF8F5]/95 backdrop-blur-md text-[#1C1B19] p-6 sm:p-8 rounded-sm border border-[#E7E1D6] shadow-2xl">
              <div className="flex items-center justify-between border-b border-[#E7E1D6] pb-4 mb-5">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#9E7B4F] font-semibold">
                    Priority Advisory Desk
                  </p>
                  <h2 className="font-serif text-2xl font-semibold text-[#1C1B19] mt-0.5">
                    2 &amp; 3 BHK Residences
                  </h2>
                </div>
                <span className="text-[10px] uppercase tracking-[0.14em] px-2.5 py-1 bg-[#F3EFE8] text-[#6B655D] border border-[#E7E1D6] rounded-sm">
                  Delhi NCR Desk
                </span>
              </div>

              <p className="text-xs sm:text-sm text-[#6B655D] leading-relaxed mb-6">
                Connect with our senior property advisors for curated floor plans, indicative pricing,
                and private virtual or on-site walkthroughs in Hinjawadi, Pune.
              </p>

              <div className="space-y-3">
                <button
                  type="button"
                  onClick={() => onEnquireClick()}
                  className="w-full flex items-center justify-center gap-2 bg-[#1C1B19] hover:bg-[#33302C] text-white text-xs uppercase tracking-[0.16em] font-medium py-3.5 rounded-sm transition-colors cursor-pointer"
                >
                  <PhoneCall className="w-4 h-4 text-[#C6A97E]" />
                  <span>Request a Callback</span>
                </button>

                <button
                  type="button"
                  onClick={onSiteVisitClick}
                  className="w-full flex items-center justify-center gap-2 bg-[#F3EFE8] hover:bg-[#E7E1D6] text-[#1C1B19] border border-[#D5CBBF] text-xs uppercase tracking-[0.16em] font-medium py-3.5 rounded-sm transition-colors cursor-pointer"
                >
                  <CalendarCheck className="w-4 h-4 text-[#9E7B4F]" />
                  <span>Book a Site Visit</span>
                </button>
              </div>

              <div className="mt-5 pt-4 border-t border-[#E7E1D6] flex items-center justify-between text-[11px] text-[#6B655D]">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#9E7B4F]" />
                  MahaRERA: <strong className="text-[#1C1B19] font-semibold">{PROJECT_CONFIG.reraNumber}</strong>
                </span>
                <span className="text-[10px] uppercase tracking-wider text-[#9E7B4F]">
                  Demo Preview
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
