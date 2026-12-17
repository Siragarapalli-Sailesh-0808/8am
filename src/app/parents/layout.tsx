import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "For Parents",
  description:
    "Get school announcements, attendance and learning updates, fee details, and bus information in one parent app.",
  alternates: { canonical: "/parents" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
