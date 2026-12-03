import type { Metadata } from "next";
import "./globals.css";
import { wedding } from "@/config/wedding";
export const metadata: Metadata = { title: wedding.seo.title, description: wedding.seo.description, openGraph: { title: wedding.seo.title, description: wedding.seo.description, type: "website" } };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
