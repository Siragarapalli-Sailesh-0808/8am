import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "8AM is building the all-in-one operating system for Indian schools—uniting administration, smart fees, LMS, AI voice automation, and live transport.",
  alternates: { canonical: "/company" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
