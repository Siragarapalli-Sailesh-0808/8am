import StickyHeader from "@/components/StickyHeader";
import Footer from "@/components/Footer";
import InstitutionsPageContent from "@/components/InstitutionsPageContent";

export default function InstitutionsPage() {
  return (
    <main id="main-content" tabIndex={-1} className="w-full">
      <StickyHeader />
      <InstitutionsPageContent />
      <Footer />
    </main>
  );
}
