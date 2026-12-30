import { GraduationCap } from "lucide-react";
import { AssetSlot } from "@/components/ui/AssetSlot";
import { AsteriskIcon } from "@/components/ui/AsteriskIcon";
import { StickerBadge } from "@/components/ui/StickerBadge";
import { TeamFilterGrid } from "@/components/sections/TeamFilterGrid";
import { siteConfig } from "@/data/site";
import { teamDivisions, teamMembers } from "@/data/team";

function splitAcademicTitle(fullName: string): {
  displayName: string;
  academicTitle: string | null;
} {
  const commaIndex = fullName.indexOf(",");
  if (commaIndex === -1) {
    return { displayName: fullName.trim(), academicTitle: null };
  }

  return {
    displayName: fullName.slice(0, commaIndex).trim(),
    academicTitle: fullName.slice(commaIndex + 1).trim() || null,
  };
}

export function TeamGrid() {
  const { displayName, academicTitle } = splitAcademicTitle(siteConfig.dpl.name);

  return (
    <section
      id="tim"
      className="bg-blueprint-grid-dark relative w-full overflow-x-clip border-b-2 border-white/15 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="max-w-2xl">
          <StickerBadge variant="amber" tilt="right">
            <AsteriskIcon size={12} className="text-emerald-dark" />
            Struktur Kelompok
          </StickerBadge>
          <h2 className="sticker-text-sm mt-4 text-3xl sm:text-4xl lg:text-5xl">
            Tim & Pembimbing
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-paper-surface/85 sm:text-base">
            Kolaborasi mahasiswa {siteConfig.university} ({siteConfig.cohort}) di
            bawah bimbingan Dosen Pembimbing Lapangan selama pengabdian di{" "}
            {siteConfig.village}.
          </p>
        </div>

        {/* Kartu Khusus Dosen Pembimbing Lapangan (DPL) */}
        <article className="mt-10 flex flex-col items-center gap-5 rounded-2xl border-[3px] border-amber-flame bg-emerald-deep p-5 text-center shadow-[6px_6px_0_0_#f59e0b] sm:flex-row sm:items-center sm:gap-6 sm:p-6 sm:text-left">
          <AssetSlot
            src={siteConfig.dpl.photoUrl}
            alt={`Foto ${siteConfig.dpl.name}`}
            label="Foto DPL"
            hint="Rasio 3:4"
            sizes="(max-width: 640px) 160px, 144px"
            className="aspect-[3/4] w-40 shrink-0 rounded-2xl border-2 border-white sm:w-36"
            imageClassName="object-top"
          />

          <div className="flex min-w-0 flex-1 flex-col items-center sm:items-start">
            <StickerBadge variant="amber">Pembimbing Lapangan</StickerBadge>
            <h3 className="mt-3 text-paper-surface">
              <span className="font-display text-2xl tracking-wide uppercase sm:text-3xl">
                {displayName}
              </span>
              {academicTitle && (
                <span className="font-sans text-lg font-bold tracking-normal text-paper-surface/95 normal-case sm:text-xl">
                  , {academicTitle}
                </span>
              )}
            </h3>
            <p className="mt-1 text-sm font-semibold text-amber-flame sm:text-base">
              {siteConfig.dpl.role}
            </p>
            <p className="mt-2 inline-flex items-center justify-center gap-1.5 text-xs font-medium text-paper-surface/85 sm:justify-start sm:text-sm">
              <GraduationCap
                className="h-4 w-4 shrink-0 text-lime-accent"
                aria-hidden="true"
              />
              <span>
                {siteConfig.university} ({siteConfig.universityShort}) •{" "}
                {siteConfig.cohort}
              </span>
            </p>
          </div>
        </article>

        {/* Filter Divisi & Grid ID Card Anggota */}
        <TeamFilterGrid members={teamMembers} divisions={teamDivisions} />
      </div>
    </section>
  );
}
