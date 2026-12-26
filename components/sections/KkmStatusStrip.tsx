"use client";

import { useEffect, useState } from "react";
import { CalendarClock, ClipboardList, FileText, Users } from "lucide-react";
import { StickerBadge, type StickerBadgeVariant } from "@/components/ui/StickerBadge";
import { formatDateId } from "@/lib/format";
import type { KkmSchedule } from "@/types/content";

export interface KkmStatusStripProps {
  schedule: KkmSchedule;
  cohort: string;
  stats: {
    teamCount: number;
    divisionCount: number;
    prokerCount: number;
    documentCount: number;
  };
}

interface ComputedKkmStatus {
  badge: string;
  badgeVariant: StickerBadgeVariant;
  dateMeta: string;
  headline: string;
  detail: string;
}

const ID_MONTHS_SHORT = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "Mei",
  "Jun",
  "Jul",
  "Agu",
  "Sep",
  "Okt",
  "Nov",
  "Des",
];

function formatDateShortId(dateString: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateString.trim());
  if (!match) return dateString;
  const year = match[1];
  const monthIndex = Number(match[2]) - 1;
  const day = Number(match[3]);
  const monthName = ID_MONTHS_SHORT[monthIndex];
  if (!monthName || Number.isNaN(day)) return dateString;
  return `${day} ${monthName} ${year}`;
}

function getJakartaTodayIso(): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Jakarta",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());

  const year = parts.find((part) => part.type === "year")?.value ?? "";
  const month = parts.find((part) => part.type === "month")?.value ?? "";
  const day = parts.find((part) => part.type === "day")?.value ?? "";
  return `${year}-${month}-${day}`;
}

function isoToUtcDay(iso: string): number | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso.trim());
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]) - 1;
  const day = Number(match[3]);
  return Math.floor(Date.UTC(year, month, day) / 86_400_000);
}

function computeKkmStatus(
  schedule: KkmSchedule,
  cohort: string
): ComputedKkmStatus | null {
  const todayDay = isoToUtcDay(getJakartaTodayIso());
  const briefingDay = isoToUtcDay(schedule.briefingDate);
  const startDay = isoToUtcDay(schedule.startDate);
  const endDay = isoToUtcDay(schedule.endDate);

  if (
    todayDay === null ||
    briefingDay === null ||
    startDay === null ||
    endDay === null
  ) {
    return null;
  }

  const briefingShort = formatDateShortId(schedule.briefingDate);
  const startShort = formatDateShortId(schedule.startDate);
  const endShort = formatDateShortId(schedule.endDate);
  const startLabel = formatDateId(schedule.startDate);
  const endLabel = formatDateId(schedule.endDate);

  if (todayDay < briefingDay) {
    const diff = briefingDay - todayDay;
    return {
      badge: "Menuju Perbekalan",
      badgeVariant: "amber",
      dateMeta: `${briefingShort} • WIB`,
      headline: `H-${diff} Menuju Perbekalan KKM`,
      detail: `Mulai pengabdian ${startLabel} (${schedule.totalDays} hari)`,
    };
  }

  if (todayDay === briefingDay) {
    return {
      badge: "Hari Ini",
      badgeVariant: "amber",
      dateMeta: `${briefingShort} • WIB`,
      headline: "Hari Perbekalan KKM",
      detail: `Penerjunan dimulai ${startLabel}`,
    };
  }

  if (todayDay < startDay) {
    const diff = startDay - todayDay;
    return {
      badge: "Menuju Penerjunan",
      badgeVariant: "amber",
      dateMeta: `${startShort} • WIB`,
      headline: `H-${diff} Menuju Penerjunan KKM`,
      detail: `Mulai ${startLabel} • ${schedule.totalDays} hari pengabdian`,
    };
  }

  if (todayDay <= endDay) {
    const currentDay = Math.min(schedule.totalDays, todayDay - startDay + 1);
    return {
      badge: "Berlangsung",
      badgeVariant: "lime",
      dateMeta: `s.d. ${endShort}`,
      headline: `KKM Berjalan — Hari ke-${currentDay} dari ${schedule.totalDays}`,
      detail: `${startLabel} – ${endLabel} (WIB)`,
    };
  }

  return {
    badge: "Selesai",
    badgeVariant: "paper",
    dateMeta: `${startShort} – ${endShort}`,
    headline: `Pengabdian Selesai — Arsip ${cohort}`,
    detail: `Periode ${startLabel} – ${endLabel}`,
  };
}

