import type { Metadata } from "next";
import { FEATURE_MODULES_LIST } from "@/lib/features";

export const metadata: Metadata = {
  title: "Features",
  description:
    `Explore 8am ${FEATURE_MODULES_LIST} and see how the modules work together.`,
  alternates: { canonical: "/features" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
