import type { Metadata } from "next";
import StickyHeader from "@/components/StickyHeader";
import HeroSection from "@/components/HeroSection";
import Footer from "@/components/Footer";
import FeatureGroupsSection from "@/components/FeatureGroupsSection";
import IntroductionSection, {
  ExperienceSection,
  GetStartedSection,
  VisionSection,
  Why8amSection,
} from "@/components/HomeContentSections";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <main id="main-content" tabIndex={-1} className="w-full">
      <StickyHeader />
      <HeroSection />
      <IntroductionSection />
      <ExperienceSection />
      <FeatureGroupsSection />
      <Why8amSection />
      <VisionSection />
      <GetStartedSection />
      <Footer />
    </main>
  );
}
