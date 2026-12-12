import React from 'react';
import { HeroSlider } from '@/components/HeroSlider';
import { ServiceRequestSection } from '@/components/ServiceRequestSection';
import { ServicesSection } from '@/components/ServicesSection';
import { BrainShowcaseSection } from '@/components/BrainShowcaseSection';
import { PrepGuideSection } from '@/components/PrepGuideSection';
import { FaqSection } from '@/components/FaqSection';
import {
  CommonSymptomsSection,
  ServiceProcessSection,
  TrustHighlightsBar,
  VehicleGroupsSection,
  WhySarigulSection,
} from '@/components/HomeRichSections';

export default function HomePage() {
  return (
    <>
      <HeroSlider />
      <TrustHighlightsBar />
      <ServiceRequestSection />
      <ServicesSection />
      <CommonSymptomsSection />
      <BrainShowcaseSection />
      <ServiceProcessSection />
      <VehicleGroupsSection />
      <PrepGuideSection />
      <WhySarigulSection />
      <FaqSection />
    </>
  );
}
