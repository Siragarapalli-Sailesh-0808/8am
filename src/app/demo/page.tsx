import StickyHeader from "@/components/StickyHeader";
import Footer from "@/components/Footer";
import DemoPageContent from "@/components/DemoPageContent";

export default function DemoPage() {
  return (
    <main className="w-full">
      <StickyHeader />
      <DemoPageContent />
      <Footer />
    </main>
  );
}
