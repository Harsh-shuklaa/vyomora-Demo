import { ShieldCheck, Phone, Mail, MapPin } from 'lucide-react';
import { PROJECT_CONFIG, NAV_LINKS } from '../data/projectData';

export default function Footer() {
  return (
    <footer className="bg-[#1C1B19] text-[#FAF8F5] pt-16 pb-10 border-t border-[#33302C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand */}
          <div className="md:col-span-5">
            <p className="font-serif text-3xl tracking-[0.22em] font-semibold text-white">
              {PROJECT_CONFIG.brandName}
            </p>
            <p className="text-xs uppercase tracking-[0.18em] text-[#C6A97E] mt-1">
              {PROJECT_CONFIG.developer} • {PROJECT_CONFIG.location}
            </p>
            <p className="text-xs sm:text-sm text-white/70 mt-4 leading-relaxed max-w-sm">
              Thoughtfully designed 2 &amp; 3 BHK residences in Hinjawadi, Pune. Curated
              presentation microsite for Delhi NCR &amp; Pan-India homebuyers.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 px-3 py-2 bg-white/5 border border-white/10 rounded-sm text-xs text-white/85">
              <ShieldCheck className="w-4 h-4 text-[#C6A97E]" />
              <span>
                MahaRERA Reg: <strong>{PROJECT_CONFIG.reraNumber}</strong>
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#C6A97E] font-semibold mb-4">
              Navigation
            </p>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-xs sm:text-sm text-white/75 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-4">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#C6A97E] font-semibold mb-4">
              Advisory Contact (Demo)
            </p>
            <ul className="space-y-3 text-xs sm:text-sm text-white/75">
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#C6A97E] shrink-0" />
                <a href={PROJECT_CONFIG.contact.phoneHref} className="hover:text-white">
                  {PROJECT_CONFIG.contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#C6A97E] shrink-0" />
                <span>{PROJECT_CONFIG.contact.email}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C6A97E] shrink-0 mt-0.5" />
                <span>{PROJECT_CONFIG.contact.officeAddress}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[11px] text-white/50 leading-relaxed">
          <p className="max-w-3xl">
            <strong className="text-white/70">Disclaimer:</strong> This microsite is a client-facing
            digital marketing agency demonstration for Vyomora (Hinjawadi, Pune) by Shapoorji
            Pallonji / Joyville. Visuals, indicative amenities, area placeholders, and pricing
            placeholders are for representational purposes only and do not constitute a legal offer.
            Verify official details on{' '}
            <a
              href={PROJECT_CONFIG.reraWebsite}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-white"
            >
              maharera.maharashtra.gov.in
            </a>{' '}
            (Reg: {PROJECT_CONFIG.reraNumber}).
          </p>
          <p className="shrink-0">© {new Date().getFullYear()} VYOMORA Demo</p>
        </div>
      </div>
    </footer>
  );
}
