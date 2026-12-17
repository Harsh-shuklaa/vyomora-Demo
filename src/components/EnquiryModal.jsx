import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Swal from 'sweetalert2';
import {
  X,
  User,
  Phone,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Loader2,
  MessageCircle,
  ArrowUpRight,
} from 'lucide-react';
import { PROJECT_CONFIG } from '../data/projectData';
import { trackMetaEvent } from '../utils/tracking';
import { syncQualifiedLead } from '../utils/leadSync';

const BUDGET_OPTIONS = [
  '₹75L – ₹95L (Indicative)',
  '₹95L – ₹1.20 Cr (Indicative)',
  '₹1.20 Cr+ (Indicative)',
  'Flexible / Advisory Needed',
];

const TIMELINE_OPTIONS = [
  'Immediate / Within 3 Months',
  '3 – 6 Months',
  '6 – 12 Months',
  'Exploring Options',
];

function normalizeIndianMobile(raw) {
  let digits = raw.replace(/\D/g, '');
  if (digits.startsWith('91') && digits.length === 12) {
    digits = digits.slice(2);
  } else if (digits.startsWith('0') && digits.length === 11) {
    digits = digits.slice(1);
  }
  return digits;
}

function isValidIndianMobile(raw) {
  const digits = normalizeIndianMobile(raw);
  return /^[6-9]\d{9}$/.test(digits);
}

function saveEnquiryToLocalStorage(entry) {
  try {
    const key = 'vyomora_demo_enquiries';
    const existing = JSON.parse(localStorage.getItem(key) || '[]');
    existing.push(entry);
    localStorage.setItem(key, JSON.stringify(existing));
  } catch {
    // Ignore storage quota or private browsing errors
  }
}

