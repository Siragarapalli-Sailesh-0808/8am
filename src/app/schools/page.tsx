import StickyHeader from "@/components/StickyHeader";
import Footer from "@/components/Footer";
import SchoolsPageContent from "@/components/SchoolsPageContent";

export default function SchoolsPage() {
  return (
    <main className="w-full">
      <StickyHeader />
      <SchoolsPageContent />
      <Footer />
    </main>
  );
}
