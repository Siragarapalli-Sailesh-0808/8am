import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "For Parents",
  description:
    "Stay connected with school announcements, live bus tracking, RFID updates, online fee payments, auto-debits, LMS learning progress, and AI voice alerts.",
  alternates: { canonical: "/parents" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
