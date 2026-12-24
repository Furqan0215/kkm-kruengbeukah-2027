import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  MapPin,
  Sparkles,
  Target,
} from "lucide-react";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { AssetSlot } from "@/components/ui/AssetSlot";
import { AsteriskIcon } from "@/components/ui/AsteriskIcon";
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

  return {
    title: item.title,
    description: item.summary,
    openGraph: {
      type: "article",
      locale: "id_ID",
      title: `${item.title} | ${siteConfig.programName} ${siteConfig.year}`,
      description: item.summary,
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

  const item = prokerItems.find((entry) => entry.slug === slug);

  if (!item) {
    notFound();
  }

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
          <Link
            href="/#proker"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border-2 border-white/75 bg-emerald-dark/75 px-4 py-2 text-xs font-extrabold tracking-wide text-paper-surface uppercase shadow-[3px_3px_0_0_#081c18] transition-colors hover:border-lime-accent hover:text-lime-accent focus-visible:ring-2 focus-visible:ring-lime-accent"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Kembali ke Program Kerja</span>
          </Link>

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
                <ul className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {galleryUrls.map((url, index) => (
                    <li
                      key={`${item.slug}-gal-${index}`}
                      className="overflow-hidden rounded-2xl border-2 border-white bg-emerald-dark p-1.5 shadow-[4px_4px_0_0_#081c18]"
                    >
                      <AssetSlot
                        src={url}
                        alt={`Dokumentasi ${index + 1} ${item.title}`}
                        label={`Dokumentasi ${index + 1}`}
                        sizes="(max-width: 640px) 92vw, 400px"
                        className="aspect-[4/3] w-full rounded-xl"
                      />
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </article>
        </div>
      </main>

      <Footer basePath="/" />
    </div>
  );
}
