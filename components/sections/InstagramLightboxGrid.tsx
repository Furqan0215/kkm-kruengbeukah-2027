"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Calendar, ExternalLink, Layers, Play, X } from "lucide-react";
import { AssetSlot } from "@/components/ui/AssetSlot";
import { InstagramIcon } from "@/components/ui/InstagramIcon";
import { StickerBadge } from "@/components/ui/StickerBadge";
import type { IgPostItem, IgPostType } from "@/types/content";

export interface InstagramLightboxGridProps {
  posts: IgPostItem[];
  instagramHandle: string;
}

const PLACEHOLDER_SLOTS = Array.from({ length: 9 }, (_, index) =>
  String(index + 1).padStart(2, "0")
);

const postTypeLabel: Record<IgPostType, string> = {
  image: "Foto",
  carousel: "Carousel",
  reel: "Reels",
};

const ID_MONTHS = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
];

function formatDateId(dateString: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateString.trim());
  if (!match) return dateString;
  const year = match[1];
  const monthIndex = Number(match[2]) - 1;
  const day = Number(match[3]);
  const monthName = ID_MONTHS[monthIndex];
  if (!monthName || Number.isNaN(day)) return dateString;
  return `${day} ${monthName} ${year}`;
}

export function InstagramLightboxGrid({
  posts,
  instagramHandle,
}: InstagramLightboxGridProps) {
  const [activePost, setActivePost] = useState<IgPostItem | null>(null);
  const titleId = useId();
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!activePost) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActivePost(null);
        lastTriggerRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    const frameId = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      window.cancelAnimationFrame(frameId);
    };
  }, [activePost]);

  const closeLightbox = () => {
    setActivePost(null);
    lastTriggerRef.current?.focus();
  };

  if (posts.length === 0) {
    return (
      <div className="mt-8 space-y-5">
        {/* Tetap 3 kolom di semua ukuran layar agar nuansa puzzle feed 3x3 terjaga */}
        <div
          className="grid grid-cols-3 gap-2 sm:gap-3.5"
          aria-label={`Pratinjau 9 slot galeri Instagram ${instagramHandle}`}
        >
          {PLACEHOLDER_SLOTS.map((slot) => (
            <div
              key={slot}
              className="overflow-hidden rounded-xl border-2 border-white/75 bg-emerald-deep shadow-[3px_3px_0_0_#081c18] sm:rounded-2xl sm:shadow-[4px_4px_0_0_#081c18]"
            >
              <AssetSlot
                src=""
                alt={`Slot postingan Instagram ${slot}`}
                label={`IG ${slot}`}
                className="aspect-[4/5] w-full"
              />
            </div>
          ))}
        </div>

        <div className="blueprint-dashed rounded-2xl bg-emerald-deep/45 p-5 text-center sm:p-6">
          <h3 className="font-display text-xl tracking-wide text-paper-surface uppercase sm:text-2xl">
            Kurasi Feed 3×3 Sedang Disiapkan
          </h3>
          <p className="mx-auto mt-2 max-w-xl text-xs leading-relaxed text-paper-surface/80 sm:text-sm">
            Unggah foto potret rasio 4:5 (1080×1350 px) ke folder{" "}
            <code className="rounded bg-emerald-dark px-1.5 py-0.5 font-mono text-xs font-semibold text-lime-accent">
              public/images/ig/
            </code>
            , lalu daftarkan judul, caption, dan tautan unggahan pada{" "}
            <code className="rounded bg-emerald-dark px-1.5 py-0.5 font-mono text-xs font-semibold text-lime-accent">
              data/instagram.ts
            </code>
            .
          </p>
        </div>
      </div>
    );
  }

  return (
    <>
      <ul
        className="mt-8 grid grid-cols-3 gap-2 sm:gap-3.5"
        aria-label={`Galeri kurasi Instagram ${instagramHandle}`}
      >
        {posts.map((post) => (
          <li key={post.id} className="min-w-0">
            <button
              type="button"
              onClick={(event) => {
                lastTriggerRef.current = event.currentTarget;
                setActivePost(post);
              }}
              aria-label={`Buka postingan Instagram: ${post.title}`}
              className="group relative block w-full cursor-pointer overflow-hidden rounded-xl border-2 border-white bg-emerald-deep text-left shadow-[3px_3px_0_0_#081c18] transition-transform hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-lime-accent sm:rounded-2xl sm:shadow-[4px_4px_0_0_#081c18]"
            >
              <AssetSlot
                src={post.imageUrl}
                alt={post.title}
                label={post.title}
                sizes="(max-width: 640px) 31vw, (max-width: 1024px) 30vw, 350px"
                className="aspect-[4/5] w-full"
                imageClassName="transition-transform duration-300 group-hover:scale-105"
              />

              {/* Indikator tipe postingan (carousel / reel) */}
              {post.type === "carousel" && (
                <span
                  aria-label="Carousel"
                  className="pointer-events-none absolute top-2 right-2 flex h-7 w-7 items-center justify-center rounded-full border border-white/80 bg-emerald-dark/80 text-paper-surface sm:h-8 sm:w-8"
                >
                  <Layers className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                </span>
              )}

              {post.type === "reel" && (
                <span
                  aria-label="Reels"
                  className="pointer-events-none absolute top-2 right-2 flex h-7 w-7 items-center justify-center rounded-full border border-white/80 bg-amber-flame text-emerald-dark sm:h-8 sm:w-8"
                >
                  <Play
                    className="h-3.5 w-3.5 fill-current sm:h-4 sm:w-4"
                    aria-hidden="true"
                  />
                </span>
              )}

              {/* Overlay judul saat hover/fokus di layar lebih lebar */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 hidden bg-gradient-to-t from-emerald-dark/95 via-emerald-dark/70 to-transparent p-3 pt-8 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 sm:block"
              >
                <span className="line-clamp-2 text-xs font-bold text-paper-surface">
                  {post.title}
                </span>
              </div>
            </button>
          </li>
        ))}
      </ul>

      {/* Modal Lightbox */}
      {activePost && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          <div
            aria-hidden="true"
            onClick={closeLightbox}
            className="absolute inset-0 bg-emerald-dark/85 backdrop-blur-xs"
          />

          <div className="sticker-card relative z-10 max-h-[90dvh] w-full max-w-2xl overflow-y-auto p-4 sm:p-6">
            <div className="flex items-start justify-between gap-3 pb-4">
              <div className="flex flex-wrap items-center gap-2">
                <StickerBadge variant="emerald">
                  {postTypeLabel[activePost.type]}
                </StickerBadge>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-deep/80">
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  {formatDateId(activePost.date)}
                </span>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeLightbox}
                aria-label="Tutup lightbox Instagram"
                className="inline-flex min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center rounded-xl border-2 border-emerald-deep bg-paper-surface text-emerald-deep shadow-[2px_2px_0_0_#081c18] transition-colors hover:bg-lime-accent hover:text-emerald-dark focus-visible:ring-2 focus-visible:ring-emerald-deep"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-12">
              <div className="sm:col-span-6">
                <AssetSlot
                  src={activePost.imageUrl}
                  alt={activePost.title}
                  label={activePost.title}
                  placeholderTone="paper"
                  sizes="(max-width: 640px) 88vw, 320px"
                  className="aspect-[4/5] max-h-[55dvh] w-full rounded-xl border-2 border-emerald-deep/20"
                />
              </div>

              <div className="flex flex-col sm:col-span-6">
                <h3
                  id={titleId}
                  className="font-display text-2xl tracking-wide text-emerald-deep uppercase"
                >
                  {activePost.title}
                </h3>

                <p className="mt-3 flex-1 whitespace-pre-line text-sm leading-relaxed text-emerald-deep/90">
                  {activePost.caption}
                </p>

                <div className="mt-6 space-y-2.5 border-t border-emerald-deep/15 pt-4">
                  <a
                    href={activePost.permalink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border-2 border-emerald-dark bg-lime-accent px-5 py-2.5 text-xs font-extrabold tracking-wide text-emerald-dark shadow-[3px_3px_0_0_#081c18] transition-transform hover:-translate-y-0.5 hover:bg-lime-hover focus-visible:ring-2 focus-visible:ring-emerald-deep"
                  >
                    <InstagramIcon className="h-4 w-4" />
                    <span>Lihat di Instagram</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <p className="text-center text-xs text-emerald-deep/70">
                    Tekan Esc atau klik area luar untuk menutup
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
