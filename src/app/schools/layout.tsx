import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "For Schools",
  description:
    "Centralized multi-branch administration, student & staff management, role-based access control, smart fees, LMS, AI voice calling, and real-time bus tracking.",
  alternates: { canonical: "/schools" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
