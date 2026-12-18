import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "For Schools",
  description:
    "Explore how 8am helps school teams organize administration, academics, staff, and everyday operations in one connected platform.",
  alternates: { canonical: "/schools" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
