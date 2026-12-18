import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ComponentType } from "react";
import CommunicationFeaturePage from "@/components/CommunicationFeaturePage";
import Footer from "@/components/Footer";
import SchoolManagementFeaturePage from "@/components/SchoolManagementFeaturePage";
import SmartTechnologyFeaturePage from "@/components/SmartTechnologyFeaturePage";
import StickyHeader from "@/components/StickyHeader";
import StudentManagementFeaturePage from "@/components/StudentManagementFeaturePage";
import TransportationFeaturePage from "@/components/TransportationFeaturePage";
import { FEATURE_GROUPS } from "@/lib/features";

type FeatureGroupPageProps = {
  params: Promise<{ group: string }>;
};

const FEATURE_PAGE_CONTENT: Record<string, ComponentType> = {
  "school-operations": SchoolManagementFeaturePage,
  "student-management": StudentManagementFeaturePage,
  communication: CommunicationFeaturePage,
  transportation: TransportationFeaturePage,
  "smart-technology": SmartTechnologyFeaturePage,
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
  const PageContent = FEATURE_PAGE_CONTENT[id];

  if (!featureGroup || !PageContent) {
    notFound();
  }

  return (
    <main className="w-full">
      <StickyHeader />
      <article>
        <PageContent />
      </article>
      <Footer />
    </main>
  );
}
