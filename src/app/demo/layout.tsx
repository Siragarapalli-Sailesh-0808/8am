import type { Metadata } from "next";
import { FEATURE_MODULES_LIST } from "@/lib/features";

export const metadata: Metadata = {
  title: "Book a Demo",
  description:
    `Request a personalized walkthrough of ${FEATURE_MODULES_LIST} for your institution.`,
  alternates: { canonical: "/demo" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
