
import type { Metadata } from "next";
import "@fontsource/space-grotesk/400.css";
import "@fontsource/space-grotesk/700.css";
import "@fontsource/manrope/400.css";
import "@fontsource/manrope/600.css";
import "./globals.css";

import { site } from "@/config/site";
import GoogleAnalytics from "@/components/GoogleAnalytics";

export const metadata: Metadata = {
  title: "INTELLLX | Something Extraordinary Is Coming",
  description:
    "INTELLLX is creating the next generation of digital experiences, custom websites, AI integrations, and business automation.",
  authors: [{ name: site.name }],
  metadataBase: new URL("https://intelllx.com"),
  alternates: {
    canonical: "https://intelllx.com",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://intelllx.com",
    siteName: "INTELLLX",
    title: "INTELLLX | Something Extraordinary Is Coming",
    description:
      "A new digital experience is on its way. Custom websites, AI, and intelligent business solutions.",
  },
  twitter: {
    card: "summary_large_image",
    title: "INTELLLX | Coming Soon",
    description:
      "We're building something extraordinary.",
  },
  icons: {
    icon: "/favicon-32x32.png",
    shortcut: "/favicon-32x32.png",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className="min-h-screen bg-[#050816] text-white"
        style={{ fontFamily: "'Manrope', sans-serif" }}
      >
        <GoogleAnalytics measurementId="G-8J18HLB8FS" />
        <main className="min-h-screen">{children}</main>
      </body>
    </html>
  );
}
