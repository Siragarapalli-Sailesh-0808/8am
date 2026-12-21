import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Learn how Dotmornings Technologies Private Limited collects, uses, shares and protects personal data for the 8 AM institution platform under the DPDP Act 2023.",
  alternates: { canonical: "/privacy" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
