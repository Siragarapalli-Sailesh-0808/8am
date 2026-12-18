import StickyHeader from "@/components/StickyHeader";
import HeroSection from "@/components/HeroSection";
import Footer from "@/components/Footer";
import FeatureGroupsSection from "@/components/FeatureGroupsSection";
import SchoolJuggleShowcase from "@/components/SchoolJuggleShowcase";
import IntroductionSection, {
  ExperienceSection,
  GetStartedSection,
  VisionSection,
  Why8amSection,
} from "@/components/HomeContentSections";

export default function Home() {
  return (
    <main className="w-full">
      <StickyHeader />
      <HeroSection />
      <SchoolJuggleShowcase />
      <IntroductionSection />
      <ExperienceSection />
      <FeatureGroupsSection desktopColumns={5} squareCards />
      <Why8amSection />
      <VisionSection />
      <GetStartedSection />
      <Footer />
    </main>
  );
}