export function KkmStatusStrip({
  schedule,
  cohort,
  stats,
}: KkmStatusStripProps) {
  const [status, setStatus] = useState<ComputedKkmStatus | null>(null);

  useEffect(() => {
    const frameId = window.requestAnimationFrame(() => {
      setStatus(computeKkmStatus(schedule, cohort));
    });

    return () => {
      window.cancelAnimationFrame(frameId);
    };
  }, [schedule, cohort]);

  const metrics = [
    ...(stats.teamCount > 0
      ? [
          {
            key: "team",
            icon: Users,
            value: stats.teamCount,
            label:
              stats.divisionCount > 0
                ? `Anggota (${stats.divisionCount} divisi)`
                : "Anggota",
          },
        ]
      : []),
    ...(stats.prokerCount > 0
      ? [
          {
            key: "proker",
            icon: ClipboardList,
            value: stats.prokerCount,
            label: "Program Kerja",
          },
        ]
      : []),
    ...(stats.documentCount > 0
      ? [
          {
            key: "docs",
            icon: FileText,
            value: stats.documentCount,
            label: "Arsip Dokumen",
          },
        ]
      : []),
  ];

  const fallbackDateMeta = `${formatDateShortId(schedule.briefingDate)} • WIB`;
  const fallbackDetail = `Perbekalan ${formatDateId(schedule.briefingDate)} • Mulai ${formatDateId(schedule.startDate)}`;

  return (
    <section
      aria-label="Status jadwal dan ringkasan data KKM"
      className="bg-emerald-dark border-b-2 border-white/15"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-4 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        {/* Status & Countdown Dinamis (WIB) */}
        <div className="flex items-start gap-3 sm:items-center">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-white/75 bg-emerald-deep text-lime-accent shadow-[2px_2px_0_0_#8ce03b]">
            <CalendarClock className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <StickerBadge
                variant={status?.badgeVariant ?? "lime"}
                className="px-2.5 py-0.5 text-[10px]"
              >
                {status?.badge ?? `Jadwal ${cohort}`}
              </StickerBadge>
              <span className="text-[11px] font-semibold tracking-wider text-paper-surface/75 uppercase">
                {status?.dateMeta ?? fallbackDateMeta}
              </span>
            </div>
            <p className="mt-1 font-display text-lg leading-tight tracking-wide text-paper-surface uppercase tabular-nums sm:text-xl">
              {status?.headline ?? `KKM ${schedule.totalDays} Hari`}
            </p>
            <p className="mt-0.5 text-xs text-paper-surface/80">
              {status?.detail ?? fallbackDetail}
            </p>
          </div>
        </div>

        {/* Ringkasan Angka Asli dari data/*.ts (tanpa angka fiktif) */}
        <div className="flex flex-wrap items-center gap-2">
          {metrics.length > 0 ? (
            metrics.map((metric) => {
              const Icon = metric.icon;
              return (
                <div
                  key={metric.key}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-white/25 bg-emerald-deep/75 px-3 py-1.5 text-xs font-bold text-paper-surface shadow-[2px_2px_0_0_#0b3b32]"
                >
                  <Icon
                    className="h-3.5 w-3.5 shrink-0 text-lime-accent"
                    aria-hidden="true"
                  />
                  <span className="font-display text-base text-lime-accent tabular-nums">
                    {metric.value}
                  </span>
                  <span className="text-paper-surface/85">{metric.label}</span>
                </div>
              );
            })
          ) : (
            <span className="inline-flex items-center gap-2 rounded-xl border border-dashed border-lime-accent/45 bg-emerald-deep/55 px-3.5 py-2 text-xs font-semibold text-paper-surface/80">
              Data tim, proker &amp; dokumen segera diperbarui
            </span>
          )}
        </div>
      </div>
    </section>
  );
}
