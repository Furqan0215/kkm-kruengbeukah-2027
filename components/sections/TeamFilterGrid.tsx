"use client";

import { useState } from "react";
import { GraduationCap, Users } from "lucide-react";
import { AssetSlot } from "@/components/ui/AssetSlot";
import { StickerBadge } from "@/components/ui/StickerBadge";
import type { TeamDivision, TeamMember } from "@/types/content";

export interface TeamFilterGridProps {
  members: TeamMember[];
  divisions: readonly TeamDivision[];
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
              className={`inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-full border-2 px-4 py-2 text-xs font-extrabold tracking-wide uppercase transition-colors focus-visible:ring-2 focus-visible:ring-lime-accent ${
                isActive
                  ? "border-white bg-lime-accent text-emerald-dark shadow-[3px_3px_0_0_#0b3b32]"
                  : "border-white/25 bg-emerald-deep/75 text-paper-surface hover:border-lime-accent hover:text-lime-accent"
              }`}
            >
              {division}
            </button>
          );
        })}

        {members.length > 0 && (
          <span className="ml-auto inline-flex items-center rounded-full border border-white/15 bg-emerald-deep/60 px-3 py-1.5 text-xs font-semibold text-lime-accent">
            {filteredMembers.length} Anggota
          </span>
        )}
      </div>

      {/* Daftar ID Card atau Empty-State */}
      {members.length === 0 ? (
        <div className="blueprint-dashed mt-8 rounded-2xl bg-emerald-deep/40 p-8 text-center sm:p-10">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-lime-accent/45 bg-emerald-dark text-lime-accent">
            <Users className="h-5 w-5" aria-hidden="true" />
          </div>
          <h3 className="font-display text-2xl tracking-wide text-paper-surface uppercase">
            Daftar Anggota Sedang Disiapkan
          </h3>
          <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-paper-surface/80">
            Data susunan pengurus dan anggota per divisi belum ditambahkan. Tim
            PDD dapat mengisi daftar anggota pada file{" "}
            <code className="rounded bg-emerald-dark px-1.5 py-0.5 font-mono text-xs font-semibold text-lime-accent">
              data/team.ts
            </code>{" "}
            dan mengunggah foto rasio 1:1 ke{" "}
            <code className="rounded bg-emerald-dark px-1.5 py-0.5 font-mono text-xs font-semibold text-lime-accent">
              public/images/team/
            </code>
            .
          </p>
          <p className="mt-3 font-note text-xl text-lime-accent">
            Filter divisi aktif: {selectedDivision}
          </p>
        </div>
      ) : filteredMembers.length === 0 ? (
        <div className="blueprint-dashed mt-8 rounded-2xl bg-emerald-deep/40 p-8 text-center">
          <h3 className="font-display text-xl tracking-wide text-paper-surface uppercase">
            Belum Ada Anggota di Divisi {selectedDivision}
          </h3>
          <p className="mx-auto mt-2 max-w-md text-sm text-paper-surface/80">
            Pilih filter lain atau tambahkan anggota divisi {selectedDivision}{" "}
            di{" "}
            <code className="rounded bg-emerald-dark px-1.5 py-0.5 font-mono text-xs font-semibold text-lime-accent">
              data/team.ts
            </code>
            .
          </p>
        </div>
      ) : (
        <ul className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredMembers.map((member) => (
            <li
              key={member.id}
              className="sticker-card relative flex flex-col p-4 pt-6"
            >
              {/* Aksen lubang ID card / lanyard */}
              <span
                aria-hidden="true"
                className="mx-auto mb-3 h-2 w-12 rounded-full border border-emerald-deep/30 bg-emerald-dark/15"
              />

              <AssetSlot
                src={member.photoUrl}
                alt={`Foto ${member.name}`}
                label="Foto Anggota"
                hint="Rasio 1:1"
                placeholderTone="paper"
                sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 260px"
                className="aspect-square w-full rounded-xl border-2 border-emerald-deep/15"
              />

              <div className="mt-4 flex flex-1 flex-col">
                <StickerBadge variant="emerald" className="self-start">
                  {member.division}
                </StickerBadge>

                <h3 className="mt-3 font-display text-xl leading-snug tracking-wide text-emerald-deep uppercase">
                  {member.name}
                </h3>

                <p className="mt-1 text-sm font-bold text-emerald-deep/85">
                  {member.role}
                </p>

                <p className="mt-auto flex items-center gap-1.5 pt-3 text-xs font-medium text-emerald-deep/75">
                  <GraduationCap
                    className="h-3.5 w-3.5 shrink-0 text-emerald-deep"
                    aria-hidden="true"
                  />
                  <span>{member.studyProgram}</span>
                </p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
