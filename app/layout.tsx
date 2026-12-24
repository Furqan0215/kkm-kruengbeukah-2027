import type { Metadata, Viewport } from "next";
import { Anton, Caveat, Plus_Jakarta_Sans } from "next/font/google";
import { siteConfig } from "@/data/site";
import "./globals.css";

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();

export const viewport: Viewport = {
  themeColor: "#0B3B32",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: {
    default: `${siteConfig.programName} ${siteConfig.year} | ${siteConfig.universityShort} ${siteConfig.cohort}`,
    template: `%s | ${siteConfig.programName} ${siteConfig.year}`,
  },
  description: siteConfig.description,
  keywords: [
    "KKM Desa Krueng Beukah",
    "KKM 2027",
    "Universitas Almuslim",
    "Umuslim Angkatan XXX",
    "Peusangan Selatan",
    "Kabupaten Bireuen",
    "Aceh",
    siteConfig.instagramHandle,
  ],
  authors: [
    {
      name: `${siteConfig.programName} — ${siteConfig.university} ${siteConfig.cohort}`,
      url: siteConfig.instagramUrl,
    },
  ],
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: `${siteConfig.programName} ${siteConfig.year}`,
    title: `${siteConfig.programName} ${siteConfig.year} | ${siteConfig.universityShort} ${siteConfig.cohort}`,
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.programName} ${siteConfig.year} | ${siteConfig.universityShort} ${siteConfig.cohort}`,
    description: siteConfig.description,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${anton.variable} ${plusJakartaSans.variable} ${caveat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-emerald-deep text-paper-surface font-sans">
        {children}
      </body>
    </html>
  );
}
