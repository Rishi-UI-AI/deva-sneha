import type { Metadata } from "next";
import "./globals.css";
import { wedding } from "@/config/wedding";

const siteUrl = "https://deva-sneha.vercel.app";
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: wedding.seo.title,
  description: wedding.seo.description,
  openGraph: {
    title: wedding.seo.title,
    description: "Join Devashish & Sneha for their Reception Celebration on 09 December 2026 at Damini Lawns, Pune.",
    url: siteUrl,
    siteName: "Devashish & Sneha Wedding Invitation",
    type: "website",
    locale: "en_IN",
    images: [{ url: "/wedding-share.jpg", width: 1200, height: 630, alt: "Devashish and Sneha — Reception Celebration, 09 December 2026" }],
  },
  twitter: {
    card: "summary_large_image",
    title: wedding.seo.title,
    description: wedding.seo.description,
    images: ["/wedding-share.jpg"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
