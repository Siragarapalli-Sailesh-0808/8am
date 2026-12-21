import type { Metadata, Viewport } from "next";
import { Josefin_Sans, Poppins } from "next/font/google";
import HashScrollHandler from "@/components/HashScrollHandler";
import MotionProvider from "@/components/MotionProvider";
import { FEATURE_MODULES_LIST } from "@/lib/features";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const josefinSans = Josefin_Sans({
  variable: "--font-josefin",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const description = `8am connects ${FEATURE_MODULES_LIST} in one institution platform.`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "8AM | Connected Institution Platform",
    template: "%s | 8AM",
  },
  description,
  openGraph: {
    type: "website",
    siteName: "8AM",
    title: "8AM | Connected Institution Platform",
    description,
    images: [{ url: "/media/hero-poster.jpg", width: 1280, height: 720 }],
  },
  twitter: { card: "summary_large_image" },
  icons: {
    icon: [
      { url: "/media/icon-192.png?v=2", sizes: "192x192", type: "image/png" },
    ],
    apple: "/media/apple-icon.png?v=2",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F8F7F2",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${josefinSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[var(--background)] text-[var(--foreground)]">
        <noscript>
          <style
            dangerouslySetInnerHTML={{
              __html:
                ".motion-enter{opacity:1!important;transform:none!important}.motion-word{overflow:visible!important}",
            }}
          />
        </noscript>
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <MotionProvider>
          <HashScrollHandler />
          {children}
        </MotionProvider>
      </body>
    </html>
  );
}
