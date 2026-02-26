import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import { AnnouncementBanner } from "@/components/layout/AnnouncementBanner";
import { NavbarShell } from "@/components/layout/NavbarShell";
import { Footer } from "@/components/layout/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Update NEXT_PUBLIC_SITE_URL in .env.local before deploying
export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ),
  title: {
    default: "Stitch & Sass — Needlepoint with Personality",
    template: "%s | Stitch & Sass",
  },
  description:
    "Needlepoint canvases, kits, and accessories for every level. The hobby you never knew you needed.",
  openGraph: {
    type: "website",
    siteName: "Stitch & Sass",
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
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Providers>
          <AnnouncementBanner />
          <NavbarShell />
          <main>{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
