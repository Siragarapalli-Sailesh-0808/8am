import StickyHeader from "@/components/StickyHeader";
import ContactPageContent from "@/components/ContactPageContent";
import Footer from "@/components/Footer";

export default function ContactPage() {
  return (
    <main id="main-content" tabIndex={-1} className="w-full">
      <StickyHeader />
      <ContactPageContent />
      <Footer />
    </main>
  );
}
