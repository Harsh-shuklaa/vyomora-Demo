import { X, Download, Check, ArrowUpRight, FileText } from 'lucide-react';
import { PROJECT_CONFIG } from '../data/projectData';

export function ResidenceModal({ residence, onClose, onEnquire }) {
  if (!residence) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#141311]/75 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={residence.name}
    >
      <div className="bg-[#FAF8F5] border border-[#E7E1D6] rounded-sm max-w-2xl w-full overflow-hidden shadow-2xl">
        <div className="relative h-56 sm:h-64 bg-[#E7E1D6]">
          <img
            src={residence.image}
            alt={residence.name}
            className="w-full h-full object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#1C1B19]/80 text-white flex items-center justify-center hover:bg-[#1C1B19] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          <p className="text-[11px] uppercase tracking-[0.18em] text-[#9E7B4F] font-semibold">
            {residence.badge} • {PROJECT_CONFIG.brandName}
          </p>
          <h3 className="font-serif text-3xl font-semibold text-[#1C1B19] mt-1">
            {residence.name}
          </h3>
          <p className="text-xs text-[#6B655D] mt-1">{residence.configuration}</p>

          <div className="grid sm:grid-cols-2 gap-3 my-5">
            <div className="bg-[#F3EFE8] border border-[#E7E1D6] p-3 rounded-sm text-xs">
              <span className="text-[#6B655D] block">Area Placeholder</span>
              <strong className="text-[#1C1B19]">{residence.areaPlaceholder}</strong>
            </div>
            <div className="bg-[#F3EFE8] border border-[#E7E1D6] p-3 rounded-sm text-xs">
              <span className="text-[#6B655D] block">Starting Price Placeholder</span>
              <strong className="text-[#1C1B19]">{residence.pricePlaceholder}</strong>
            </div>
          </div>

          <p className="text-sm text-[#33302C] leading-relaxed mb-4">{residence.summary}</p>

          <ul className="grid sm:grid-cols-2 gap-2 mb-6">
            {residence.highlights.map((hl) => (
              <li key={hl} className="flex items-start gap-2 text-xs text-[#33302C]">
                <Check className="w-4 h-4 text-[#9E7B4F] shrink-0 mt-0.5" />
                <span>{hl}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-[#E7E1D6]">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-3 text-xs uppercase tracking-[0.14em] text-[#6B655D] hover:text-[#1C1B19] cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                const cfg = residence.id === '2bhk' ? '2 BHK' : '3 BHK';
                onClose();
                onEnquire(cfg);
              }}
              className="inline-flex items-center gap-2 bg-[#9E7B4F] hover:bg-[#7F603A] text-white text-xs uppercase tracking-[0.14em] font-medium px-6 py-3 rounded-sm cursor-pointer"
            >
              <span>Enquire for {residence.id === '2bhk' ? '2 BHK' : '3 BHK'}</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function BrochureModal({ open, onClose, onProceedToEnquiry }) {
  if (!open) return null;

  const handleDemoDownload = () => {
    const content = [
      'VYOMORA — A Better Way to Live.',
      `Developer: ${PROJECT_CONFIG.developer}`,
      `Location: ${PROJECT_CONFIG.location}`,
      `MahaRERA Registration: ${PROJECT_CONFIG.reraNumber}`,
      'Configurations: 2 BHK & 3 BHK Residences (Area & Pricing: On Request / Demo Placeholder)',
      '',
      'Note: This is a demo brochure summary generated from the Vyomora agency microsite.',
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Vyomora-Hinjawadi-Pune-Demo-Brochure.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#141311]/75 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Download Project Brochure"
    >
      <div className="bg-[#FAF8F5] border border-[#E7E1D6] rounded-sm max-w-md w-full p-6 sm:p-8 shadow-2xl relative">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close brochure modal"
          className="absolute top-4 right-4 w-8 h-8 rounded-full hover:bg-[#E7E1D6] flex items-center justify-center text-[#1C1B19] cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="w-11 h-11 rounded-sm bg-[#F3EFE8] border border-[#E7E1D6] flex items-center justify-center text-[#9E7B4F] mb-4">
          <FileText className="w-5 h-5" />
        </div>

        <p className="text-[11px] uppercase tracking-[0.18em] text-[#9E7B4F] font-semibold">
          Digital Dossier
        </p>
        <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1B19] mt-1">
          Vyomora Project Brochure
        </h3>
        <p className="text-xs sm:text-sm text-[#6B655D] mt-2 leading-relaxed">
          Download the demo project summary immediately, or complete the 3-step consultation form
          for the full floor-plan &amp; pricing dossier.
        </p>

        <div className="mt-6 space-y-3">
          <button
            type="button"
            onClick={handleDemoDownload}
            className="w-full inline-flex items-center justify-center gap-2 bg-[#9E7B4F] hover:bg-[#7F603A] text-white text-xs uppercase tracking-[0.16em] font-medium py-3.5 rounded-sm cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Download Demo Summary</span>
          </button>

          <button
            type="button"
            onClick={() => {
              onClose();
              onProceedToEnquiry();
            }}
            className="w-full inline-flex items-center justify-center gap-2 bg-[#1C1B19] hover:bg-[#33302C] text-white text-xs uppercase tracking-[0.16em] font-medium py-3.5 rounded-sm cursor-pointer"
          >
            <span>Request Full Dossier via Form</span>
            <ArrowUpRight className="w-4 h-4 text-[#C6A97E]" />
          </button>
        </div>
      </div>
    </div>
  );
}
