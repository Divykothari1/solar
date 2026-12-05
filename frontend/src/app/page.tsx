import { Hero } from "@/components/sections/Hero";
import { SolarCalculator } from "@/components/sections/SolarCalculator";
import { SolutionsGrid } from "@/components/sections/SolutionsGrid";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { ProjectPortfolio } from "@/components/sections/ProjectPortfolio";
import { LeadCaptureForm } from "@/components/sections/LeadCaptureForm";
import { FaqSection } from "@/components/sections/FaqSection";
import { OfficeMapSection } from "@/components/sections/OfficeMapSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <SolarCalculator />
      <SolutionsGrid />
      <HowItWorks />
      <ProjectPortfolio />
      <LeadCaptureForm />
      <FaqSection />
      <OfficeMapSection />
    </>
  );
}