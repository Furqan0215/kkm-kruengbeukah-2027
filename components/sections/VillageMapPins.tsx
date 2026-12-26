"use client";

import { useEffect, useState } from "react";
import { Compass, MapPin, X } from "lucide-react";
import { AssetSlot } from "@/components/ui/AssetSlot";
import { StickerBadge } from "@/components/ui/StickerBadge";
import type { VillageMapPin } from "@/types/content";

export interface VillageMapPinsProps {
  mapUrl: string;
  googleMapsEmbedUrl?: string;
  villageName: string;
  pins: VillageMapPin[];
  mapNote: string;
}

function clampPercent(value: number) {
  return Math.min(96, Math.max(4, value));
}

export function VillageMapPins({
  mapUrl,
  googleMapsEmbedUrl,
  villageName,
  pins,
  mapNote,
}: VillageMapPinsProps) {
  const [activePinId, setActivePinId] = useState<string | null>(null);
  const trimmedEmbedUrl = googleMapsEmbedUrl?.trim() ?? "";
  const hasMapAsset = Boolean(trimmedEmbedUrl || mapUrl.trim());
  const activePin = pins.find((pin) => pin.id === activePinId) ?? null;

  useEffect(() => {
    if (!activePinId) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActivePinId(null);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [activePinId]);

  return (
    <div className="space-y-4">
      <div
        className={`relative overflow-hidden border-2 border-white bg-emerald-dark shadow-[4px_4px_0_0_#081c18] ${
          trimmedEmbedUrl ? "rounded-xl" : "rounded-2xl p-1.5"
        }`}
      >
        {trimmedEmbedUrl ? (
          <div className="relative aspect-[4/3] min-h-[250px] w-full overflow-hidden rounded-xl sm:min-h-0">
            <iframe
              src={trimmedEmbedUrl}
              title={`Peta Satelit Interaktif ${villageName}`}
              className="absolute inset-0 block h-full w-full border-0 outline-none"
              loading="lazy"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
        ) : (
          <div className="relative overflow-hidden rounded-xl">
            <AssetSlot
              src={mapUrl}
              alt={`Peta wilayah ${villageName}`}
              label="Peta Wilayah Desa"
              hint="Segera hadir"
              objectFit="contain"
              sizes="(max-width: 1024px) 100vw, 520px"
              className="aspect-[4/3] w-full rounded-xl"
            />

            {/* Hotspot / Pin Peta Interaktif */}
            {pins.length > 0 && (
              <div className="pointer-events-none absolute inset-0">
                {pins.map((pin) => {
                  const isActive = pin.id === activePinId;
                  const left = clampPercent(pin.xPercent);
                  const top = clampPercent(pin.yPercent);

                  return (
                    <button
                      key={pin.id}
                      type="button"
                      onClick={() =>
                        setActivePinId((prev) =>
                          prev === pin.id ? null : pin.id
                        )
                      }
                      onFocus={() => setActivePinId(pin.id)}
                      aria-label={`Tampilkan informasi lokasi ${pin.label}`}
                      aria-expanded={isActive}
                      style={{ left: `${left}%`, top: `${top}%` }}
                      className="pointer-events-auto absolute flex min-h-[44px] min-w-[44px] -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full focus-visible:ring-2 focus-visible:ring-lime-accent"
                    >
                      <span
                        className={`flex h-8 w-8 items-center justify-center rounded-full border-2 border-white shadow-[2px_2px_0_0_#081c18] transition-transform ${
                          isActive
                            ? "scale-110 bg-amber-flame text-emerald-dark"
                            : "bg-lime-accent text-emerald-dark hover:scale-105"
                        }`}
                      >
                        <MapPin className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Tooltip / Panel Detail Pin Aktif atau Empty-State Peta */}
      {activePin ? (
        <div
          role="region"
          aria-live="polite"
          aria-label={`Detail titik peta ${activePin.label}`}
          className="rounded-xl border-2 border-lime-accent bg-emerald-dark p-4 shadow-[4px_4px_0_0_#081c18]"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <StickerBadge variant="amber" className="mb-2">
                Titik Peta Aktif
              </StickerBadge>
              <h4 className="font-display text-lg tracking-wide text-paper-surface uppercase">
                {activePin.label}
              </h4>
              <p className="mt-1 text-sm leading-relaxed text-paper-surface/85">
                {activePin.description}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActivePinId(null)}
              aria-label="Tutup informasi titik peta"
              className="inline-flex min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center rounded-xl border border-white/25 bg-emerald-deep text-paper-surface transition-colors hover:border-lime-accent hover:text-lime-accent focus-visible:ring-2 focus-visible:ring-lime-accent"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
          <p className="mt-2 text-xs text-paper-surface/70">
            Tekan Esc atau klik tombol tutup untuk menyembunyikan tooltip.
          </p>
        </div>
      ) : pins.length > 0 ? (
        <div className="rounded-xl border border-white/15 bg-emerald-dark/60 p-3.5">
          <p className="text-xs font-semibold tracking-wider text-lime-accent uppercase">
            Pilih titik lokasi ({pins.length})
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {pins.map((pin) => (
              <button
                key={pin.id}
                type="button"
                onClick={() => setActivePinId(pin.id)}
                className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full border border-white/25 bg-emerald-deep px-3 py-1.5 text-xs font-semibold text-paper-surface transition-colors hover:border-lime-accent hover:text-lime-accent focus-visible:ring-2 focus-visible:ring-lime-accent"
              >
                <MapPin className="h-3.5 w-3.5 text-lime-accent" aria-hidden="true" />
                <span>{pin.label}</span>
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="blueprint-dashed flex items-start gap-3 rounded-xl bg-emerald-dark/55 p-4 text-sm text-paper-surface/85">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-lime-accent/40 bg-emerald-deep text-lime-accent">
            <Compass className="h-4 w-4" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p className="text-xs font-bold tracking-wider text-lime-accent uppercase">
              {hasMapAsset ? "Navigasi Lokasi" : "Titik Lokasi Segera Hadir"}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-paper-surface/80 sm:text-sm">
              {mapNote}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
