import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Footer from "@/components/Footer";
import StickyHeader from "@/components/StickyHeader";
import { FEATURE_GROUPS } from "@/lib/features";

type FeatureGroupPageProps = {
  params: Promise<{ group: string }>;
};

const getFeatureGroup = (id: string) =>
  FEATURE_GROUPS.find((featureGroup) => featureGroup.id === id);

export const dynamicParams = false;

export function generateStaticParams() {
  return FEATURE_GROUPS.map(({ id }) => ({ group: id }));
}

export async function generateMetadata({
  params,
}: FeatureGroupPageProps): Promise<Metadata> {
  const { group: id } = await params;
  const featureGroup = getFeatureGroup(id);

  if (!featureGroup) {
    notFound();
  }

  return {
    title: featureGroup.title,
    description: featureGroup.description,
  };
}

export default async function FeatureGroupPage({
  params,
}: FeatureGroupPageProps) {
  const { group: id } = await params;
  const featureGroup = getFeatureGroup(id);

  if (!featureGroup) {
    notFound();
  }

  return (
    <main className="w-full">
      <StickyHeader />
      <article>
        <section className="home-warm-background bg-[#FBF8F1] py-14 md:py-20">
          <div className="mx-auto max-w-6xl px-5 md:px-8">
            <Link
              href="/features"
              className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-[#746A55] transition-colors hover:text-[#927000]"
            >
              <ArrowLeft aria-hidden="true" className="h-4 w-4" />
              All features
            </Link>
            <p className="mb-3 text-[10px] font-semibold tracking-[0.2em] text-[#927000] sm:text-xs">
              PLATFORM CAPABILITY
            </p>
            <h1 className="max-w-3xl font-serif text-4xl font-bold leading-tight text-[#222222] sm:text-5xl">
              {featureGroup.title}
            </h1>
            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[#57534E] sm:text-base md:text-lg">
              {featureGroup.description}
            </p>
          </div>
        </section>

        <section className="bg-white py-14 md:py-20">
          <div className="mx-auto max-w-6xl px-5 md:px-8">
            <div className="mb-9 max-w-2xl">
              <p className="mb-3 text-[10px] font-semibold tracking-[0.2em] text-[#927000] sm:text-xs">
                INCLUDED FEATURES
              </p>
              <h2 className="font-serif text-3xl font-bold leading-tight text-[#222222] sm:text-4xl">
                What this area includes
              </h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {featureGroup.features.map((feature) => (
                <article
                  key={feature.title}
                  className="rounded-2xl border border-[#E8E2D3] bg-white p-5 sm:p-6"
                >
                  <span
                    aria-hidden="true"
                    className="mb-4 block h-1 w-10 rounded-full bg-[#F3C844]"
                  />
                  <h3 className="font-serif text-lg font-bold text-[#222222]">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
                    {feature.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="home-warm-background bg-[#F3F0E8] py-14 md:py-20">
          <div className="mx-auto max-w-3xl px-5 text-center md:px-8">
            <p className="mb-3 text-[10px] font-semibold tracking-[0.2em] text-[#927000] sm:text-xs">
              MORE DETAILS COMING SOON
            </p>
            <h2 className="font-serif text-3xl font-bold leading-tight text-[#222222] sm:text-4xl">
              We&apos;re building a deeper look at {featureGroup.title.toLowerCase()}.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#57534E] sm:text-base">
              This page will be expanded with more details about how these
              features work.
            </p>
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href="/features"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#222222] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#4A4538]"
              >
                Explore all features
                <ArrowRight aria-hidden="true" className="h-4 w-4 text-[#F3C844]" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-lg border border-[#D8D1C4] bg-white/70 px-5 py-3 text-sm font-medium text-[#222222] transition-colors hover:border-[#927000] hover:text-[#927000]"
              >
                Contact us
              </Link>
            </div>
          </div>
        </section>
      </article>
      <Footer />
    </main>
  );
}
