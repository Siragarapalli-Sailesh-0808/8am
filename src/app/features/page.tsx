import StickyHeader from "@/components/StickyHeader";
import Footer from "@/components/Footer";
import FeaturesPageContent from "@/components/FeaturesPageContent";

export default function FeaturesPage() {
  return (
    <main id="main-content" tabIndex={-1} className="w-full">
      <StickyHeader />
      <FeaturesPageContent />
      <Footer />
    </main>
  );
}
