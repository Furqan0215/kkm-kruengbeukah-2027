"use client";

import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import { AssetSlot } from "@/components/ui/AssetSlot";
import { StickerBadge } from "@/components/ui/StickerBadge";
import { trapFocusOnTab } from "@/lib/focus-trap";

export interface ProkerGalleryLightboxProps {
  slug: string;
  title: string;
  galleryUrls: string[];
}

export function ProkerGalleryLightbox({
  slug,
  title,
  galleryUrls,
}: ProkerGalleryLightboxProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const titleId = useId();
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const activeIndexRef = useRef<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  const isOpen = activeIndex !== null;
  const total = galleryUrls.length;
  const hasMultiple = total > 1;
  const activeUrl = activeIndex !== null ? galleryUrls[activeIndex] : null;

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

  if (total === 0) {
    return null;
  }

  return (
    <>
      <ul
        className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2"
        aria-label={`Dokumentasi ${title}`}
      >
        {galleryUrls.map((url, index) => (
          <li key={`${slug}-gal-${index}`} className="min-w-0">
            <button
              ref={(el) => {
                triggerRefs.current[index] = el;
              }}
              type="button"
              onClick={(event) => {
                lastTriggerRef.current = event.currentTarget;
                setActiveIndex(index);
              }}
              aria-label={`Perbesar dokumentasi ${index + 1} dari ${total}: ${title}`}
              className="group relative block w-full cursor-pointer overflow-hidden rounded-2xl border-2 border-white bg-emerald-dark p-1.5 text-left shadow-[4px_4px_0_0_#081c18] transition-transform hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-lime-accent"
            >
              <AssetSlot
                src={url}
                alt={`Dokumentasi ${index + 1} ${title}`}
                label={`Dokumentasi ${index + 1}`}
                sizes="(max-width: 640px) 92vw, 400px"
                className="aspect-[4/3] w-full rounded-xl"
                imageClassName="transition-transform duration-300 group-hover:scale-105"
              />

              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-3.5 bottom-3.5 flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-emerald-dark/85 text-lime-accent opacity-0 shadow-[2px_2px_0_0_#081c18] transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
              >
                <ZoomIn className="h-4 w-4" />
              </span>
            </button>
          </li>
        ))}
      </ul>

      {activeIndex !== null &&
        activeUrl !== null &&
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
            className="sticker-card relative z-10 flex max-h-[90dvh] w-full max-w-3xl flex-col overflow-hidden"
          >
            {/* Header tetap terlihat di atas agar tombol tutup X tidak hilang saat scroll di HP */}
            <div className="flex shrink-0 items-start justify-between gap-3 border-b border-emerald-deep/15 p-4 pb-3.5 sm:px-6 sm:pt-5 sm:pb-4">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <StickerBadge variant="lime" className="tabular-nums">
                    {activeIndex + 1} / {total}
                  </StickerBadge>
                  <StickerBadge variant="emerald">
                    Dokumentasi {activeIndex + 1}
                  </StickerBadge>
                </div>
                <h3
                  id={titleId}
                  className="mt-2 truncate font-display text-xl tracking-wide text-emerald-deep uppercase sm:text-2xl"
                >
                  {title}
                </h3>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeLightbox}
                aria-label="Tutup lightbox dokumentasi"
                className="inline-flex min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center rounded-xl border-2 border-emerald-deep bg-paper-surface text-emerald-deep shadow-[2px_2px_0_0_#081c18] transition-colors hover:bg-lime-accent hover:text-emerald-dark focus-visible:ring-2 focus-visible:ring-emerald-deep"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Area konten scrollable */}
            <div className="min-h-0 flex-1 overflow-y-auto p-4 sm:p-6">
              <div className="overflow-hidden rounded-xl border-2 border-emerald-deep/20 bg-emerald-dark/95">
                <AssetSlot
                  src={activeUrl}
                  alt={`Dokumentasi ${activeIndex + 1} ${title}`}
                  label={`Dokumentasi ${activeIndex + 1}`}
                  objectFit="contain"
                  sizes="(max-width: 768px) 92vw, 720px"
                  className="aspect-[4/3] max-h-[60dvh] w-full"
                />
              </div>

              <div className="mt-4 flex flex-col gap-3 border-t border-emerald-deep/15 pt-4 sm:flex-row sm:items-center sm:justify-between">
                {hasMultiple ? (
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={showPrev}
                      aria-label="Foto sebelumnya"
                      className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full border-2 border-emerald-deep bg-paper-surface px-4 py-2 text-xs font-extrabold tracking-wide text-emerald-deep shadow-[2px_2px_0_0_#081c18] transition-colors hover:bg-lime-accent hover:text-emerald-dark focus-visible:ring-2 focus-visible:ring-emerald-deep sm:flex-none"
                    >
                      <ChevronLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Sebelumnya</span>
                    </button>
                    <button
                      type="button"
                      onClick={showNext}
                      aria-label="Foto berikutnya"
                      className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full border-2 border-emerald-deep bg-lime-accent px-4 py-2 text-xs font-extrabold tracking-wide text-emerald-dark shadow-[2px_2px_0_0_#081c18] transition-colors hover:bg-lime-hover focus-visible:ring-2 focus-visible:ring-emerald-deep sm:flex-none"
                    >
                      <span>Berikutnya</span>
                      <ChevronRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </button>
                  </div>
                ) : (
                  <span />
                )}

                <p className="hidden text-center text-xs text-emerald-deep/70 sm:block sm:text-right">
                  {hasMultiple
                    ? "Gunakan panah ← / → atau tekan Esc untuk menutup"
                    : "Tekan Esc atau klik area luar untuk menutup"}
                </p>
              </div>
            </div>
          </div>
        </div>,
          document.body
        )}
    </>
  );
}
