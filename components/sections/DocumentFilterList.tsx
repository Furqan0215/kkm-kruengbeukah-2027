"use client";

import { useState } from "react";
import { Calendar, Download, ExternalLink, FileText } from "lucide-react";
import { StickerBadge } from "@/components/ui/StickerBadge";
import type { DocumentCategory, PublicDocument } from "@/types/content";

export interface DocumentFilterListProps {
  documents: PublicDocument[];
  categories: readonly DocumentCategory[];
}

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

function isExternalUrl(url: string): boolean {
  return /^https?:\/\//i.test(url.trim());
}

export function DocumentFilterList({
  documents,
  categories,
}: DocumentFilterListProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    "Semua" | DocumentCategory
  >("Semua");

  const filterOptions: readonly ("Semua" | DocumentCategory)[] = [
    "Semua",
    ...categories,
  ];

  const filteredDocuments =
    selectedCategory === "Semua"
      ? documents
      : documents.filter((doc) => doc.category === selectedCategory);

  return (
    <div className="mt-8">
      {/* Bar Filter Kategori */}
      <div
        role="group"
        aria-label="Filter arsip dokumen berdasarkan kategori"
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

      {/* Daftar Dokumen atau Empty-State */}
      {documents.length === 0 ? (
        <div className="sticker-card mt-8 p-6 text-center sm:p-8">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-emerald-deep/20 bg-emerald-deep/10 text-emerald-deep">
            <FileText className="h-5 w-5" aria-hidden="true" />
          </div>
          <h3 className="font-display text-2xl tracking-wide text-emerald-deep uppercase">
            Arsip Dokumen Belum Tersedia
          </h3>
          <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-emerald-deep/85">
            Dokumen publik seperti Proposal, Buku Saku, Rilis Pers, atau Laporan
            dapat ditambahkan tim PDD pada file{" "}
            <code className="rounded bg-emerald-deep/10 px-1.5 py-0.5 font-mono text-xs font-semibold text-emerald-deep">
              data/documents.ts
            </code>
            . Simpan file PDF kecil (&lt; 10 MB) di{" "}
            <code className="rounded bg-emerald-deep/10 px-1.5 py-0.5 font-mono text-xs font-semibold text-emerald-deep">
              public/docs/
            </code>
            , atau tempel tautan <strong>Google Drive</strong> dengan akses
            publik untuk file berukuran besar.
          </p>
          <p className="mt-3 font-note text-xl text-emerald-deep/75">
            Kategori dipilih: {selectedCategory}
          </p>
        </div>
      ) : filteredDocuments.length === 0 ? (
        <div className="blueprint-dashed mt-8 rounded-2xl bg-emerald-dark/50 p-8 text-center">
          <h3 className="font-display text-xl tracking-wide text-paper-surface uppercase">
            Belum Ada Dokumen Kategori {selectedCategory}
          </h3>
          <p className="mx-auto mt-2 max-w-md text-sm text-paper-surface/80">
            Pilih kategori lain atau tambahkan dokumen baru pada{" "}
            <code className="rounded bg-emerald-dark px-1.5 py-0.5 font-mono text-xs font-semibold text-lime-accent">
              data/documents.ts
            </code>
            .
          </p>
        </div>
      ) : (
        <ul className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredDocuments.map((doc) => {
            const external = isExternalUrl(doc.url);
            return (
              <li key={doc.id} className="sticker-card flex flex-col p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <StickerBadge variant="emerald">{doc.category}</StickerBadge>
                  <span className="rounded-md border border-emerald-deep/25 bg-emerald-deep/10 px-2 py-0.5 text-[11px] font-extrabold tracking-wider text-emerald-deep uppercase">
                    {doc.fileFormat}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-xl leading-snug tracking-wide text-emerald-deep uppercase">
                  {doc.title}
                </h3>

                <p className="mt-2 flex-1 text-sm leading-relaxed text-emerald-deep/85">
                  {doc.description}
                </p>

                <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-emerald-deep/75">
                  <Calendar className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Diperbarui {formatDateId(doc.updatedAt)}</span>
                </div>

                <a
                  href={doc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border-2 border-emerald-dark bg-lime-accent px-4 py-2 text-xs font-extrabold tracking-wide text-emerald-dark uppercase shadow-[3px_3px_0_0_#081c18] transition-transform hover:-translate-y-0.5 hover:bg-lime-hover focus-visible:ring-2 focus-visible:ring-emerald-deep"
                >
                  {external ? (
                    <>
                      <span>Buka Dokumen</span>
                      <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </>
                  ) : (
                    <>
                      <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Unduh {doc.fileFormat}</span>
                    </>
                  )}
                </a>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
