import { Phone, MessageCircle } from 'lucide-react';
import { PROJECT_CONFIG } from '../data/projectData';
import { trackMetaEvent } from '../utils/tracking';

export default function FloatingActions() {
  const whatsappUrl = `https://wa.me/${
    PROJECT_CONFIG.contact.whatsappNumber
  }?text=${encodeURIComponent(PROJECT_CONFIG.contact.whatsappPrefill)}`;

  return (
    <div className="fixed bottom-5 right-4 sm:bottom-7 sm:right-7 z-40 flex flex-col gap-3">
      {/* Direct Phone Call */}
      <a
        href={PROJECT_CONFIG.contact.phoneHref}
        onClick={() => trackMetaEvent('Contact', { method: 'phone' })}
        aria-label="Call Vyomora Property Advisory"
        className="group flex items-center gap-2.5 bg-[#1C1B19] hover:bg-[#33302C] text-white px-4 py-3 rounded-full shadow-lg border border-white/15 transition-all"
      >
        <Phone className="w-4 h-4 text-[#C6A97E]" />
        <span className="hidden sm:inline text-xs uppercase tracking-[0.14em] font-medium">
          Call Desk
        </span>
      </a>

      {/* WhatsApp Enquiry */}
      <a
        href={whatsappUrl}
        onClick={() => trackMetaEvent('Contact', { method: 'whatsapp' })}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Enquire on WhatsApp"
        className="group flex items-center gap-2.5 bg-[#1F6F4A] hover:bg-[#18593B] text-white px-4 py-3 rounded-full shadow-lg border border-white/15 transition-all"
      >
        <MessageCircle className="w-4 h-4" />
        <span className="hidden sm:inline text-xs uppercase tracking-[0.14em] font-medium">
          WhatsApp
        </span>
      </a>
    </div>
  );
}
