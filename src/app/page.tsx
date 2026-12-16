import StickyHeader from "@/components/StickyHeader";
import HeroSection from "@/components/HeroSection";
import CorePillarsSection from "@/components/CorePillarsSection";
import PlatformHighlights from "@/components/PlatformHighlights";
import FaqSection from "@/components/FaqSection";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="w-full">
      <StickyHeader />
      <HeroSection />
      <CorePillarsSection />
      <PlatformHighlights />
      <FaqSection />
      <FinalCTA />
      <Footer />
    </main>
  );
}
