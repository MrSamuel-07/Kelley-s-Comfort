import { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import {
  ProblemSection,
  ProofSection,
  ServicesSection,
  StepsSection,
  TrustStrip,
} from './components/TrustAndSections';
import { BookingSection } from './components/BookingSection';
import { FaqSection, FinalCta, FooterAndDock } from './components/FaqAndFooter';

export default function App() {
  const [selectedService, setSelectedService] = useState<string>('');

  const handleSelectServiceFromCard = (service: string) => {
    setSelectedService(service);
    const bookEl = document.getElementById('book');
    if (bookEl) {
      bookEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <div className="wrap">
          <TrustStrip />
          <ProblemSection />
          <ServicesSection onSelectService={handleSelectServiceFromCard} />
          <StepsSection />
          <ProofSection />
          <BookingSection
            selectedService={selectedService}
            onSelectService={setSelectedService}
          />
          <FaqSection />
          <FinalCta />
        </div>
      </main>
      <FooterAndDock />
    </>
  );
}
