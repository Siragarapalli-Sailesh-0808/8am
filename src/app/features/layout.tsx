import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Features",
  description:
    "Explore 8am ERP, finance, HR, transport, communication, admissions CRM, LMS, grade book, AI paper correction, and custom forms.",
  alternates: { canonical: "/features" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
