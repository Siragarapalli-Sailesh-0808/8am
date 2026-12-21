import Footer from "@/components/Footer";
import LegalDocument from "@/components/LegalDocument";
import StickyHeader from "@/components/StickyHeader";
import { loadLegalMarkdown } from "@/lib/legal";

export default async function PrivacyPage() {
  const markdown = await loadLegalMarkdown("privacy-policy.md");

  return (
    <main id="main-content" tabIndex={-1} className="w-full">
      <StickyHeader />
      <section className="bg-[#FBF8F1]">
        <div className="page-shell page-section-spacing">
          <LegalDocument markdown={markdown} />
        </div>
      </section>
      <Footer />
    </main>
  );
}
