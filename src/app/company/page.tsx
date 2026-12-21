import StickyHeader from "@/components/StickyHeader";
import Footer from "@/components/Footer";
import CompanyPageContent from "@/components/CompanyPageContent";

export default function CompanyPage() {
  return (
    <main id="main-content" tabIndex={-1} className="w-full">
      <StickyHeader />
      <CompanyPageContent />
      <Footer />
    </main>
  );
}
