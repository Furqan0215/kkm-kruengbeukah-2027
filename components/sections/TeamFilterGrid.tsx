"use client";

import { useState } from "react";
import { GraduationCap, Users } from "lucide-react";
import { AssetSlot } from "@/components/ui/AssetSlot";
import { InstagramIcon } from "@/components/ui/InstagramIcon";
import type { TeamDivision, TeamMember } from "@/types/content";

export interface TeamFilterGridProps {
  members: TeamMember[];
  divisions: readonly TeamDivision[];
}

const TEAM_PLACEHOLDER_SLOTS = Array.from({ length: 10 }, (_, index) =>
  String(index + 1).padStart(2, "0")
);

const DIVISION_STYLES: Record<
  TeamDivision,
  { strip: string; badge: string }
> = {
  BPH: {
    strip: "bg-emerald-deep",
    badge: "border-emerald-dark bg-emerald-deep text-lime-accent",
  },
  PDD: {
    strip: "bg-lime-accent",
    badge: "border-emerald-dark bg-lime-accent text-emerald-dark",
  },
  Logistik: {
    strip: "bg-amber-flame",
    badge: "border-emerald-dark bg-amber-flame text-emerald-dark",
  },
  Humas: {
    strip: "bg-teal-700",
    badge: "border-teal-900 bg-teal-700 text-paper-surface",
  },
};

function formatMemberBadgeId(id: string): string {
  const digits = /\d+/.exec(id)?.[0];
  return digits ? `#${digits.padStart(2, "0")}` : id.toUpperCase();
}

function normalizeInstagramHandle(handle?: string): string | null {
  const clean = handle?.trim().replace(/^@+/, "");
  return clean ? clean : null;
}

