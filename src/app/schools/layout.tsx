import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "For Schools",
  description:
    "Manage students, staff, fees, transport, and parent communication in one easy-to-use school platform.",
  alternates: { canonical: "/schools" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
