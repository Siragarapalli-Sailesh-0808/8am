import StickyHeader from "@/components/StickyHeader";
import Footer from "@/components/Footer";
import ParentsPageContent from "@/components/ParentsPageContent";

export default function ParentsPage() {
  return (
    <main id="main-content" tabIndex={-1} className="w-full">
      <StickyHeader />
      <ParentsPageContent />
      <Footer />
    </main>
  );
}
