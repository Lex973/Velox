import { ApproachSection } from '@/components/sections/ApproachSection';
import { CasesSection } from '@/components/sections/CasesSection';
import { ContactSection } from '@/components/sections/ContactSection';
import { GrowthCockpitSection } from '@/components/sections/GrowthCockpitSection';
import { HeroSection } from '@/components/sections/HeroSection';
import { ProcessSection } from '@/components/sections/ProcessSection';
import { ProofSection, FaqSection } from '@/components/sections/ProofSection';
import { ServicesSection } from '@/components/sections/ServicesSection';

export const HomePage = () => (
  <>
    <HeroSection />
    <GrowthCockpitSection />
    <ServicesSection />
    <CasesSection />
    <ApproachSection />
    <ProcessSection />
    <ProofSection />
    <FaqSection />
    <ContactSection />
  </>
);
