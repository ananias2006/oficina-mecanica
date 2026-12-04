import React, { useEffect, useState } from 'react';
import { NavLinkItem, SITE_CONFIG, ServiceId } from './config/siteConfig';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { AboutSection } from './components/AboutSection';
import { DifferentialsSection } from './components/DifferentialsSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FinalCtaSection } from './components/FinalCtaSection';
import { Footer } from './components/Footer';
import { ScheduleModal } from './components/ScheduleModal';
import { RevealSection } from './components/RevealSection';

const SECTION_IDS: NavLinkItem['id'][] = [
  'inicio',
  'servicos',
  'sobre',
  'depoimentos',
  'contato',
];

export default function App() {
  const [activeSection, setActiveSection] = useState<NavLinkItem['id']>('inicio');
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string>(
    SITE_CONFIG.services[0].title
  );

  useEffect(() => {
    const handleScrollSpy = () => {
      if (window.scrollY < 80) {
        setActiveSection('inicio');
        return;
      }
      let current: NavLinkItem['id'] = 'inicio';

      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 220) {
            current = id;
          }
        }
      }
      setActiveSection(current);
    };

    handleScrollSpy();
    window.addEventListener('scroll', handleScrollSpy, { passive: true });
    return () => window.removeEventListener('scroll', handleScrollSpy);
  }, []);

  const openScheduleModal = (serviceTitle?: string, _serviceId?: ServiceId) => {
    setSelectedService(serviceTitle || SITE_CONFIG.services[0].title);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#020B23] text-white overflow-x-hidden">
      <Navbar
        activeSection={activeSection}
        onOpenSchedule={() => openScheduleModal()}
      />

      <main>
        <HeroSection onOpenSchedule={() => openScheduleModal()} />

        <RevealSection>
          <ServicesSection
            onSelectService={(title, id) => openScheduleModal(title, id)}
          />
        </RevealSection>

        <RevealSection>
          <AboutSection />
        </RevealSection>

        <RevealSection>
          <DifferentialsSection />
        </RevealSection>

        <RevealSection>
          <TestimonialsSection />
        </RevealSection>

        <FinalCtaSection onOpenSchedule={() => openScheduleModal()} />
      </main>

      <Footer />

      <ScheduleModal
        isOpen={modalOpen}
        initialService={selectedService}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
