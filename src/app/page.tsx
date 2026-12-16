import StickyHeader from "@/components/StickyHeader";
import HeroSection from "@/components/HeroSection";
import IntroductionSection from "@/components/HomeContentSections";

export default function Home() {
  return (
    <main className="w-full">
      <StickyHeader />
      <HeroSection />
      <IntroductionSection />
    </main>
  );
}
