"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Calendar, ClipboardList, MapPin } from "lucide-react";
import { AssetSlot } from "@/components/ui/AssetSlot";
import { StickerBadge, type StickerBadgeVariant } from "@/components/ui/StickerBadge";
import type { ProkerCategory, ProkerItem, ProkerStatus } from "@/types/content";

export interface ProkerFilterBoardProps {
  items: ProkerItem[];
  categories: readonly ProkerCategory[];
  statuses: readonly ProkerStatus[];
}

const statusBadgeVariant: Record<ProkerStatus, StickerBadgeVariant> = {
  Perencanaan: "paper",
  Berjalan: "amber",
  Selesai: "lime",
};

export function ProkerFilterBoard({
  items,
  categories,
  statuses,
}: ProkerFilterBoardProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    "Semua" | ProkerCategory
  >("Semua");

  const filterOptions: readonly ("Semua" | ProkerCategory)[] = [
    "Semua",
    ...categories,
  ];

  const filteredItems =
    selectedCategory === "Semua"
      ? items
      : items.filter((item) => item.category === selectedCategory);

  return (
    <div className="mt-8">
      {/* Bar Filter Kategori & Legenda Status */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div
          role="group"
          aria-label="Filter program kerja berdasarkan kategori"
          className="flex flex-wrap items-center gap-2"
        >
          {filterOptions.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                aria-pressed={isActive}
                className={`inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-full border-2 px-4 py-2 text-xs font-extrabold tracking-wide uppercase transition-colors focus-visible:ring-2 focus-visible:ring-lime-accent ${
                  isActive
                    ? "border-white bg-lime-accent text-emerald-dark shadow-[3px_3px_0_0_#081c18]"
                    : "border-white/25 bg-emerald-dark/70 text-paper-surface hover:border-lime-accent hover:text-lime-accent"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-bold tracking-wider text-paper-surface/75 uppercase">
            Status:
          </span>
          {statuses.map((status) => (
            <StickerBadge
              key={status}
              variant={statusBadgeVariant[status]}
              className="px-2.5 py-0.5 text-[10px]"
            >
              {status}
            </StickerBadge>
          ))}
        </div>
      </div>

      {/* Daftar Field Notes / Kanban atau Empty-State */}
      {items.length === 0 ? (
        <div className="mt-8 space-y-5">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {statuses.map((status) => (
              <div
                key={status}
                className="blueprint-dashed rounded-2xl bg-emerald-dark/50 p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <StickerBadge variant={statusBadgeVariant[status]}>
                    {status}
                  </StickerBadge>
                  <span className="text-xs font-bold text-paper-surface/65">
                    0
                  </span>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-paper-surface/70">
                  Slot kolom papan kegiatan untuk status{" "}
                  <strong className="text-paper-surface">{status}</strong>.
                </p>
              </div>
            ))}
          </div>

          <div className="sticker-card p-6 text-center sm:p-8">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-emerald-deep/20 bg-emerald-deep/10 text-emerald-deep">
              <ClipboardList className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="font-display text-2xl tracking-wide text-emerald-deep uppercase">
              Program Kerja Sedang Dirancang
            </h3>
            <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-emerald-deep/85">
              Rencana dan catatan kegiatan lapangan sedang disiapkan dan akan
              segera dipublikasikan di halaman ini.
            </p>
            <p className="mt-3 font-note text-xl text-emerald-deep/75">
              Kategori dipilih: {selectedCategory}
            </p>
          </div>
        </div>
      ) : filteredItems.length === 0 ? (
        <div className="blueprint-dashed mt-8 rounded-2xl bg-emerald-dark/50 p-8 text-center">
          <h3 className="font-display text-xl tracking-wide text-paper-surface uppercase">
            Belum Ada Program Kerja Kategori {selectedCategory}
          </h3>
          <p className="mx-auto mt-2 max-w-md text-sm text-paper-surface/80">
            Belum ada program kerja untuk kategori {selectedCategory} saat ini.
            Silakan pilih filter kategori lainnya.
          </p>
        </div>
      ) : (
        <ul className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => (
            <li key={item.slug} className="sticker-card flex flex-col p-4">
              <AssetSlot
                src={item.coverUrl}
                alt={`Sampul ${item.title}`}
                label="Sampul Program Kerja"
                hint="Rasio 16:9"
                placeholderTone="paper"
                sizes="(max-width: 768px) 92vw, (max-width: 1024px) 45vw, 340px"
                className="aspect-[16/9] w-full rounded-xl border-2 border-emerald-deep/15"
              />

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <StickerBadge variant="emerald">{item.category}</StickerBadge>
                <StickerBadge variant={statusBadgeVariant[item.status]}>
                  {item.status}
                </StickerBadge>
              </div>

              <h3 className="mt-3 font-display text-xl leading-snug tracking-wide text-emerald-deep uppercase">
                {item.title}
              </h3>

              <p className="mt-2 flex-1 text-sm leading-relaxed text-emerald-deep/85">
                {item.summary}
              </p>

              <div className="mt-4 space-y-1.5 border-t border-emerald-deep/15 pt-3 text-xs font-semibold text-emerald-deep/80">
                <p className="flex items-center gap-2">
                  <Calendar
                    className="h-3.5 w-3.5 shrink-0 text-emerald-deep"
                    aria-hidden="true"
                  />
                  <span>{item.date}</span>
                </p>
                <p className="flex items-center gap-2">
                  <MapPin
                    className="h-3.5 w-3.5 shrink-0 text-emerald-deep"
                    aria-hidden="true"
                  />
                  <span>{item.location}</span>
                </p>
              </div>

              <Link
                href={`/proker/${item.slug}`}
                className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border-2 border-emerald-dark bg-lime-accent px-4 py-2 text-xs font-extrabold tracking-wide text-emerald-dark uppercase shadow-[3px_3px_0_0_#081c18] transition-transform hover:-translate-y-0.5 hover:bg-lime-hover focus-visible:ring-2 focus-visible:ring-emerald-deep"
              >
                <span>Lihat Detail</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
