import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PracticeAreasSection } from './components/PracticeAreasSection';
import { AdvocateProfileSection } from './components/AdvocateProfileSection';
import { ConsultationBookingSection } from './components/ConsultationBookingSection';
import { ChambersFooterSection } from './components/ChambersFooterSection';
import { PRACTICE_AREAS } from './data/legalData';

export default function App() {
  const [selectedServiceId, setSelectedServiceId] = useState<string>(PRACTICE_AREAS[0].id);

  const scrollToConsultation = () => {
    const el = document.getElementById('consultation');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectServiceForBooking = (serviceId: string) => {
    setSelectedServiceId(serviceId);
    scrollToConsultation();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAF8] text-[#141918]">
      <Navbar onBookClick={scrollToConsultation} />

      <main className="flex-1">
        <HeroSection onBookClick={scrollToConsultation} />

        <PracticeAreasSection onSelectServiceForBooking={handleSelectServiceForBooking} />

        <AdvocateProfileSection onBookClick={scrollToConsultation} />

        <ConsultationBookingSection
          selectedServiceId={selectedServiceId}
          onServiceChange={setSelectedServiceId}
        />
      </main>

      <ChambersFooterSection />
    </div>
  );
}
