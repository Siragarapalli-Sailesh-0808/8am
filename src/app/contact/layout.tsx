import type { Metadata } from "next";
import { FEATURE_MODULES_LIST } from "@/lib/features";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    `Contact the 8am team about ${FEATURE_MODULES_LIST} or arrange a personalized walkthrough.`,
  alternates: { canonical: "/contact" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
