import StickyHeader from "@/components/StickyHeader";
import HeroSection from "@/components/HeroSection";
import Footer from "@/components/Footer";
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
      <IntroductionSection />
      <ExperienceSection />
      <Why8amSection />
      <VisionSection />
      <GetStartedSection />
      <Footer />
    </main>
  );
}
