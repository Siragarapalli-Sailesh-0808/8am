import StickyHeader from "@/components/StickyHeader";
import Footer from "@/components/Footer";
import ParentsPageContent from "@/components/ParentsPageContent";

export default function ParentsPage() {
  return (
    <main className="w-full">
      <StickyHeader />
      <ParentsPageContent />
      <Footer />
    </main>
  );
}
