import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About 8am | Our Story, Mission & Vision",
  description:
    "Learn how 8am helps schools and families stay connected with simple digital tools for everyday school work.",
  alternates: { canonical: "/company" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
