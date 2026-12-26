"use client";

import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { BookOpen, Sparkles, X } from "lucide-react";
import { AsteriskIcon } from "@/components/ui/AsteriskIcon";
import { StickerBadge } from "@/components/ui/StickerBadge";
import { trapFocusOnTab } from "@/lib/focus-trap";
import type { LogoAccent, LogoPhilosophyConfig } from "@/types/content";

export interface LogoPhilosophyModalProps {
  philosophy: LogoPhilosophyConfig;
  programName: string;
}

const accentCardStyles: Record<
  LogoAccent,
  { badge: "emerald" | "lime" | "amber" | "paper"; border: string }
> = {
  emerald: {
    badge: "emerald",
    border: "border-emerald-deep/25",
  },
  lime: {
    badge: "lime",
    border: "border-lime-accent",
  },
  amber: {
    badge: "amber",
    border: "border-amber-flame",
  },
  white: {
    badge: "paper",
    border: "border-emerald-dark/25",
  },
};

export function LogoPhilosophyModal({
  philosophy,
  programName,
}: LogoPhilosophyModalProps) {
  const [isOpen, setIsOpen] = useState(false);
  const titleId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Tab") {
        trapFocusOnTab(event, dialogRef.current);
        return;
      }

      if (event.key === "Escape") {
        setIsOpen(false);
        triggerRef.current?.focus();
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
  }, [isOpen]);

  const closeModal = () => {
    setIsOpen(false);
    triggerRef.current?.focus();
  };

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setIsOpen(true)}
        className="inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2 rounded-full border-2 border-white bg-lime-accent px-6 py-2.5 text-sm font-extrabold tracking-wide text-emerald-dark uppercase shadow-[4px_4px_0_0_#081c18] transition-transform hover:-translate-y-0.5 hover:bg-lime-hover focus-visible:ring-2 focus-visible:ring-lime-accent"
      >
        <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>{philosophy.heading}</span>
      </button>

      {isOpen &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          >
            {/* Backdrop */}
            <div
              aria-hidden="true"
              onClick={closeModal}
              className="absolute inset-0 bg-emerald-dark/80 backdrop-blur-xs"
            />

            {/* Panel Modal */}
            <div
              ref={dialogRef}
              tabIndex={-1}
              className="sticker-card relative z-10 flex max-h-[90dvh] w-full max-w-xl flex-col overflow-hidden"
            >
              {/* Header tetap terlihat di atas saat isi modal di-scroll */}
              <div className="flex shrink-0 items-start justify-between gap-4 border-b border-emerald-deep/15 p-4 pb-3.5 sm:px-7 sm:pt-6 sm:pb-4">
                <div className="min-w-0">
                  <StickerBadge variant="emerald" className="mb-2">
                    Identitas Visual
                  </StickerBadge>
                  <h2
                    id={titleId}
                    className="font-display text-2xl tracking-wide text-emerald-deep uppercase sm:text-3xl"
                  >
                    {philosophy.heading}
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-emerald-deep/85">
                    {philosophy.intro}
                  </p>
                </div>

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={closeModal}
                  aria-label="Tutup modal filosofi logo"
                  className="inline-flex min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center rounded-xl border-2 border-emerald-deep bg-paper-surface text-emerald-deep shadow-[2px_2px_0_0_#081c18] transition-colors hover:bg-lime-accent hover:text-emerald-dark focus-visible:ring-2 focus-visible:ring-emerald-deep"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              {/* Area daftar kartu filosofi scrollable */}
              <div className="min-h-0 flex-1 overflow-y-auto p-4 sm:px-7 sm:py-5">
                {philosophy.items.length === 0 ? (
                  <div className="rounded-xl border-2 border-dashed border-emerald-deep/35 bg-emerald-deep/5 p-6 text-center">
                    <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-emerald-deep/20 bg-paper-surface text-emerald-deep">
                      <BookOpen className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <p className="font-display text-lg tracking-wide text-emerald-deep uppercase">
                      Konten Sedang Disiapkan
                    </p>
                    <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-emerald-deep/80">
                      {philosophy.emptyNote}
                    </p>
                    <p className="mt-3 font-note text-lg text-emerald-deep/75">
                      — Tim PDD {programName}
                    </p>
                  </div>
                ) : (
                  <ul className="space-y-3">
                    {philosophy.items.map((item) => {
                      const style = accentCardStyles[item.accent];
                      return (
                        <li
                          key={item.id}
                          className={`rounded-xl border-2 bg-white p-4 shadow-[3px_3px_0_0_#081c18] ${style.border}`}
                        >
                          <div className="flex flex-wrap items-center gap-2">
                            <StickerBadge variant={style.badge}>
                              {item.symbol}
                            </StickerBadge>
                            <h3 className="font-display text-lg tracking-wide text-emerald-deep uppercase">
                              {item.title}
                            </h3>
                          </div>
                          <p className="mt-2 text-sm leading-relaxed text-emerald-deep/85">
                            {item.meaning}
                          </p>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>

              {/* Footer tetap terlihat di bawah */}
              <div className="flex shrink-0 items-center justify-end gap-3 border-t border-emerald-deep/15 p-4 pt-3 sm:justify-between sm:px-7 sm:py-4">
                <span className="hidden items-center gap-1.5 text-xs font-semibold text-emerald-deep/70 sm:inline-flex">
                  <AsteriskIcon size={14} className="text-emerald-deep" />
                  Tekan Esc untuk menutup
                </span>
                <button
                  type="button"
                  onClick={closeModal}
                  className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-full border-2 border-emerald-deep bg-emerald-deep px-5 py-2 text-xs font-bold tracking-wider text-paper-surface uppercase transition-colors hover:bg-emerald-dark focus-visible:ring-2 focus-visible:ring-lime-accent"
                >
                  Tutup
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
