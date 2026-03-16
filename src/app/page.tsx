import { Hero } from "@/components/sections/hero";
import ServicesOverview from "@/components/sections/services-overview";
import StatsSection from "@/components/sections/stats-section";
import Branchen from "@/components/sections/branchen";
import Testimonials from "@/components/sections/testimonials";
import TeamPreview from "@/components/sections/team-preview";
import CtaSection from "@/components/sections/cta-section";

export default function Home() {
  return (
    <>
      <Hero />
      <ServicesOverview />
      <StatsSection />
      <Branchen />
      <Testimonials />
      <TeamPreview />
      <CtaSection />
    </>
  );
}
