import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { AboutSection } from './components/AboutSection';
import { BuildingContractsSection } from './components/BuildingContractsSection';
import { BuildingPromoBanner } from './components/BuildingPromoBanner';
import { BuildingQuoteSection } from './components/BuildingQuoteSection';
import { ContactSection } from './components/ContactSection';
import { FaqSection } from './components/FaqSection';
import { FloatingActions } from './components/FloatingActions';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { Hero } from './components/Hero';
import { ImpactSection } from './components/ImpactSection';
import { Navbar } from './components/Navbar';
import { ReviewsSection } from './components/ReviewsSection';
import { ServiceAreasSection } from './components/ServiceAreasSection';
import { ServicesSection } from './components/ServicesSection';
import { TrustIndicatorsBanner } from './components/TrustIndicatorsBanner';
import {
  BUILDING_PROJECT_TYPES,
  BuildingProjectType,
  SERVICES,
} from './data/businessData';

export default function App() {
  const [selectedService, setSelectedService] = useState<string>(SERVICES[0].title);
  const [selectedLocation, setSelectedLocation] = useState<string>('');
  const [selectedProjectType, setSelectedProjectType] = useState<string>(
    BUILDING_PROJECT_TYPES[0].title
  );
  const [selectedConstructionMode, setSelectedConstructionMode] = useState<
    'New Construction' | 'Renovation'
  >('New Construction');

  const handleSelectProjectType = (project: BuildingProjectType) => {
    setSelectedProjectType(project.title);
    setSelectedConstructionMode(project.defaultMode);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-slate-900">
        <Navbar />
        <main>
          <Hero />
          <TrustIndicatorsBanner />
          <BuildingPromoBanner />
          <AboutSection />
          <ImpactSection />
          <ServicesSection onSelectService={setSelectedService} />
          <BuildingContractsSection onSelectProjectType={handleSelectProjectType} />
          <BuildingQuoteSection
            selectedProjectType={selectedProjectType}
            selectedConstructionMode={selectedConstructionMode}
          />
          <GallerySection />
          <ServiceAreasSection onSelectLocation={setSelectedLocation} />
          <ReviewsSection />
          <FaqSection />
          <ContactSection
            selectedService={selectedService}
            selectedLocation={selectedLocation}
          />
        </main>
        <Footer />
        <FloatingActions />
      </div>
    </MotionConfig>
  );
}
