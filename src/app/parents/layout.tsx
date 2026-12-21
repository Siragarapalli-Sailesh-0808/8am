import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "For Parents",
  description:
    "Get institution announcements, attendance, fee details, learning and grade updates, and transport information in the 8am parent app.",
  alternates: { canonical: "/parents" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
