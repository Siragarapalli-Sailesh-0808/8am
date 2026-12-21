import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Footer from "@/components/Footer";
import FeatureModulePage from "@/components/FeatureModulePage";
import StickyHeader from "@/components/StickyHeader";
import { FEATURE_MODULES } from "@/lib/features";

type FeatureGroupPageProps = {
  params: Promise<{ group: string }>;
};

const getFeatureModule = (id: string) =>
  FEATURE_MODULES.find((featureModule) => featureModule.id === id);

export const dynamicParams = false;

export function generateStaticParams() {
  return FEATURE_MODULES.map(({ id }) => ({ group: id }));
}

export async function generateMetadata({
  params,
}: FeatureGroupPageProps): Promise<Metadata> {
  const { group: id } = await params;
  const featureModule = getFeatureModule(id);

  if (!featureModule) {
    notFound();
  }

  return {
    title: featureModule.title,
    description: featureModule.description,
    alternates: { canonical: `/features/${featureModule.id}` },
  };
}

export default async function FeatureGroupPage({
  params,
}: FeatureGroupPageProps) {
  const { group: id } = await params;
  const featureModule = getFeatureModule(id);

  if (!featureModule) {
    notFound();
  }

  return (
    <main id="main-content" tabIndex={-1} className="w-full">
      <StickyHeader />
      <article>
        <FeatureModulePage module={featureModule} />
      </article>
      <Footer />
    </main>
  );
}
