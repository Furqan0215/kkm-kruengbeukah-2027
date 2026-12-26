import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  MapPin,
  MessageSquareText,
  Sparkles,
  Target,
} from "lucide-react";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { ProkerGalleryLightbox } from "@/components/sections/ProkerGalleryLightbox";
import { AssetSlot } from "@/components/ui/AssetSlot";
import { AsteriskIcon } from "@/components/ui/AsteriskIcon";
import { ShareButton } from "@/components/ui/ShareButton";
import { StickerBadge, type StickerBadgeVariant } from "@/components/ui/StickerBadge";
import { prokerItems } from "@/data/proker";
import { siteConfig } from "@/data/site";
import type { ProkerStatus } from "@/types/content";

const PLACEHOLDER_SLUG = "__placeholder__";

const statusBadgeVariant: Record<ProkerStatus, StickerBadgeVariant> = {
  Perencanaan: "paper",
  Berjalan: "amber",
  Selesai: "lime",
};

interface ProkerDetailPageProps {
  params: Promise<{ slug: string }>;
}

/**
 * Dengan `cacheComponents: true` di Next.js 16, `generateStaticParams` wajib
 * mengembalikan minimal 1 param. Saat `prokerItems` masih kosong, kembalikan
 * `__placeholder__` dan tangani dengan `notFound()` di halaman.
 */