export function TeamFilterGrid({ members, divisions }: TeamFilterGridProps) {
  const [selectedDivision, setSelectedDivision] = useState<"Semua" | TeamDivision>(
    "Semua"
  );

  const filterOptions: readonly ("Semua" | TeamDivision)[] = [
    "Semua",
    ...divisions,
  ];

  const filteredMembers =
    selectedDivision === "Semua"
      ? members
      : members.filter((member) => member.division === selectedDivision);

  return (
    <div className="mt-10">
      {/* Bar Filter Divisi */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="group"
          aria-label="Filter anggota berdasarkan divisi"
          className="flex flex-wrap items-center gap-2"
        >
          {filterOptions.map((division) => {
            const isActive = selectedDivision === division;
            return (
              <button
                key={division}
                type="button"
                onClick={() => setSelectedDivision(division)}
                aria-pressed={isActive}
                className={`inline-flex min-h-[42px] cursor-pointer items-center justify-center rounded-full border-2 px-3.5 py-2 text-xs font-extrabold tracking-wide uppercase transition-colors focus-visible:ring-2 focus-visible:ring-lime-accent sm:min-h-[44px] sm:px-4 ${
                  isActive
                    ? "border-white bg-lime-accent text-emerald-dark shadow-[3px_3px_0_0_#0b3b32]"
                    : "border-white/25 bg-emerald-deep/75 text-paper-surface hover:border-lime-accent hover:text-lime-accent"
                }`}
              >
                {division}
              </button>
            );
          })}
        </div>

        {members.length > 0 && (
          <span className="inline-flex shrink-0 self-start rounded-full border border-white/15 bg-emerald-deep/60 px-3 py-1.5 text-xs font-semibold text-lime-accent tabular-nums sm:self-auto">
            {filteredMembers.length} Anggota
          </span>
        )}
      </div>

      {/* Daftar ID Card (simetris 2x5 untuk 10 anggota di layar besar) atau Empty-State */}
      {members.length === 0 && selectedDivision === "Semua" ? (
        <div className="mt-8 space-y-5">
          <ul
            aria-label="Pratinjau 10 slot kartu anggota kelompok"
            className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5 lg:gap-4"
          >
            {TEAM_PLACEHOLDER_SLOTS.map((slot) => (
              <li
                key={slot}
                className="sticker-card relative flex h-full min-w-0 flex-col p-2.5 pt-3.5 sm:p-3.5 sm:pt-4"
              >
                {/* Aksen lubang ID card / lanyard */}
                <span
                  aria-hidden="true"
                  className="mx-auto mb-2.5 h-1.5 w-9 rounded-full border border-emerald-deep/30 bg-emerald-dark/15 sm:mb-3 sm:h-2 sm:w-10"
                />

                <AssetSlot
                  src=""
                  alt={`Slot foto Anggota ${slot}`}
                  label={`Anggota ${slot}`}
                  hint="Rasio 3:4"
                  placeholderTone="paper"
                  className="aspect-[3/4] w-full rounded-xl border-2 border-emerald-deep/15"
                />

                <div className="mt-3 flex min-w-0 flex-1 flex-col">
                  <span className="inline-flex self-start rounded-full border border-dashed border-emerald-deep/35 bg-emerald-deep/5 px-2 py-0.5 text-[10px] font-bold tracking-wider text-emerald-deep/75 uppercase">
                    Slot {slot}
                  </span>

                  <h3 className="mt-2 font-display text-sm leading-snug tracking-wide text-emerald-deep uppercase sm:text-base">
                    Anggota #{slot}
                  </h3>

                  <p className="mt-0.5 text-[11px] leading-snug font-medium text-emerald-deep/70 sm:text-xs">
                    Nama • Jabatan / Divisi
                  </p>

                  <div className="mt-auto pt-3">
                    <span className="inline-flex min-h-[36px] w-full items-center justify-center gap-1.5 rounded-full border border-dashed border-emerald-deep/40 bg-emerald-deep/5 px-2 py-1.5 text-[11px] font-semibold text-emerald-deep/70 select-none sm:min-h-[40px] sm:text-xs">
                      <InstagramIcon className="h-3.5 w-3.5" />
                      <span className="truncate">@instagram</span>
                    </span>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <div className="blueprint-dashed rounded-2xl bg-emerald-deep/40 px-5 py-4 text-center sm:px-6">
            <p className="text-xs leading-relaxed text-paper-surface/80 sm:text-sm">
              Susunan pengurus dan 10 anggota kelompok sedang disiapkan serta
              akan segera ditampilkan di halaman ini.
            </p>
          </div>
        </div>
      ) : members.length === 0 ? (
        <div className="blueprint-dashed mt-8 rounded-2xl bg-emerald-deep/40 p-8 text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-lime-accent/45 bg-emerald-dark text-lime-accent">
            <Users className="h-5 w-5" aria-hidden="true" />
          </div>
          <h3 className="font-display text-xl tracking-wide text-paper-surface uppercase sm:text-2xl">
            Daftar Divisi {selectedDivision} Segera Hadir
          </h3>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-paper-surface/80">
            Susunan anggota untuk divisi {selectedDivision} sedang disiapkan.
            Pilih filter <strong>Semua</strong> untuk melihat pratinjau 10 slot
            kartu anggota.
          </p>
        </div>
      ) : filteredMembers.length === 0 ? (
        <div className="blueprint-dashed mt-8 rounded-2xl bg-emerald-deep/40 p-8 text-center">
          <h3 className="font-display text-xl tracking-wide text-paper-surface uppercase">
            Belum Ada Anggota di Divisi {selectedDivision}
          </h3>
          <p className="mx-auto mt-2 max-w-md text-sm text-paper-surface/80">
            Daftar anggota untuk divisi {selectedDivision} belum tersedia.
            Silakan pilih filter divisi lainnya.
          </p>
        </div>
      ) : (
        <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5 lg:gap-4">
          {filteredMembers.map((member) => {
            const igUsername = normalizeInstagramHandle(member.instagramHandle);
            const divisionStyle = DIVISION_STYLES[member.division];
            const badgeId = formatMemberBadgeId(member.id);

            return (
              <li
                key={member.id}
                className="group relative flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border-2 border-emerald-deep/20 bg-paper-surface text-emerald-dark shadow-[4px_4px_0_0_#081c18] transition-transform duration-200 hover:-translate-y-0.5 motion-reduce:transition-none sm:shadow-[5px_5px_0_0_#081c18]"
              >
                {/* Pita warna divisi di tepi atas ID card */}
                <div
                  aria-hidden="true"
                  className={`h-1.5 w-full shrink-0 ${divisionStyle.strip}`}
                />

                <div className="flex min-w-0 flex-1 flex-col p-2.5 pt-2 sm:p-3.5 sm:pt-2.5">
                  {/* Kepala ID card: label mikro + lubang lanyard + nomor ID */}
                  <div className="mb-2 flex items-center justify-between gap-1 sm:mb-2.5">
                    <span className="font-mono text-[9px] font-bold tracking-wider whitespace-nowrap text-emerald-deep/65 uppercase sm:text-[10px]">
                      KKM &apos;27
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-7 shrink-0 rounded-full border border-emerald-deep/30 bg-emerald-dark/15 sm:h-2 sm:w-9"
                    />
                    <span className="font-mono text-[9px] font-bold tracking-wider whitespace-nowrap text-emerald-deep/75 tabular-nums sm:text-[10px]">
                      {badgeId}
                    </span>
                  </div>

                  {/* Bingkai foto 3:4 tegas */}
                  <div className="overflow-hidden rounded-xl border-2 border-emerald-deep/20 bg-emerald-deep/5 ring-1 ring-emerald-dark/10">
                    <AssetSlot
                      src={member.photoUrl}
                      alt={`Foto ${member.name}`}
                      label="Foto Anggota"
                      hint="Rasio 3:4"
                      placeholderTone="paper"
                      sizes="(max-width: 640px) 44vw, (max-width: 1024px) 30vw, 220px"
                      className="aspect-[3/4] w-full"
                      imageClassName="object-top"
                    />
                  </div>

                  <div className="mt-3 flex min-w-0 flex-1 flex-col">
                    <span
                      className={`inline-flex items-center self-start rounded-full border px-2.5 py-0.5 text-[10px] font-extrabold tracking-wide uppercase ${divisionStyle.badge}`}
                    >
                      {member.division}
                    </span>

                    <h3 className="mt-2 font-display text-sm leading-snug tracking-wide text-emerald-deep uppercase sm:text-base">
                      {member.name}
                    </h3>

                    <p className="mt-0.5 text-[11px] leading-snug font-bold text-emerald-deep/85 sm:text-xs">
                      {member.role}
                    </p>

                    <div className="mt-auto pt-2.5">
                      <p className="flex items-start gap-1.5 border-t border-dashed border-emerald-deep/20 pt-2.5 text-[11px] leading-snug font-medium text-emerald-deep/75 sm:text-xs">
                        <GraduationCap
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-deep"
                          aria-hidden="true"
                        />
                        <span className="min-w-0 break-words">
                          {member.studyProgram}
                        </span>
                      </p>
                    </div>

                    {igUsername && (
                      <div className="pt-2.5">
                        <a
                          href={`https://instagram.com/${igUsername}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Instagram ${member.name} (@${igUsername})`}
                          className="inline-flex min-h-[38px] w-full items-center justify-center gap-1.5 rounded-full border-2 border-emerald-deep/25 bg-emerald-deep/5 px-2.5 py-1.5 text-[11px] font-bold text-emerald-deep transition-colors hover:border-emerald-dark hover:bg-lime-accent hover:text-emerald-dark focus-visible:ring-2 focus-visible:ring-emerald-deep sm:min-h-[40px] sm:text-xs"
                        >
                          <InstagramIcon className="h-3.5 w-3.5" />
                          <span className="truncate">@{igUsername}</span>
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
