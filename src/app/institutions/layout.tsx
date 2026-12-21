import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "For Institutions",
  description:
    "Explore how 8am helps institution teams organize administration, academics, staff, and everyday operations in one connected platform.",
  alternates: { canonical: "/institutions" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
