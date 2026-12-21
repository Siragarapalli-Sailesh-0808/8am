import Footer from "@/components/Footer";
import StickyHeader from "@/components/StickyHeader";

export default function Loading() {
  return (
    <main id="main-content" tabIndex={-1} className="w-full">
      <StickyHeader />
      <section className="bg-[#FBF8F1] home-warm-background">
        <div className="page-hero page-shell flex flex-col justify-center py-16">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#927000] sm:text-xs">
            LOADING
          </p>
          <h1 className="mt-4 font-serif text-2xl font-bold text-[#222222] sm:text-3xl">
            Preparing the 8am page.
          </h1>
        </div>
      </section>
      <Footer />
    </main>
  );
}
