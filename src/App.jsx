import { useState } from 'react';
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
import { ResidenceModal, BrochureModal } from './components/Modals';
import { trackMetaEvent } from './utils/tracking';

export default function App() {
  const [selectedResidence, setSelectedResidence] = useState(null);
  const [brochureOpen, setBrochureOpen] = useState(false);
  const [preselectedConfig, setPreselectedConfig] = useState(null);
  const [preselectedSiteVisit, setPreselectedSiteVisit] = useState(null);

  const scrollToEnquiry = ({ config = null, siteVisit = null } = {}) => {
    if (config) setPreselectedConfig(config);
    if (siteVisit) setPreselectedSiteVisit(siteVisit);
    const el = document.querySelector('#enquire');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToResidences = () => {
    const el = document.querySelector('#residences');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1C1B19]">
      <Navbar onEnquireClick={() => scrollToEnquiry()} />

      <main>
        <Hero
          onExploreClick={scrollToResidences}
          onBrochureClick={() => setBrochureOpen(true)}
          onEnquireClick={() => scrollToEnquiry()}
          onSiteVisitClick={() => scrollToEnquiry({ siteVisit: 'Yes' })}
        />

        <ProjectOverview onEnquireClick={() => scrollToEnquiry()} />

        <ResidencesSection
          onViewDetails={(res) => {
            setSelectedResidence(res);
            trackMetaEvent('ViewContent', { content_name: res.name });
          }}
          onEnquireResidence={(cfg) => scrollToEnquiry({ config: cfg })}
        />

        <AmenitiesSection />

        <LocationSection onSiteVisitClick={() => scrollToEnquiry({ siteVisit: 'Yes' })} />

        <GallerySection />

        <LeadQualificationForm
          preselectedConfig={preselectedConfig}
          preselectedSiteVisit={preselectedSiteVisit}
          onBrochureClick={() => setBrochureOpen(true)}
        />
      </main>

      <Footer />

      <FloatingActions />

      <ResidenceModal
        residence={selectedResidence}
        onClose={() => setSelectedResidence(null)}
        onEnquire={(cfg) => scrollToEnquiry({ config: cfg })}
      />

      <BrochureModal
        open={brochureOpen}
        onClose={() => setBrochureOpen(false)}
        onProceedToEnquiry={() => scrollToEnquiry()}
      />
    </div>
  );
}
