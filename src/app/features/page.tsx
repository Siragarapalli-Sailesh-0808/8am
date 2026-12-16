import StickyHeader from "@/components/StickyHeader";
import Footer from "@/components/Footer";
import FeaturesPageContent from "@/components/FeaturesPageContent";

export default function FeaturesPage() {
  return (
    <main className="w-full">
      <StickyHeader />
      <FeaturesPageContent />
      <Footer />
    </main>
  );
}
