import StickyHeader from "@/components/StickyHeader";
import Footer from "@/components/Footer";
import DemoPageContent from "@/components/DemoPageContent";

export default function DemoPage() {
  return (
    <main id="main-content" tabIndex={-1} className="w-full">
      <StickyHeader />
      <DemoPageContent />
      <Footer />
    </main>
  );
}
