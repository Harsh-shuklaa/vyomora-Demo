import { useState, useEffect, useCallback } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProjectOverview from './components/ProjectOverview';
import ResidencesSection from './components/ResidencesSection';
import AmenitiesSection from './components/AmenitiesSection';
import LocationSection from './components/LocationSection';
import GallerySection from './components/GallerySection';
import LeadQualificationForm from './components/LeadQualificationForm';
import FloatingActions from './components/FloatingActions';
import Footer from './components/Footer';
import EnquiryModal from './components/EnquiryModal';
import { ResidenceModal, BrochureModal } from './components/Modals';
import { trackMetaEvent } from './utils/tracking';

const SESSION_POPUP_KEY = 'vyomora_auto_popup_shown';

export default function App() {
  const [selectedResidence, setSelectedResidence] = useState(null);
  const [brochureOpen, setBrochureOpen] = useState(false);
  const [enquiryModal, setEnquiryModal] = useState({
    open: false,
    config: '2 BHK',
    source: 'Enquire Now',
  });

  const anyModalOpen = Boolean(selectedResidence || brochureOpen || enquiryModal.open);

  const openEnquiryModal = useCallback(({ config = '2 BHK', source = 'Enquire Now' } = {}) => {
    setSelectedResidence(null);
    setBrochureOpen(false);
    setEnquiryModal({ open: true, config, source });
  }, []);

  const closeEnquiryModal = useCallback(() => {
    setEnquiryModal((prev) => ({ ...prev, open: false }));
  }, []);

  // 15-second automatic popup (once per browser session, never if another modal is open)
  useEffect(() => {
    try {
      if (sessionStorage.getItem(SESSION_POPUP_KEY)) return;
    } catch {
      // Ignore storage access errors
    }

    const timer = setTimeout(() => {
      try {
        if (sessionStorage.getItem(SESSION_POPUP_KEY)) return;
      } catch {
        // Ignore
      }
      setEnquiryModal((prev) => {
        if (prev.open) return prev;
        try {
          sessionStorage.setItem(SESSION_POPUP_KEY, 'true');
        } catch {
          // Ignore
        }
        return { open: true, config: '2 BHK', source: 'Auto 15s' };
      });
    }, 15000);

    return () => clearTimeout(timer);
  }, []);

  // Desktop exit-intent trigger (once per session, only if no modal is currently open)
  useEffect(() => {
    const handleMouseLeave = (e) => {
      if (window.innerWidth < 1024) return;
      if (e.clientY > 10) return;
      if (anyModalOpen) return;

      try {
        if (sessionStorage.getItem(SESSION_POPUP_KEY)) return;
        sessionStorage.setItem(SESSION_POPUP_KEY, 'true');
      } catch {
        // Ignore
      }

      setEnquiryModal({ open: true, config: '2 BHK', source: 'Exit Intent' });
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, [anyModalOpen]);

  const scrollToResidences = () => {
    const el = document.querySelector('#residences');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1C1B19]">
      <Navbar onEnquireClick={() => openEnquiryModal({ source: 'Navbar Enquire Now' })} />

      <main>
        <Hero
          onExploreClick={scrollToResidences}
          onBrochureClick={() => {
            setEnquiryModal((p) => ({ ...p, open: false }));
            setBrochureOpen(true);
          }}
          onEnquireClick={() => openEnquiryModal({ source: 'Request a Callback' })}
          onSiteVisitClick={() => openEnquiryModal({ source: 'Book a Site Visit' })}
        />

        <ProjectOverview
          onEnquireClick={() => openEnquiryModal({ source: 'Project Overview' })}
        />

        <ResidencesSection
          onViewDetails={(res) => {
            setEnquiryModal((p) => ({ ...p, open: false }));
            setSelectedResidence(res);
            trackMetaEvent('ViewContent', { content_name: res.name });
          }}
          onEnquireResidence={(cfg) =>
            openEnquiryModal({ config: cfg, source: `${cfg} Enquire Now` })
          }
        />

        <AmenitiesSection />

        <LocationSection
          onSiteVisitClick={() => openEnquiryModal({ source: 'Book a Site Visit' })}
        />

        <GallerySection />

        <LeadQualificationForm
          onBrochureClick={() => {
            setEnquiryModal((p) => ({ ...p, open: false }));
            setBrochureOpen(true);
          }}
        />
      </main>

      <Footer />

      <FloatingActions />

      <ResidenceModal
        residence={selectedResidence}
        onClose={() => setSelectedResidence(null)}
        onEnquire={(cfg) => openEnquiryModal({ config: cfg, source: `${cfg} Details` })}
      />

      <BrochureModal
        open={brochureOpen}
        onClose={() => setBrochureOpen(false)}
        onProceedToEnquiry={() => openEnquiryModal({ source: 'Brochure Request' })}
      />

      <EnquiryModal
        open={enquiryModal.open}
        onClose={closeEnquiryModal}
        initialConfig={enquiryModal.config}
        triggerSource={enquiryModal.source}
      />
    </div>
  );
}
