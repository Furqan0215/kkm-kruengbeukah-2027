"use client";

import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Grid3x3,
  Layers,
  LayoutGrid,
  Play,
  X,
} from "lucide-react";
import { AssetSlot } from "@/components/ui/AssetSlot";
import { InstagramIcon } from "@/components/ui/InstagramIcon";
import { StickerBadge } from "@/components/ui/StickerBadge";
import { trapFocusOnTab } from "@/lib/focus-trap";
import { formatDateId } from "@/lib/format";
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

type GalleryViewMode = "puzzle" | "card";

export function InstagramLightboxGrid({
  posts,
  instagramHandle,
}: InstagramLightboxGridProps) {
  const defaultViewMode: GalleryViewMode =
    posts.length >= 3 && posts.length % 3 === 0 ? "puzzle" : "card";
  const [viewMode, setViewMode] = useState<GalleryViewMode>(defaultViewMode);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const titleId = useId();
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const activeIndexRef = useRef<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  const isOpen = activeIndex !== null;
  const total = posts.length;
  const hasMultiple = total > 1;
  const activePost = activeIndex !== null ? (posts[activeIndex] ?? null) : null;

  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const restoreFocus = () => {
      const idx = activeIndexRef.current;
      const target =
        (idx !== null ? triggerRefs.current[idx] : null) ??
        lastTriggerRef.current;
      target?.focus();
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Tab") {
        trapFocusOnTab(event, dialogRef.current);
        return;
      }

      if (event.key === "Escape") {
        setActiveIndex(null);
        restoreFocus();
        return;
      }

      if (!hasMultiple) return;

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + total) % total
        );
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % total));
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
  }, [isOpen, hasMultiple, total]);

  const closeLightbox = () => {
    const idx = activeIndexRef.current;
    setActiveIndex(null);
    const target =
      (idx !== null ? triggerRefs.current[idx] : null) ??
      lastTriggerRef.current;
    target?.focus();
  };

  const showPrev = () => {
    if (!hasMultiple) return;
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + total) % total
    );
  };

  const showNext = () => {
    if (!hasMultiple) return;
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % total));
  };

  if (posts.length === 0) {
    return (
      <div className="mx-auto mt-8 max-w-3xl space-y-5">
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
                className="aspect-[3/4] w-full"
              />
            </div>
          ))}
        </div>

        <div className="blueprint-dashed rounded-2xl bg-emerald-deep/45 p-5 text-center sm:p-6">
          <h3 className="font-display text-xl tracking-wide text-paper-surface uppercase sm:text-2xl">
            Kurasi Feed 3×3 Segera Hadir
          </h3>
          <p className="mx-auto mt-2 max-w-lg text-xs leading-relaxed text-paper-surface/80 sm:text-sm">
            Galeri dokumentasi pilihan sedang disiapkan. Ikuti akun resmi kami
            untuk mendapatkan kabar kegiatan terbaru.
          </p>
        </div>
      </div>
    );
  }

  const isPuzzle = viewMode === "puzzle";

  return (
    <>
      {/* Toggle Mode Tampilan Puzzle / Kartu */}
      <div className="mx-auto mt-8 flex max-w-3xl flex-nowrap items-center justify-between gap-2 sm:gap-4">
        <p className="flex min-w-0 flex-col leading-tight sm:min-w-[14.5rem] sm:flex-row sm:items-baseline sm:gap-1.5">
          <span className="text-[10px] font-bold tracking-widest text-paper-surface/70 uppercase sm:text-xs sm:tracking-wider">
            Tampilan<span className="hidden sm:inline">:</span>
          </span>
          <span className="whitespace-nowrap text-xs font-extrabold tracking-wide text-lime-accent uppercase">
            {isPuzzle ? "Grid Puzzle 3×3" : "Kartu Stiker"}
          </span>
        </p>

        <div
          role="group"
          aria-label="Mode tampilan galeri Instagram"
          className="relative grid shrink-0 grid-cols-2 items-center rounded-full border-2 border-white/80 bg-emerald-deep/90 p-1 shadow-[3px_3px_0_0_#081c18]"
        >
          {/* Indikator pil aktif bergeser mulus */}
          <span
            aria-hidden="true"
            style={{
              transform: isPuzzle ? "translateX(0%)" : "translateX(100%)",
            }}
            className="pointer-events-none absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-full bg-lime-accent transition-transform duration-200 ease-out motion-reduce:transition-none"
          />

          <button
            type="button"
            onClick={() => setViewMode("puzzle")}
            aria-pressed={isPuzzle}
            className={`relative z-10 inline-flex min-h-[38px] cursor-pointer items-center justify-center gap-1 rounded-full px-2.5 py-1.5 text-[11px] font-extrabold tracking-wide uppercase transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-lime-accent sm:gap-1.5 sm:px-3.5 sm:text-xs ${
              isPuzzle
                ? "text-emerald-dark"
                : "text-paper-surface/85 hover:text-lime-accent"
            }`}
          >
            <Grid3x3 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Puzzle</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode("card")}
            aria-pressed={!isPuzzle}
            className={`relative z-10 inline-flex min-h-[38px] cursor-pointer items-center justify-center gap-1 rounded-full px-2.5 py-1.5 text-[11px] font-extrabold tracking-wide uppercase transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-lime-accent sm:gap-1.5 sm:px-3.5 sm:text-xs ${
              !isPuzzle
                ? "text-emerald-dark"
                : "text-paper-surface/85 hover:text-lime-accent"
            }`}
          >
            <LayoutGrid className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Kartu</span>
          </button>
        </div>
      </div>

      <ul
        className={
          isPuzzle
            ? "mx-auto mt-4 grid max-w-3xl grid-cols-3 gap-0 overflow-hidden rounded-2xl border-[3px] border-white bg-emerald-dark shadow-[6px_6px_0_0_#081c18]"
            : "mx-auto mt-4 grid max-w-3xl grid-cols-3 gap-2 sm:gap-3.5"
        }
        aria-label={`Galeri kurasi Instagram ${instagramHandle}`}
      >
        {posts.map((post, index) => (
          <li key={post.id} className="min-w-0">
            <button
              ref={(el) => {
                triggerRefs.current[index] = el;
              }}
              type="button"
              onClick={(event) => {
                lastTriggerRef.current = event.currentTarget;
                setActiveIndex(index);
              }}
              aria-label={`Buka postingan Instagram ${index + 1} dari ${total}: ${post.title}`}
              className={
                isPuzzle
                  ? "group relative block w-full cursor-pointer overflow-hidden bg-emerald-deep text-left focus-visible:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-lime-accent"
                  : "group relative block w-full cursor-pointer overflow-hidden rounded-xl border-2 border-white bg-emerald-deep text-left shadow-[3px_3px_0_0_#081c18] transition-transform hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-lime-accent sm:rounded-2xl sm:shadow-[4px_4px_0_0_#081c18]"
              }
            >
              <AssetSlot
                src={post.imageUrl}
                alt={post.title}
                label={post.title}
                sizes="(max-width: 640px) 31vw, (max-width: 1024px) 30vw, 350px"
                className="aspect-[3/4] w-full"
                imageClassName={
                  isPuzzle
                    ? ""
                    : "transition-transform duration-300 group-hover:scale-105"
                }
              />

              {/* Indikator tipe postingan (di Mode Puzzle hanya tampil saat hover/focus di desktop) */}
              {post.type === "carousel" && (
                <span
                  aria-label="Carousel"
                  className={`pointer-events-none absolute top-2 right-2 flex h-7 w-7 items-center justify-center rounded-full border border-white/80 bg-emerald-dark/80 text-paper-surface sm:h-8 sm:w-8 ${
                    isPuzzle
                      ? "opacity-0 transition-opacity sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100"
                      : ""
                  }`}
                >
                  <Layers className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                </span>
              )}

              {post.type === "reel" && (
                <span
                  aria-label="Reels"
                  className={`pointer-events-none absolute top-2 right-2 flex h-7 w-7 items-center justify-center rounded-full border border-white/80 bg-amber-flame text-emerald-dark sm:h-8 sm:w-8 ${
                    isPuzzle
                      ? "opacity-0 transition-opacity sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100"
                      : ""
                  }`}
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
      {activePost &&
        activeIndex !== null &&
        typeof document !== "undefined" &&
        createPortal(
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

          <div
            ref={dialogRef}
            tabIndex={-1}
            className="sticker-card relative z-10 flex max-h-[90dvh] w-full max-w-2xl flex-col overflow-hidden"
          >
            {/* Header tetap terlihat di atas agar tombol tutup X tidak hilang saat scroll di HP */}
            <div className="flex shrink-0 items-start justify-between gap-2.5 border-b border-emerald-deep/15 p-3 pb-2.5 sm:gap-3 sm:px-6 sm:pt-4 sm:pb-3.5">
              <div className="flex flex-wrap items-center gap-1.5 pt-1 sm:gap-2">
                <StickerBadge variant="lime" className="tabular-nums">
                  {activeIndex + 1} / {total}
                </StickerBadge>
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

            {/* Area konten scrollable */}
            <div className="min-h-0 flex-1 overflow-y-auto p-3.5 sm:p-5">
              <div className="grid grid-cols-1 items-start gap-3.5 sm:grid-cols-12 sm:gap-5">
                <div className="sm:col-span-6">
                  <div className="mx-auto w-full max-w-[min(100%,36dvh)] overflow-hidden rounded-xl border-2 border-emerald-deep/20 bg-emerald-dark/95 sm:max-w-[min(100%,41dvh)]">
                    <AssetSlot
                      src={activePost.imageUrl}
                      alt={activePost.title}
                      label={activePost.title}
                      objectFit="contain"
                      placeholderTone="paper"
                      sizes="(max-width: 640px) 84vw, 320px"
                      className="aspect-[3/4] w-full"
                    />
                  </div>
                </div>

                <div className="flex flex-col justify-start sm:col-span-6">
                  <h3
                    id={titleId}
                    className="font-display text-xl tracking-wide text-emerald-deep uppercase sm:text-2xl"
                  >
                    {activePost.title}
                  </h3>

                  <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-emerald-deep/90 sm:mt-2.5">
                    {activePost.caption}
                  </p>

                  <div className="mt-3.5 space-y-2 border-t border-emerald-deep/15 pt-3 sm:mt-5 sm:space-y-2.5 sm:pt-4">
                    {hasMultiple && (
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={showPrev}
                          aria-label="Postingan sebelumnya"
                          className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1 rounded-full border-2 border-emerald-deep bg-paper-surface px-3 py-2 text-xs font-extrabold tracking-wide text-emerald-deep shadow-[2px_2px_0_0_#081c18] transition-colors hover:bg-lime-accent hover:text-emerald-dark focus-visible:ring-2 focus-visible:ring-emerald-deep"
                        >
                          <ChevronLeft
                            className="h-4 w-4 shrink-0"
                            aria-hidden="true"
                          />
                          <span>Sebelumnya</span>
                        </button>
                        <button
                          type="button"
                          onClick={showNext}
                          aria-label="Postingan berikutnya"
                          className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1 rounded-full border-2 border-emerald-deep bg-paper-surface px-3 py-2 text-xs font-extrabold tracking-wide text-emerald-deep shadow-[2px_2px_0_0_#081c18] transition-colors hover:bg-lime-accent hover:text-emerald-dark focus-visible:ring-2 focus-visible:ring-emerald-deep"
                        >
                          <span>Berikutnya</span>
                          <ChevronRight
                            className="h-4 w-4 shrink-0"
                            aria-hidden="true"
                          />
                        </button>
                      </div>
                    )}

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
                    <p className="hidden text-center text-xs text-emerald-deep/70 sm:block">
                      {hasMultiple
                        ? "Gunakan panah ← / → atau tekan Esc untuk menutup"
                        : "Tekan Esc atau klik area luar untuk menutup"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>,
          document.body
        )}
    </>
  );
}
