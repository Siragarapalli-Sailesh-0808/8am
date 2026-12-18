import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "For Schools",
  description:
    "Manage school ERP, finance, HR, transport, communication, admissions CRM, LMS, grade book, AI paper correction, and custom forms in one platform.",
  alternates: { canonical: "/schools" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
