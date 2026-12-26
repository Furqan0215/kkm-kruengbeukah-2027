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

function resolveSiteUrl(): string | null {
  const explicitUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicitUrl) {
    return explicitUrl.replace(/\/+$/, "");
  }

  const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (productionHost) {
    return `https://${productionHost.replace(/^https?:\/\//, "").replace(/\/+$/, "")}`;
  }

  const previewHost = process.env.VERCEL_URL?.trim();
  if (previewHost) {
    return `https://${previewHost.replace(/^https?:\/\//, "").replace(/\/+$/, "")}`;
  }

  return null;
}

function resolveMetadataBase(): URL | undefined {
  const siteUrl = resolveSiteUrl();
  if (!siteUrl) return undefined;
  try {
    return new URL(siteUrl);
  } catch {
    return undefined;
  }
}

const metadataBase = resolveMetadataBase();
const resolvedSiteUrl = resolveSiteUrl();
const logoUrl = siteConfig.assets.logoUrl.trim();
const defaultOgImage = siteConfig.assets.heroBackgroundUrl.trim() || logoUrl;
const siteTitle = `${siteConfig.programName} ${siteConfig.year} | ${siteConfig.universityShort} ${siteConfig.cohort}`;

export const viewport: Viewport = {
  themeColor: "#0B3B32",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  ...(metadataBase ? { metadataBase } : {}),
  title: {
    default: siteTitle,
    template: `%s | ${siteConfig.programName} ${siteConfig.year}`,
  },
  description: siteConfig.description,
  ...(logoUrl
    ? {
        icons: {
          icon: logoUrl,
          shortcut: logoUrl,
          apple: logoUrl,
        },
      }
    : {}),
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
    title: siteTitle,
    description: siteConfig.description,
    ...(defaultOgImage
      ? {
          images: [
            {
              url: defaultOgImage,
              alt: siteTitle,
            },
          ],
        }
      : {}),
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteConfig.description,
    ...(defaultOgImage ? { images: [defaultOgImage] } : {}),
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: `${siteConfig.programName} ${siteConfig.year}`,
    alternateName: siteConfig.shortTitle,
    description: siteConfig.description,
    ...(resolvedSiteUrl ? { url: resolvedSiteUrl } : {}),
    ...(logoUrl
      ? {
          logo: resolvedSiteUrl
            ? `${resolvedSiteUrl}${logoUrl.startsWith("/") ? logoUrl : `/${logoUrl}`}`
            : logoUrl,
        }
      : {}),
    sameAs: [siteConfig.instagramUrl],
    parentOrganization: {
      "@type": "CollegeOrUniversity",
      name: siteConfig.university,
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: siteConfig.district,
      addressRegion: `${siteConfig.regency}, ${siteConfig.province}`,
      addressCountry: "ID",
    },
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: `${siteConfig.programName} ${siteConfig.year}`,
    alternateName: siteConfig.shortTitle,
    description: siteConfig.description,
    inLanguage: "id-ID",
    ...(resolvedSiteUrl ? { url: resolvedSiteUrl } : {}),
  };

  const jsonLdString = JSON.stringify([
    organizationJsonLd,
    websiteJsonLd,
  ]).replace(/</g, "\\u003c");

  return (
    <html
      lang="id"
      className={`${anton.variable} ${plusJakartaSans.variable} ${caveat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-emerald-deep text-paper-surface font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdString }}
        />
        {children}
      </body>
    </html>
  );
}
