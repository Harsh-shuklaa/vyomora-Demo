import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Swal from 'sweetalert2';
import {
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  Phone,
  User,
  MessageCircle,
  Download,
  RotateCcw,
  AlertCircle,
  X,
  MapPin,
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

export default function LeadQualificationForm({
  preselectedConfig,
  preselectedSiteVisit,
  onBrochureClick,
}) {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);
  const [referenceId, setReferenceId] = useState('');
  const [errors, setErrors] = useState({});

  const [formData, setFormData] = useState({
    fullName: '',
    mobile: '',
    city: PROJECT_CONFIG.ncrTargetCities[0],
    configuration: '2 BHK',
    budgetRange: BUDGET_OPTIONS[0],
    timeline: TIMELINE_OPTIONS[0],
    purpose: 'Self-use',
    siteVisit: 'Yes',
  });

  useEffect(() => {
    if (preselectedConfig) {
      setFormData((prev) => ({ ...prev, configuration: preselectedConfig }));
    }
  }, [preselectedConfig]);

  useEffect(() => {
    if (preselectedSiteVisit) {
      setFormData((prev) => ({ ...prev, siteVisit: preselectedSiteVisit }));
    }
  }, [preselectedSiteVisit]);

  const validateStep1 = () => {
    const nextErrors = {};
    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }
    if (!isValidIndianMobile(formData.mobile)) {
      nextErrors.mobile =
        'Please enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleNext = () => {
    if (step === 1) {
      if (!validateStep1()) return;
      setStep(2);
    } else if (step === 2) {
      setStep(3);
    }
  };

  const handlePrev = () => {
    setErrors({});
    setStep((s) => Math.max(1, s - 1));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateStep1()) {
      setStep(1);
      return;
    }
    const code = `VYM-${Math.floor(100000 + Math.random() * 900000)}`;
    setReferenceId(code);
    setSubmitted(true);
    syncQualifiedLead({
      referenceId: code,
      ...formData,
      mobile: `+91 ${normalizeIndianMobile(formData.mobile)}`,
      triggerSource: 'Inline Qualification Form',
      submittedAt: new Date().toISOString(),
    });
    try {
      sessionStorage.setItem('vyomora_auto_popup_shown', 'true');
    } catch {
      // Ignore storage errors
    }
    trackMetaEvent('Lead', {
      content_name: formData.configuration,
      content_category: formData.purpose,
      city: formData.city,
    });
    Swal.fire({
      icon: 'success',
      iconColor: '#9E7B4F',
      title: 'Enquiry Registered',
      html: `
        <div style="font-size:14px;color:#33302C;line-height:1.6;">
          <p style="margin-bottom:8px;">Thank you, <strong>${formData.fullName}</strong>.</p>
          <p style="font-size:12px;color:#6B655D;margin-bottom:10px;">
            Reference ID: <strong style="color:#1C1B19;">${code}</strong><br/>
            ${formData.configuration} • ${formData.city} • ${formData.purpose}
          </p>
          <p style="font-size:12px;color:#6B655D;">
            Our Vyomora advisory desk will reach out on <strong>+91 ${normalizeIndianMobile(formData.mobile)}</strong> shortly.
          </p>
        </div>
      `,
      background: '#FAF8F5',
      color: '#1C1B19',
      confirmButtonText: 'View Next Steps',
      confirmButtonColor: '#9E7B4F',
      customClass: {
        popup: 'rounded-sm border border-[#E7E1D6]',
        confirmButton: 'uppercase tracking-wider text-xs font-medium px-6 py-3 rounded-sm',
      },
    }).then(() => {
      setShowSuccessPopup(true);
    });
  };

  const handleReset = () => {
    setSubmitted(false);
    setShowSuccessPopup(false);
    setStep(1);
    setErrors({});
    setFormData({
      fullName: '',
      mobile: '',
      city: PROJECT_CONFIG.ncrTargetCities[0],
      configuration: '2 BHK',
      budgetRange: BUDGET_OPTIONS[0],
      timeline: TIMELINE_OPTIONS[0],
      purpose: 'Self-use',
      siteVisit: 'Yes',
    });
  };

  const whatsappSummaryHref = `https://wa.me/${
    PROJECT_CONFIG.contact.whatsappNumber
  }?text=${encodeURIComponent(
    `Hello, I just submitted an enquiry on Vyomora (Ref: ${referenceId}). Name: ${formData.fullName}, Config: ${formData.configuration}, Budget: ${formData.budgetRange}, Purpose: ${formData.purpose}, Site Visit: ${formData.siteVisit}.`
  )}`;

  const stepLabels = ['Contact Details', 'Residence Preferences', 'Buying Intent'];

  return (
    <section id="enquire" className="py-20 lg:py-28 bg-[#F3EFE8] border-t border-[#E7E1D6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Left Advisory Context */}
          <div className="lg:col-span-5">
            <p className="text-xs uppercase tracking-[0.22em] text-[#9E7B4F] font-semibold mb-3">
              Private Advisory &amp; Enquiry
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#1C1B19] leading-[1.12]">
              Schedule Your Personal Consultation
            </h2>
            <p className="text-sm sm:text-base text-[#6B655D] mt-4 leading-relaxed">
              Share your preferences in three quick steps so our Delhi NCR &amp; Pune advisory
              team can prepare tailored floor plans, indicative payment schedules, and a private
              walkthrough.
            </p>

            <div className="mt-8 space-y-4 border-t border-[#D5CBBF] pt-6">
              <div className="flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-[#9E7B4F] shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-[#1C1B19]">
                    MahaRERA Registered Project
                  </p>
                  <p className="text-xs text-[#6B655D] mt-0.5">
                    Registration No: {PROJECT_CONFIG.reraNumber} • {PROJECT_CONFIG.developer}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#9E7B4F] shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-[#1C1B19]">
                    Dedicated Delhi NCR &amp; Pune Desk
                  </p>
                  <p className="text-xs text-[#6B655D] mt-0.5">
                    Direct Line: {PROJECT_CONFIG.contact.phoneDisplay} (Demo Placeholder)
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Multi-Step Card */}
          <div className="lg:col-span-7">
            <div className="bg-[#FAF8F5] border border-[#E7E1D6] rounded-sm shadow-lg p-6 sm:p-10">
              {!submitted ? (
                <form onSubmit={handleSubmit} noValidate>
                  {/* Progress Header */}
                  <div className="mb-8">
                    <div className="flex items-center justify-between text-xs mb-3">
                      <span className="uppercase tracking-[0.16em] font-semibold text-[#9E7B4F]">
                        Step {step} of 3
                      </span>
                      <span className="text-[#6B655D] font-medium">
                        {stepLabels[step - 1]}
                      </span>
                    </div>

                    {/* Progress Bar */}
                    <div className="w-full h-1.5 bg-[#E7E1D6] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#9E7B4F] transition-all duration-300"
                        style={{ width: `${(step / 3) * 100}%` }}
                      />
                    </div>

                    {/* Step Dots */}
                    <div className="grid grid-cols-3 gap-2 mt-3">
                      {stepLabels.map((label, idx) => {
                        const stepNum = idx + 1;
                        const active = step === stepNum;
                        const completed = step > stepNum;
                        return (
                          <div
                            key={label}
                            className={`text-[11px] flex items-center gap-1.5 ${
                              active
                                ? 'text-[#1C1B19] font-semibold'
                                : completed
                                  ? 'text-[#9E7B4F] font-medium'
                                  : 'text-[#6B655D]/70'
                            }`}
                          >
                            <span
                              className={`w-4 h-4 rounded-full text-[10px] flex items-center justify-center border ${
                                active
                                  ? 'bg-[#1C1B19] text-white border-[#1C1B19]'
                                  : completed
                                    ? 'bg-[#9E7B4F] text-white border-[#9E7B4F]'
                                    : 'border-[#D5CBBF] text-[#6B655D]'
                              }`}
                            >
                              {completed ? '✓' : stepNum}
                            </span>
                            <span className="truncate">{label}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Step Content */}
                  <AnimatePresence mode="wait">
                    {step === 1 && (
                      <motion.div
                        key="step-1"
                        initial={{ opacity: 0, x: 12 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -12 }}
                        transition={{ duration: 0.25 }}
                        className="space-y-5"
                      >
                        <div>
                          <label
                            htmlFor="lead-full-name"
                            className="block text-xs uppercase tracking-[0.14em] font-semibold text-[#1C1B19] mb-2"
                          >
                            Full Name <span className="text-[#9E7B4F]">*</span>
                          </label>
                          <div className="relative">
                            <User className="w-4 h-4 text-[#9E7B4F] absolute left-3.5 top-1/2 -translate-y-1/2" />
                            <input
                              id="lead-full-name"
                              type="text"
                              value={formData.fullName}
                              onChange={(e) => {
                                setFormData({ ...formData, fullName: e.target.value });
                                if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                              }}
                              placeholder="e.g. Aarav Sharma"
                              className={`w-full bg-white border rounded-sm pl-10 pr-4 py-3.5 text-sm text-[#1C1B19] placeholder:text-[#6B655D]/60 focus:outline-none focus:ring-2 focus:ring-[#9E7B4F]/40 ${
                                errors.fullName ? 'border-red-600' : 'border-[#D5CBBF]'
                              }`}
                            />
                          </div>
                          {errors.fullName && (
                            <p className="mt-1.5 text-xs text-red-700 flex items-center gap-1">
                              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                              <span>{errors.fullName}</span>
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="lead-mobile"
                            className="block text-xs uppercase tracking-[0.14em] font-semibold text-[#1C1B19] mb-2"
                          >
                            Mobile Number (India) <span className="text-[#9E7B4F]">*</span>
                          </label>
                          <div className="relative flex">
                            <span className="inline-flex items-center px-3.5 bg-[#F3EFE8] border border-r-0 border-[#D5CBBF] rounded-l-sm text-xs font-semibold text-[#33302C]">
                              +91
                            </span>
                            <input
                              id="lead-mobile"
                              type="tel"
                              inputMode="numeric"
                              value={formData.mobile}
                              onChange={(e) => {
                                setFormData({ ...formData, mobile: e.target.value });
                                if (errors.mobile) setErrors({ ...errors, mobile: undefined });
                              }}
                              placeholder="98110 00000"
                              className={`w-full bg-white border rounded-r-sm px-4 py-3.5 text-sm text-[#1C1B19] placeholder:text-[#6B655D]/60 focus:outline-none focus:ring-2 focus:ring-[#9E7B4F]/40 ${
                                errors.mobile ? 'border-red-600' : 'border-[#D5CBBF]'
                              }`}
                            />
                          </div>
                          {errors.mobile && (
                            <p className="mt-1.5 text-xs text-red-700 flex items-center gap-1">
                              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                              <span>{errors.mobile}</span>
                            </p>
                          )}
                          <p className="mt-2 text-[11px] text-[#6B655D]">
                            We respect your privacy. Your number is used strictly for project
                            consultation.
                          </p>
                        </div>

                        <div>
                          <label
                            htmlFor="lead-city"
                            className="block text-xs uppercase tracking-[0.14em] font-semibold text-[#1C1B19] mb-2"
                          >
                            Current City / Region
                          </label>
                          <div className="relative">
                            <MapPin className="w-4 h-4 text-[#9E7B4F] absolute left-3.5 top-1/2 -translate-y-1/2" />
                            <select
                              id="lead-city"
                              value={formData.city}
                              onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                              className="w-full bg-white border border-[#D5CBBF] rounded-sm pl-10 pr-4 py-3.5 text-sm text-[#1C1B19] focus:outline-none focus:ring-2 focus:ring-[#9E7B4F]/40"
                            >
                              {PROJECT_CONFIG.ncrTargetCities.map((city) => (
                                <option key={city} value={city}>
                                  {city}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {step === 2 && (
                      <motion.div
                        key="step-2"
                        initial={{ opacity: 0, x: 12 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -12 }}
                        transition={{ duration: 0.25 }}
                        className="space-y-6"
                      >
                        {/* Preferred Configuration */}
                        <div>
                          <span className="block text-xs uppercase tracking-[0.14em] font-semibold text-[#1C1B19] mb-2.5">
                            Preferred Configuration
                          </span>
                          <div className="grid grid-cols-2 gap-3">
                            {['2 BHK', '3 BHK'].map((cfg) => (
                              <button
                                key={cfg}
                                type="button"
                                onClick={() => setFormData({ ...formData, configuration: cfg })}
                                className={`py-3.5 px-4 rounded-sm border text-sm font-medium transition-all cursor-pointer ${
                                  formData.configuration === cfg
                                    ? 'bg-[#1C1B19] text-white border-[#1C1B19]'
                                    : 'bg-white text-[#33302C] border-[#D5CBBF] hover:border-[#9E7B4F]'
                                }`}
                              >
                                {cfg} Residence
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Budget Range */}
                        <div>
                          <label
                            htmlFor="lead-budget"
                            className="block text-xs uppercase tracking-[0.14em] font-semibold text-[#1C1B19] mb-2"
                          >
                            Indicative Budget Range
                          </label>
                          <select
                            id="lead-budget"
                            value={formData.budgetRange}
                            onChange={(e) =>
                              setFormData({ ...formData, budgetRange: e.target.value })
                            }
                            className="w-full bg-white border border-[#D5CBBF] rounded-sm px-4 py-3.5 text-sm text-[#1C1B19] focus:outline-none focus:ring-2 focus:ring-[#9E7B4F]/40"
                          >
                            {BUDGET_OPTIONS.map((opt) => (
                              <option key={opt} value={opt}>
                                {opt}
                              </option>
                            ))}
                          </select>
                        </div>

                        {/* Buying Timeline */}
                        <div>
                          <label
                            htmlFor="lead-timeline"
                            className="block text-xs uppercase tracking-[0.14em] font-semibold text-[#1C1B19] mb-2"
                          >
                            Buying Timeline
                          </label>
                          <select
                            id="lead-timeline"
                            value={formData.timeline}
                            onChange={(e) =>
                              setFormData({ ...formData, timeline: e.target.value })
                            }
                            className="w-full bg-white border border-[#D5CBBF] rounded-sm px-4 py-3.5 text-sm text-[#1C1B19] focus:outline-none focus:ring-2 focus:ring-[#9E7B4F]/40"
                          >
                            {TIMELINE_OPTIONS.map((opt) => (
                              <option key={opt} value={opt}>
                                {opt}
                              </option>
                            ))}
                          </select>
                        </div>
                      </motion.div>
                    )}

                    {step === 3 && (
                      <motion.div
                        key="step-3"
                        initial={{ opacity: 0, x: 12 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -12 }}
                        transition={{ duration: 0.25 }}
                        className="space-y-6"
                      >
                        {/* Buying Purpose */}
                        <div>
                          <span className="block text-xs uppercase tracking-[0.14em] font-semibold text-[#1C1B19] mb-2.5">
                            Buying Purpose
                          </span>
                          <div className="grid grid-cols-2 gap-3">
                            {['Self-use', 'Investment'].map((purpose) => (
                              <button
                                key={purpose}
                                type="button"
                                onClick={() => setFormData({ ...formData, purpose })}
                                className={`py-3.5 px-4 rounded-sm border text-sm font-medium transition-all cursor-pointer ${
                                  formData.purpose === purpose
                                    ? 'bg-[#1C1B19] text-white border-[#1C1B19]'
                                    : 'bg-white text-[#33302C] border-[#D5CBBF] hover:border-[#9E7B4F]'
                                }`}
                              >
                                {purpose}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Site Visit */}
                        <div>
                          <span className="block text-xs uppercase tracking-[0.14em] font-semibold text-[#1C1B19] mb-2.5">
                            Interested in a Site Visit?
                          </span>
                          <div className="grid grid-cols-2 gap-3">
                            {['Yes', 'No'].map((choice) => (
                              <button
                                key={choice}
                                type="button"
                                onClick={() => setFormData({ ...formData, siteVisit: choice })}
                                className={`py-3.5 px-4 rounded-sm border text-sm font-medium transition-all cursor-pointer ${
                                  formData.siteVisit === choice
                                    ? 'bg-[#1C1B19] text-white border-[#1C1B19]'
                                    : 'bg-white text-[#33302C] border-[#D5CBBF] hover:border-[#9E7B4F]'
                                }`}
                              >
                                {choice === 'Yes' ? 'Yes, Schedule Visit' : 'No, Info Only'}
                              </button>
                            ))}
                          </div>
                          <p className="mt-2 text-[11px] text-[#6B655D]">
                            Outstation buyers from Delhi NCR can also opt for a live guided virtual
                            walkthrough.
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Navigation Buttons */}
                  <div className="mt-8 pt-6 border-t border-[#E7E1D6] flex items-center justify-between gap-4">
                    {step > 1 ? (
                      <button
                        type="button"
                        onClick={handlePrev}
                        className="inline-flex items-center gap-2 border border-[#D5CBBF] hover:border-[#1C1B19] text-[#1C1B19] text-xs uppercase tracking-[0.14em] font-medium px-5 py-3.5 rounded-sm transition-colors cursor-pointer"
                      >
                        <ArrowLeft className="w-4 h-4" />
                        <span>Previous</span>
                      </button>
                    ) : (
                      <div />
                    )}

                    {step < 3 ? (
                      <button
                        type="button"
                        onClick={handleNext}
                        className="inline-flex items-center gap-2 bg-[#9E7B4F] hover:bg-[#7F603A] text-white text-xs uppercase tracking-[0.16em] font-medium px-7 py-3.5 rounded-sm transition-colors cursor-pointer ml-auto"
                      >
                        <span>Next Step</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    ) : (
                      <button
                        type="submit"
                        className="inline-flex items-center gap-2 bg-[#1C1B19] hover:bg-[#33302C] text-white text-xs uppercase tracking-[0.16em] font-medium px-8 py-3.5 rounded-sm transition-colors cursor-pointer ml-auto shadow-md"
                      >
                        <span>Submit Enquiry</span>
                        <CheckCircle2 className="w-4 h-4 text-[#C6A97E]" />
                      </button>
                    )}
                  </div>
                </form>
              ) : (
                /* Premium Success Screen */
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-4"
                >
                  <div className="w-14 h-14 rounded-full bg-[#9E7B4F]/15 border border-[#9E7B4F]/30 flex items-center justify-center mx-auto text-[#9E7B4F]">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>

                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#9E7B4F] font-semibold mt-5">
                    Enquiry Registered • Ref {referenceId}
                  </p>
                  <h3 className="font-serif text-3xl font-semibold text-[#1C1B19] mt-1">
                    Thank You, {formData.fullName}
                  </h3>
                  <p className="text-sm text-[#6B655D] max-w-md mx-auto mt-2 leading-relaxed">
                    A senior Vyomora property advisor will reach out on{' '}
                    <strong className="text-[#1C1B19]">
                      +91 {normalizeIndianMobile(formData.mobile)}
                    </strong>{' '}
                    shortly with curated project details.
                  </p>

                  {/* Qualified Summary */}
                  <div className="mt-6 bg-[#F3EFE8] border border-[#E7E1D6] rounded-sm p-5 text-left grid sm:grid-cols-2 gap-3 text-xs">
                    <div>
                      <span className="text-[#6B655D]">City / Region:</span>{' '}
                      <strong className="text-[#1C1B19]">{formData.city}</strong>
                    </div>
                    <div>
                      <span className="text-[#6B655D]">Configuration:</span>{' '}
                      <strong className="text-[#1C1B19]">{formData.configuration}</strong>
                    </div>
                    <div>
                      <span className="text-[#6B655D]">Budget:</span>{' '}
                      <strong className="text-[#1C1B19]">{formData.budgetRange}</strong>
                    </div>
                    <div>
                      <span className="text-[#6B655D]">Timeline:</span>{' '}
                      <strong className="text-[#1C1B19]">{formData.timeline}</strong>
                    </div>
                    <div>
                      <span className="text-[#6B655D]">Purpose / Visit:</span>{' '}
                      <strong className="text-[#1C1B19]">
                        {formData.purpose} • Site Visit: {formData.siteVisit}
                      </strong>
                    </div>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={whatsappSummaryHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-[#1C1B19] hover:bg-[#33302C] text-white text-xs uppercase tracking-[0.14em] font-medium px-5 py-3.5 rounded-sm transition-colors"
                    >
                      <MessageCircle className="w-4 h-4 text-[#C6A97E]" />
                      <span>Continue on WhatsApp</span>
                    </a>

                    <button
                      type="button"
                      onClick={onBrochureClick}
                      className="inline-flex items-center gap-2 border border-[#D5CBBF] hover:border-[#1C1B19] text-[#1C1B19] text-xs uppercase tracking-[0.14em] font-medium px-5 py-3.5 rounded-sm transition-colors cursor-pointer"
                    >
                      <Download className="w-4 h-4 text-[#9E7B4F]" />
                      <span>Download Brochure</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center gap-1.5 text-xs text-[#6B655D] hover:text-[#1C1B19] px-3 py-2 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>New Enquiry</span>
                    </button>
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Submit Confirmation Pop-up Modal */}
      {showSuccessPopup && (
        <div
          className="fixed inset-0 z-50 bg-[#141311]/75 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Enquiry Submitted Confirmation"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="bg-[#FAF8F5] border border-[#E7E1D6] rounded-sm max-w-lg w-full p-6 sm:p-8 shadow-2xl relative"
          >
            <button
              type="button"
              onClick={() => setShowSuccessPopup(false)}
              aria-label="Close confirmation popup"
              className="absolute top-4 right-4 w-8 h-8 rounded-full hover:bg-[#E7E1D6] flex items-center justify-center text-[#1C1B19] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 rounded-full bg-[#9E7B4F]/15 border border-[#9E7B4F]/30 flex items-center justify-center text-[#9E7B4F] shrink-0">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#9E7B4F] font-semibold">
                  Enquiry Confirmed • Ref {referenceId}
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1B19]">
                  Thank You, {formData.fullName}
                </h3>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-[#6B655D] leading-relaxed">
              Your qualified enquiry for <strong className="text-[#1C1B19]">Vyomora, Hinjawadi</strong>{' '}
              has been registered. Here is what happens next:
            </p>

            {/* Conversion Process Steps (Matching Proposal Slide 6) */}
            <div className="mt-4 bg-[#F3EFE8] border border-[#E7E1D6] rounded-sm p-4 space-y-2.5 text-xs">
              <div className="flex items-center gap-2.5 text-[#1C1B19]">
                <span className="w-5 h-5 rounded-full bg-[#1C1B19] text-white text-[10px] flex items-center justify-center shrink-0">
                  1
                </span>
                <span>
                  <strong>Sales Team Notification:</strong> Shared with our Delhi NCR &amp; Pune
                  advisory desk ({formData.configuration} • {formData.city}).
                </span>
              </div>
              <div className="flex items-center gap-2.5 text-[#1C1B19]">
                <span className="w-5 h-5 rounded-full bg-[#9E7B4F] text-white text-[10px] flex items-center justify-center shrink-0">
                  2
                </span>
                <span>
                  <strong>WhatsApp / Phone Follow-up:</strong> Advisor connects on +91{' '}
                  {normalizeIndianMobile(formData.mobile)}.
                </span>
              </div>
              <div className="flex items-center gap-2.5 text-[#1C1B19]">
                <span className="w-5 h-5 rounded-full border border-[#9E7B4F] text-[#9E7B4F] text-[10px] flex items-center justify-center shrink-0">
                  3
                </span>
                <span>
                  <strong>Site Visit / Walkthrough:</strong>{' '}
                  {formData.siteVisit === 'Yes'
                    ? 'Scheduled as per your preferred date.'
                    : 'Digital floor plans & pricing shared first.'}
                </span>
              </div>
            </div>

            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <a
                href={whatsappSummaryHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 bg-[#1C1B19] hover:bg-[#33302C] text-white text-xs uppercase tracking-[0.14em] font-medium py-3.5 px-4 rounded-sm transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#C6A97E]" />
                <span>Connect on WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setShowSuccessPopup(false);
                  onBrochureClick();
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 border border-[#D5CBBF] hover:border-[#1C1B19] text-[#1C1B19] text-xs uppercase tracking-[0.14em] font-medium py-3.5 px-4 rounded-sm transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4 text-[#9E7B4F]" />
                <span>Get Brochure</span>
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
}