export default function EnquiryModal({
  open,
  onClose,
  initialConfig = '2 BHK',
  initialPurpose = 'Self-use',
  triggerSource = 'Enquire Now',
}) {
  const [formData, setFormData] = useState({
    fullName: '',
    mobile: '',
    city: PROJECT_CONFIG.ncrTargetCities[0],
    configuration: initialConfig || '2 BHK',
    budgetRange: BUDGET_OPTIONS[0],
    timeline: TIMELINE_OPTIONS[0],
    purpose: initialPurpose || 'Self-use',
    siteVisit: triggerSource === 'Book a Site Visit' ? 'Yes' : 'Yes',
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState(null);

  // Sync preselected config and site visit intent when modal opens
  useEffect(() => {
    if (open) {
      setFormData((prev) => ({
        ...prev,
        configuration: initialConfig || prev.configuration,
        siteVisit: triggerSource === 'Book a Site Visit' ? 'Yes' : prev.siteVisit,
      }));
      setErrors({});
    }
  }, [open, initialConfig, triggerSource]);

  // Prevent background scroll & support Escape key
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const validate = () => {
    const nextErrors = {};
    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }
    if (!isValidIndianMobile(formData.mobile)) {
      nextErrors.mobile = 'Enter a valid 10-digit Indian mobile number (starts with 6–9).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate() || isSubmitting) return;

    setIsSubmitting(true);

    setTimeout(async () => {
      const code = `VYM-${Math.floor(100000 + Math.random() * 900000)}`;
      const normalizedPhone = normalizeIndianMobile(formData.mobile);

      await syncQualifiedLead({
        referenceId: code,
        ...formData,
        mobile: `+91 ${normalizedPhone}`,
        triggerSource,
        submittedAt: new Date().toISOString(),
      });

      try {
        sessionStorage.setItem('vyomora_auto_popup_shown', 'true');
      } catch {
        // Ignore sessionStorage errors
      }

      trackMetaEvent('Lead', {
        content_name: formData.configuration,
        content_category: formData.purpose,
        source: triggerSource,
      });

      setIsSubmitting(false);
      setSubmittedRef(code);

      Swal.fire({
        icon: 'success',
        iconColor: '#9E7B4F',
        title: 'Enquiry Registered',
        html: `
          <div style="font-size:14px;color:#33302C;line-height:1.6;">
            <p style="margin-bottom:6px;">Thank you, <strong>${formData.fullName}</strong>.</p>
            <p style="font-size:12px;color:#6B655D;">
              Ref: <strong style="color:#1C1B19;">${code}</strong> • ${formData.configuration} • ${formData.purpose}
            </p>
          </div>
        `,
        background: '#FAF8F5',
        color: '#1C1B19',
        confirmButtonText: 'Done',
        confirmButtonColor: '#9E7B4F',
        customClass: {
          popup: 'rounded-sm border border-[#E7E1D6]',
          confirmButton: 'uppercase tracking-wider text-xs font-medium px-6 py-2.5 rounded-sm',
        },
      });
    }, 650);
  };

  const handleClose = () => {
    setSubmittedRef(null);
    onClose();
  };

  const whatsappHref = `https://wa.me/${
    PROJECT_CONFIG.contact.whatsappNumber
  }?text=${encodeURIComponent(
    `Hello, I submitted an enquiry on Vyomora (Ref: ${submittedRef}). Name: ${formData.fullName}, Config: ${formData.configuration}, Budget: ${formData.budgetRange}, Purpose: ${formData.purpose}.`
  )}`;

  const headingTitle =
    triggerSource === 'Book a Site Visit'
      ? 'Schedule a Private Site Visit'
      : triggerSource === 'Exit Intent'
        ? 'Before You Leave — Priority Advisory'
        : 'Enquire for Vyomora Residences';

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={handleClose}
          className="fixed inset-0 z-50 bg-[#141311]/75 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label={headingTitle}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="bg-[#FAF8F5] border border-[#E7E1D6] rounded-md max-w-lg w-full p-6 sm:p-8 shadow-2xl relative my-auto"
          >
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close enquiry popup"
              className="absolute top-4 right-4 w-9 h-9 rounded-full hover:bg-[#E7E1D6] flex items-center justify-center text-[#1C1B19] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {!submittedRef ? (
              <form onSubmit={handleSubmit} noValidate>
                <div className="pr-8 mb-5 border-b border-[#E7E1D6] pb-4">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#9E7B4F] font-semibold">
                    {PROJECT_CONFIG.brandName} • {PROJECT_CONFIG.location}
                  </p>
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1B19] mt-1">
                    {headingTitle}
                  </h3>
                  <p className="text-xs text-[#6B655D] mt-1">
                    Share your requirements for curated 2 &amp; 3 BHK floor plans and indicative
                    pricing.
                  </p>
                </div>

                <div className="space-y-4">
                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="modal-full-name"
                      className="block text-[11px] uppercase tracking-[0.14em] font-semibold text-[#1C1B19] mb-1.5"
                    >
                      Full Name <span className="text-[#9E7B4F]">*</span>
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-[#9E7B4F] absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        id="modal-full-name"
                        type="text"
                        value={formData.fullName}
                        onChange={(e) => {
                          setFormData({ ...formData, fullName: e.target.value });
                          if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                        }}
                        placeholder="e.g. Rohan Kapoor"
                        className={`w-full bg-white border rounded-sm pl-10 pr-3.5 py-2.5 text-sm text-[#1C1B19] focus:outline-none focus:ring-2 focus:ring-[#9E7B4F]/40 ${
                          errors.fullName ? 'border-red-600' : 'border-[#D5CBBF]'
                        }`}
                      />
                    </div>
                    {errors.fullName && (
                      <p className="mt-1 text-[11px] text-red-700 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3 shrink-0" />
                        <span>{errors.fullName}</span>
                      </p>
                    )}
                  </div>

                  {/* Mobile Number */}
                  <div>
                    <label
                      htmlFor="modal-mobile"
                      className="block text-[11px] uppercase tracking-[0.14em] font-semibold text-[#1C1B19] mb-1.5"
                    >
                      Mobile Number (India) <span className="text-[#9E7B4F]">*</span>
                    </label>
                    <div className="relative flex">
                      <span className="inline-flex items-center px-3 bg-[#F3EFE8] border border-r-0 border-[#D5CBBF] rounded-l-sm text-xs font-semibold text-[#33302C]">
                        +91
                      </span>
                      <div className="relative flex-1">
                        <Phone className="w-3.5 h-3.5 text-[#9E7B4F] absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          id="modal-mobile"
                          type="tel"
                          inputMode="numeric"
                          value={formData.mobile}
                          onChange={(e) => {
                            setFormData({ ...formData, mobile: e.target.value });
                            if (errors.mobile) setErrors({ ...errors, mobile: undefined });
                          }}
                          placeholder="98110 00000"
                          className={`w-full bg-white border rounded-r-sm pl-9 pr-3.5 py-2.5 text-sm text-[#1C1B19] focus:outline-none focus:ring-2 focus:ring-[#9E7B4F]/40 ${
                            errors.mobile ? 'border-red-600' : 'border-[#D5CBBF]'
                          }`}
                        />
                      </div>
                    </div>
                    {errors.mobile && (
                      <p className="mt-1 text-[11px] text-red-700 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3 shrink-0" />
                        <span>{errors.mobile}</span>
                      </p>
                    )}
                  </div>

                  {/* Configuration & Purpose */}
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <span className="block text-[11px] uppercase tracking-[0.14em] font-semibold text-[#1C1B19] mb-1.5">
                        Configuration
                      </span>
                      <div className="grid grid-cols-2 gap-1.5">
                        {['2 BHK', '3 BHK'].map((cfg) => (
                          <button
                            key={cfg}
                            type="button"
                            onClick={() => setFormData({ ...formData, configuration: cfg })}
                            className={`py-2 text-xs font-medium rounded-sm border transition-colors cursor-pointer ${
                              formData.configuration === cfg
                                ? 'bg-[#1C1B19] text-white border-[#1C1B19]'
                                : 'bg-white text-[#33302C] border-[#D5CBBF] hover:border-[#9E7B4F]'
                            }`}
                          >
                            {cfg}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <span className="block text-[11px] uppercase tracking-[0.14em] font-semibold text-[#1C1B19] mb-1.5">
                        Purpose
                      </span>
                      <div className="grid grid-cols-2 gap-1.5">
                        {['Self-use', 'Investment'].map((p) => (
                          <button
                            key={p}
                            type="button"
                            onClick={() => setFormData({ ...formData, purpose: p })}
                            className={`py-2 text-xs font-medium rounded-sm border transition-colors cursor-pointer ${
                              formData.purpose === p
                                ? 'bg-[#1C1B19] text-white border-[#1C1B19]'
                                : 'bg-white text-[#33302C] border-[#D5CBBF] hover:border-[#9E7B4F]'
                            }`}
                          >
                            {p}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Budget & Timeline */}
                  <div className="grid sm:grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="modal-budget"
                        className="block text-[11px] uppercase tracking-[0.14em] font-semibold text-[#1C1B19] mb-1.5"
                      >
                        Budget Range
                      </label>
                      <select
                        id="modal-budget"
                        value={formData.budgetRange}
                        onChange={(e) =>
                          setFormData({ ...formData, budgetRange: e.target.value })
                        }
                        className="w-full bg-white border border-[#D5CBBF] rounded-sm px-3 py-2.5 text-xs text-[#1C1B19] focus:outline-none focus:ring-2 focus:ring-[#9E7B4F]/40"
                      >
                        {BUDGET_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="modal-timeline"
                        className="block text-[11px] uppercase tracking-[0.14em] font-semibold text-[#1C1B19] mb-1.5"
                      >
                        Buying Timeline
                      </label>
                      <select
                        id="modal-timeline"
                        value={formData.timeline}
                        onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                        className="w-full bg-white border border-[#D5CBBF] rounded-sm px-3 py-2.5 text-xs text-[#1C1B19] focus:outline-none focus:ring-2 focus:ring-[#9E7B4F]/40"
                      >
                        {TIMELINE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* City & Site Visit */}
                  <div className="grid sm:grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="modal-city"
                        className="block text-[11px] uppercase tracking-[0.14em] font-semibold text-[#1C1B19] mb-1.5"
                      >
                        City / Region
                      </label>
                      <select
                        id="modal-city"
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        className="w-full bg-white border border-[#D5CBBF] rounded-sm px-3 py-2.5 text-xs text-[#1C1B19] focus:outline-none focus:ring-2 focus:ring-[#9E7B4F]/40"
                      >
                        {PROJECT_CONFIG.ncrTargetCities.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <span className="block text-[11px] uppercase tracking-[0.14em] font-semibold text-[#1C1B19] mb-1.5">
                        Site Visit Interest
                      </span>
                      <div className="grid grid-cols-2 gap-1.5">
                        {['Yes', 'No'].map((sv) => (
                          <button
                            key={sv}
                            type="button"
                            onClick={() => setFormData({ ...formData, siteVisit: sv })}
                            className={`py-2 text-xs font-medium rounded-sm border transition-colors cursor-pointer ${
                              formData.siteVisit === sv
                                ? 'bg-[#1C1B19] text-white border-[#1C1B19]'
                                : 'bg-white text-[#33302C] border-[#D5CBBF] hover:border-[#9E7B4F]'
                            }`}
                          >
                            {sv === 'Yes' ? 'Yes, Visit' : 'No'}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="mt-6 w-full inline-flex items-center justify-center gap-2 bg-[#9E7B4F] hover:bg-[#7F603A] disabled:opacity-70 text-white text-xs uppercase tracking-[0.16em] font-medium py-3.5 rounded-sm transition-colors cursor-pointer shadow-md"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Submitting Enquiry...</span>
                    </>
                  ) : (
                    <>
                      <span>Submit Priority Enquiry</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </>
                  )}
                </button>

                <div className="mt-4 pt-3 border-t border-[#E7E1D6] flex items-center justify-between text-[11px] text-[#6B655D]">
                  <span className="flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#9E7B4F]" />
                    MahaRERA: {PROJECT_CONFIG.reraNumber}
                  </span>
                  <span>100% Privacy Assured</span>
                </div>
              </form>
            ) : (
              <div className="text-center py-4">
                <div className="w-12 h-12 rounded-full bg-[#9E7B4F]/15 border border-[#9E7B4F]/30 flex items-center justify-center mx-auto text-[#9E7B4F]">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#9E7B4F] font-semibold mt-4">
                  Ref {submittedRef}
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1B19] mt-1">
                  Thank You, {formData.fullName}
                </h3>
                <p className="text-xs sm:text-sm text-[#6B655D] mt-2 leading-relaxed">
                  Your enquiry has been saved. Our Delhi NCR &amp; Pune advisor will contact you on{' '}
                  <strong className="text-[#1C1B19]">
                    +91 {normalizeIndianMobile(formData.mobile)}
                  </strong>
                  .
                </p>

                <div className="mt-6 flex flex-col sm:flex-row gap-3">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 bg-[#1C1B19] hover:bg-[#33302C] text-white text-xs uppercase tracking-[0.14em] font-medium py-3 px-4 rounded-sm"
                  >
                    <MessageCircle className="w-4 h-4 text-[#C6A97E]" />
                    <span>WhatsApp Advisor</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="flex-1 border border-[#D5CBBF] hover:border-[#1C1B19] text-[#1C1B19] text-xs uppercase tracking-[0.14em] font-medium py-3 px-4 rounded-sm cursor-pointer"
                  >
                    Back to Microsite
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
