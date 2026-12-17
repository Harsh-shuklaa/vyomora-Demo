import { useState, useEffect } from 'react';
import { Menu, X, Phone, ArrowUpRight } from 'lucide-react';
import { NAV_LINKS, PROJECT_CONFIG } from '../data/projectData';

export default function Navbar({ onEnquireClick }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (href) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#E7E1D6] py-3 shadow-xs'
          : 'bg-gradient-to-b from-[#1C1B19]/75 via-[#1C1B19]/35 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Wordmark */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex flex-col group"
        >
          <span
            className={`font-serif text-2xl sm:text-[26px] tracking-[0.22em] font-semibold leading-none transition-colors ${
              scrolled ? 'text-[#1C1B19]' : 'text-white'
            }`}
          >
            {PROJECT_CONFIG.brandName}
          </span>
          <span
            className={`text-[10px] tracking-[0.18em] uppercase mt-1 transition-colors ${
              scrolled ? 'text-[#9E7B4F]' : 'text-[#E7D3B3]'
            }`}
          >
            Shapoorji Pallonji • Joyville
          </span>
        </a>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-8" aria-label="Primary Navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.href);
              }}
              className={`text-xs uppercase tracking-[0.16em] font-medium transition-colors hover:text-[#9E7B4F] ${
                scrolled ? 'text-[#33302C]' : 'text-white/90'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center gap-4">
          <a
            href={PROJECT_CONFIG.contact.phoneHref}
            className={`text-xs tracking-wider font-medium flex items-center gap-1.5 transition-colors ${
              scrolled
                ? 'text-[#33302C] hover:text-[#9E7B4F]'
                : 'text-white/90 hover:text-white'
            }`}
          >
            <Phone className="w-3.5 h-3.5 text-[#9E7B4F]" />
            <span>{PROJECT_CONFIG.contact.phoneDisplay}</span>
          </a>
          <button
            type="button"
            onClick={() => onEnquireClick()}
            className="inline-flex items-center gap-2 bg-[#9E7B4F] hover:bg-[#7F603A] text-white text-xs uppercase tracking-[0.16em] font-medium px-5 py-3 rounded-sm transition-all cursor-pointer shadow-sm"
          >
            <span>Enquire Now</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Mobile Hamburger */}
        <div className="flex lg:hidden items-center gap-3">
          <button
            type="button"
            onClick={() => onEnquireClick()}
            className="bg-[#9E7B4F] text-white text-[11px] uppercase tracking-[0.14em] font-medium px-3.5 py-2 rounded-sm cursor-pointer"
          >
            Enquire
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`p-2 rounded-sm transition-colors cursor-pointer ${
              scrolled ? 'text-[#1C1B19]' : 'text-white'
            }`}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#FAF8F5] border-t border-[#E7E1D6] shadow-xl">
          <div className="px-6 py-6 flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className="text-sm uppercase tracking-[0.16em] font-medium text-[#1C1B19] py-2 border-b border-[#E7E1D6]/70"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-2 flex flex-col gap-3">
              <a
                href={PROJECT_CONFIG.contact.phoneHref}
                className="flex items-center justify-center gap-2 border border-[#1C1B19]/20 text-[#1C1B19] text-xs uppercase tracking-[0.15em] py-3 rounded-sm"
              >
                <Phone className="w-4 h-4 text-[#9E7B4F]" />
                <span>Call {PROJECT_CONFIG.contact.phoneDisplay}</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onEnquireClick();
                }}
                className="w-full bg-[#9E7B4F] text-white text-xs uppercase tracking-[0.16em] font-medium py-3.5 rounded-sm cursor-pointer"
              >
                Enquire Now
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
