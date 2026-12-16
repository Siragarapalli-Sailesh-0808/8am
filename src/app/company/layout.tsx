import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About 8am | Our Story, Mission & Vision",
  description:
    "Learn about 8am's story, mission, vision, and values as we create more connected digital experiences for schools, families, and educational communities.",
  alternates: { canonical: "/company" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