export function generateStaticParams() {
  if (prokerItems.length === 0) {
    return [{ slug: PLACEHOLDER_SLUG }];
  }

  return prokerItems.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: ProkerDetailPageProps): Promise<Metadata> {
  const { slug } = await params;

  if (slug === PLACEHOLDER_SLUG) {
    return {
      title: "Program Kerja Tidak Ditemukan",
      description: `Halaman program kerja ${siteConfig.programName} belum tersedia.`,
    };
  }

  const item = prokerItems.find((entry) => entry.slug === slug);

  if (!item) {
    return {
      title: "Program Kerja Tidak Ditemukan",
      description: `Halaman program kerja ${siteConfig.programName} tidak ditemukan.`,
    };
  }

  const ogImage =
    item.coverUrl.trim() ||
    siteConfig.assets.heroBackgroundUrl.trim() ||
    siteConfig.assets.logoUrl.trim();
  const fullTitle = `${item.title} | ${siteConfig.programName} ${siteConfig.year}`;

  return {
    title: item.title,
    description: item.summary,
    openGraph: {
      type: "article",
      locale: "id_ID",
      title: fullTitle,
      description: item.summary,
      ...(ogImage
        ? {
            images: [
              {
                url: ogImage,
                alt: item.title,
              },
            ],
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: item.summary,
      ...(ogImage ? { images: [ogImage] } : {}),
    },
  };
}

export default async function ProkerDetailPage({
  params,
}: ProkerDetailPageProps) {
  const { slug } = await params;

  if (slug === PLACEHOLDER_SLUG) {
    notFound();
  }

  const itemIndex = prokerItems.findIndex((entry) => entry.slug === slug);
  const item = itemIndex >= 0 ? prokerItems[itemIndex] : undefined;

  if (!item) {
    notFound();
  }

  const hasSiblingProker = prokerItems.length > 1;
  const prevProker = hasSiblingProker
    ? prokerItems[(itemIndex - 1 + prokerItems.length) % prokerItems.length]
    : null;
  const nextProker = hasSiblingProker
    ? prokerItems[(itemIndex + 1) % prokerItems.length]
    : null;

  const objectives = item.objectives ?? [];
  const outcomes = item.outcomes ?? [];
  const galleryUrls = item.galleryUrls ?? [];

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip">
      <Navbar basePath="/" />

      <main
        id="konten-utama"
        className="bg-blueprint-grid flex-1 py-10 sm:py-14 lg:py-16"
      >
        <div className="mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/#proker"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border-2 border-white/75 bg-emerald-dark/75 px-4 py-2 text-xs font-extrabold tracking-wide text-paper-surface uppercase shadow-[3px_3px_0_0_#081c18] transition-colors hover:border-lime-accent hover:text-lime-accent focus-visible:ring-2 focus-visible:ring-lime-accent"
            >
              <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Kembali ke Program Kerja</span>
            </Link>

            <ShareButton
              title={`${item.title} | ${siteConfig.programName} ${siteConfig.year}`}
              text={item.summary}
              label="Bagikan Proker"
              variant="dark"
            />
          </div>

          <article className="mt-8">
            <div className="flex flex-wrap items-center gap-2.5">
              <StickerBadge variant="emerald">
                <AsteriskIcon size={12} className="text-lime-accent" />
                {item.category}
              </StickerBadge>
              <StickerBadge variant={statusBadgeVariant[item.status]}>
                {item.status}
              </StickerBadge>
            </div>

            <h1 className="sticker-text-sm mt-4 text-3xl sm:text-4xl lg:text-5xl text-balance">
              {item.title}
            </h1>

            <div className="mt-5 flex flex-wrap gap-3 text-sm font-semibold text-paper-surface/90">
              <span className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-emerald-dark/65 px-3.5 py-2">
                <Calendar
                  className="h-4 w-4 shrink-0 text-lime-accent"
                  aria-hidden="true"
                />
                <span>{item.date}</span>
              </span>
              <span className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-emerald-dark/65 px-3.5 py-2">
                <MapPin
                  className="h-4 w-4 shrink-0 text-amber-flame"
                  aria-hidden="true"
                />
                <span>{item.location}</span>
              </span>
            </div>

            {/* Cover Utama */}
            <div className="mt-7 overflow-hidden rounded-2xl border-[3px] border-white bg-emerald-dark p-2 shadow-[6px_6px_0_0_#081c18]">
              <AssetSlot
                src={item.coverUrl}
                alt={`Sampul ${item.title}`}
                label="Foto Sampul Program Kerja"
                hint="Rasio 16:9 • images/proker"
                sizes="(max-width: 896px) 92vw, 820px"
                preload
                fetchPriority="high"
                className="aspect-[16/9] w-full rounded-xl"
              />
            </div>

            {/* Ringkasan */}
            <section className="sticker-card mt-8 p-6 sm:p-8">
              <h2 className="font-display text-2xl tracking-wide text-emerald-deep uppercase">
                Ringkasan Kegiatan
              </h2>
              <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-emerald-deep/90 sm:text-base">
                {item.summary}
              </p>
            </section>

            {/* Tujuan & Hasil (jika tersedia di data/proker.ts) */}
            {(objectives.length > 0 || outcomes.length > 0) && (
              <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
                {objectives.length > 0 && (
                  <section className="sticker-card p-6">
                    <div className="flex items-center gap-2">
                      <Target
                        className="h-5 w-5 shrink-0 text-emerald-deep"
                        aria-hidden="true"
                      />
                      <h2 className="font-display text-xl tracking-wide text-emerald-deep uppercase">
                        Tujuan Kegiatan
                      </h2>
                    </div>
                    <ul className="mt-4 space-y-2.5">
                      {objectives.map((objective, index) => (
                        <li
                          key={`${item.slug}-obj-${index}`}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-emerald-deep/90"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-emerald-deep"
                            aria-hidden="true"
                          />
                          <span>{objective}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}

                {outcomes.length > 0 && (
                  <section className="sticker-card p-6">
                    <div className="flex items-center gap-2">
                      <Sparkles
                        className="h-5 w-5 shrink-0 text-emerald-deep"
                        aria-hidden="true"
                      />
                      <h2 className="font-display text-xl tracking-wide text-emerald-deep uppercase">
                        Hasil &amp; Dampak
                      </h2>
                    </div>
                    <ul className="mt-4 space-y-2.5">
                      {outcomes.map((outcome, index) => (
                        <li
                          key={`${item.slug}-out-${index}`}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-emerald-deep/90"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-emerald-deep"
                            aria-hidden="true"
                          />
                          <span>{outcome}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}
              </div>
            )}

            {/* Galeri Tambahan (jika tersedia di data/proker.ts) */}
            {galleryUrls.length > 0 && (
              <section className="mt-8">
                <h2 className="font-display text-2xl tracking-wide text-lime-accent uppercase">
                  Dokumentasi Kegiatan
                </h2>
                <ProkerGalleryLightbox
                  slug={item.slug}
                  title={item.title}
                  galleryUrls={galleryUrls}
                />
              </section>
            )}

            {/* Navigasi Proker Sebelumnya / Berikutnya */}
            {hasSiblingProker && prevProker && nextProker && (
              <nav
                aria-label="Navigasi antar program kerja"
                className="mt-10 grid grid-cols-1 gap-4 border-t border-white/15 pt-8 sm:grid-cols-2"
              >
                <Link
                  href={`/proker/${prevProker.slug}`}
                  className="group flex min-h-[72px] flex-col justify-center rounded-2xl border-2 border-white/70 bg-emerald-dark/75 p-4 text-left shadow-[4px_4px_0_0_#081c18] transition-colors hover:border-lime-accent focus-visible:ring-2 focus-visible:ring-lime-accent"
                >
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-lime-accent uppercase">
                    <ArrowLeft className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Proker Sebelumnya</span>
                  </span>
                  <span className="mt-1 line-clamp-2 font-display text-lg tracking-wide text-paper-surface uppercase transition-colors group-hover:text-lime-accent">
                    {prevProker.title}
                  </span>
                </Link>

                <Link
                  href={`/proker/${nextProker.slug}`}
                  className="group flex min-h-[72px] flex-col items-end justify-center rounded-2xl border-2 border-white/70 bg-emerald-dark/75 p-4 text-right shadow-[4px_4px_0_0_#081c18] transition-colors hover:border-lime-accent focus-visible:ring-2 focus-visible:ring-lime-accent"
                >
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-lime-accent uppercase">
                    <span>Proker Berikutnya</span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </span>
                  <span className="mt-1 line-clamp-2 font-display text-lg tracking-wide text-paper-surface uppercase transition-colors group-hover:text-lime-accent">
                    {nextProker.title}
                  </span>
                </Link>
              </nav>
            )}

            {/* CTA Aspirasi & Kembali ke Daftar Proker */}
            <aside className="sticker-card-emerald mt-8 flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <p className="font-note text-xl text-lime-accent">
                  Punya saran atau masukan kegiatan?
                </p>
                <h2 className="mt-0.5 font-display text-xl tracking-wide text-paper-surface uppercase">
                  Sampaikan Aspirasi untuk {siteConfig.village}
                </h2>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-2.5">
                <Link
                  href="/#aspirasi"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border-2 border-white bg-lime-accent px-5 py-2 text-xs font-extrabold tracking-wide text-emerald-dark uppercase shadow-[3px_3px_0_0_#0b3b32] transition-transform hover:-translate-y-0.5 hover:bg-lime-hover focus-visible:ring-2 focus-visible:ring-lime-accent"
                >
                  <MessageSquareText className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Kirim Aspirasi</span>
                </Link>
                <Link
                  href="/#proker"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border-2 border-white/75 bg-emerald-deep px-4 py-2 text-xs font-extrabold tracking-wide text-paper-surface uppercase transition-colors hover:border-lime-accent hover:text-lime-accent focus-visible:ring-2 focus-visible:ring-lime-accent"
                >
                  <span>Semua Proker</span>
                </Link>
              </div>
            </aside>
          </article>
        </div>
      </main>

      <Footer basePath="/" />
    </div>
  );
}
