import type { Metadata } from "next";
import { FEATURE_MODULES_LIST } from "@/lib/features";

export const metadata: Metadata = {
  title: "About 8am",
  description:
    `Learn how 8am connects ${FEATURE_MODULES_LIST} for institutions and families.`,
  alternates: { canonical: "/company" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
