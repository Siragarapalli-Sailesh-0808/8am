import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Features",
  description:
    "Explore 8AM school administration, academics, transportation, communication, fee management, and AI-powered automation.",
  alternates: { canonical: "/features" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
