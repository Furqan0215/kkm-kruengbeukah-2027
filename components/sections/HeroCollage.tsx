import { ArrowDownRight, GraduationCap, MapPin, UserRound } from "lucide-react";
import { AssetSlot } from "@/components/ui/AssetSlot";
import { AsteriskIcon } from "@/components/ui/AsteriskIcon";
import { StickerBadge } from "@/components/ui/StickerBadge";
import { LogoPhilosophyModal } from "@/components/sections/LogoPhilosophyModal";
import { logoPhilosophy } from "@/data/logo-philosophy";
import { siteConfig } from "@/data/site";

export function HeroCollage() {
  const hasHeroBackground = siteConfig.assets.heroBackgroundUrl.trim() !== "";
  const hasLogo = siteConfig.assets.logoUrl.trim() !== "";

  return (
    <section
      id="beranda"
      className="bg-blueprint-grid-hero relative w-full overflow-x-clip border-b-2 border-white/15"
    >
      {/* Lapisan foto latar perbukitan (tampil penuh saat asset sudah diisi) */}
      {hasHeroBackground && (
        <div className="pointer-events-none absolute inset-0 z-0">
          <AssetSlot
            src={siteConfig.assets.heroBackgroundUrl}
            alt={`Latar perbukitan ${siteConfig.village}`}
            sizes="100vw"
            preload
            fetchPriority="high"
            className="h-full w-full"
            imageClassName="opacity-35"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-slate-navy/90 via-emerald-deep/85 to-emerald-dark/95"
          />
        </div>
      )}

      {/* Aksen bintang asterisk dekoratif latar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-6 right-10 z-0 hidden opacity-20 lg:block xl:right-16"
      >
        <AsteriskIcon size={96} className="text-lime-accent" spin />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Kolom Kiri — Headline Stiker & Identitas Resmi */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2.5">
              <StickerBadge variant="lime" tilt="left">
                <AsteriskIcon size={12} className="text-emerald-dark" />
                {siteConfig.periodLabel}
              </StickerBadge>
              <StickerBadge variant="paper">
                <GraduationCap
                  className="h-3.5 w-3.5 shrink-0"
                  aria-hidden="true"
                />
                {siteConfig.universityShort}
              </StickerBadge>
            </div>

            <h1 className="sticker-text mt-5 max-w-[14ch] text-[clamp(2.55rem,9vw,5.15rem)] leading-[1.1] sm:leading-[1.08] text-balance">
              {siteConfig.programName}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed font-semibold text-paper-surface/95 sm:text-lg">
              {siteConfig.tagline}
            </p>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-paper-surface/80 sm:text-base">
              Portal portofolio, profil wilayah, program kerja, dan arsip resmi{" "}
              {siteConfig.cohort} ({siteConfig.year}) di {siteConfig.village}.
            </p>

            {/* Badge Ringkas Lokasi & DPL */}
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="flex items-start gap-3 rounded-2xl border border-white/20 bg-emerald-dark/65 p-3.5 backdrop-blur-xs">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-lime-accent/35 bg-lime-accent/15 text-lime-accent">
                  <MapPin
                    className="h-[18px] w-[18px] text-lime-accent"
                    strokeWidth={2.2}
                    aria-hidden="true"
                  />
                </span>
                <div className="min-w-0">
                  <span className="block text-[11px] font-bold tracking-wider text-lime-accent uppercase">
                    Lokasi Pengabdian
                  </span>
                  <span className="mt-0.5 block text-xs leading-snug font-semibold text-paper-surface sm:text-sm">
                    {siteConfig.district}, {siteConfig.regency},{" "}
                    {siteConfig.province}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-2xl border border-amber-flame/45 bg-emerald-dark/65 p-3.5 backdrop-blur-xs">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-amber-flame/35 bg-amber-flame/15 text-amber-flame">
                  <UserRound
                    className="h-[18px] w-[18px] text-amber-flame"
                    strokeWidth={2.2}
                    aria-hidden="true"
                  />
                </span>
                <div className="min-w-0">
                  <span className="block text-[11px] font-bold tracking-wider text-amber-flame uppercase">
                    {siteConfig.dpl.role}
                  </span>
                  <span className="mt-0.5 block text-xs leading-snug font-semibold text-paper-surface sm:text-sm">
                    {siteConfig.dpl.name}
                  </span>
                </div>
              </div>
            </div>

            {/* Tombol Aksi Utama */}
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <LogoPhilosophyModal
                philosophy={logoPhilosophy}
                programName={siteConfig.programName}
              />
              <a
                href="#profil"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border-2 border-white/75 bg-emerald-dark/60 px-6 py-2.5 text-sm font-bold tracking-wide text-paper-surface uppercase transition-colors hover:border-lime-accent hover:text-lime-accent focus-visible:ring-2 focus-visible:ring-lime-accent"
              >
                <span>Jelajahi Profil</span>
                <ArrowDownRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Kolom Kanan — Komposisi Kolase Emblem Logo & Aksen Blueprint */}
          <div className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
            {/* Garis panah putus-putus melengkung bergaya editorial IG */}
            <svg
              aria-hidden="true"
              viewBox="0 0 130 72"
              fill="none"
              className="pointer-events-none absolute -top-10 left-0 z-20 hidden h-16 w-28 text-lime-accent drop-shadow-[0_2px_6px_rgba(8,28,24,0.65)] sm:block lg:-left-2"
            >
              <path
                d="M8 14 C 38 4, 72 16, 104 52"
                stroke="currentColor"
                strokeWidth="3.25"
                strokeLinecap="round"
                strokeDasharray="7 6"
              />
              <path
                d="M93 53 L107 56 L106 41"
                stroke="currentColor"
                strokeWidth="3.25"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            {/* Catatan tulisan tangan */}
            <p
              aria-hidden="true"
              className="font-note absolute -top-8 right-2 z-20 rotate-2 text-2xl font-bold text-lime-accent sm:-top-9 sm:right-6"
            >
              {siteConfig.instagramHandle}
            </p>

            {/* Bingkai latar perbukitan (tampil sebagai kartu kolase saat asset masih kosong) */}
            {!hasHeroBackground && (
              <div className="mx-auto mb-[-0.9rem] w-[92%] rotate-2 rounded-2xl border-2 border-white/80 bg-emerald-dark/80 p-2 pb-5 shadow-[6px_6px_0_0_#081c18] sm:mb-[-1.1rem] sm:w-[90%]">
                <AssetSlot
                  src={siteConfig.assets.heroBackgroundUrl}
                  alt={`Latar perbukitan ${siteConfig.village}`}
                  label="Latar Hero Perbukitan"
                  hint="Rasio 16:9 • images/brand"
                  sizes="(max-width: 1024px) 90vw, 420px"
                  preload
                  fetchPriority="high"
                  className="aspect-[16/9] w-full rounded-xl"
                />
              </div>
            )}

            {/* Garis panah kecil kiri bawah menuju emblem logo */}
            <svg
              aria-hidden="true"
              viewBox="0 0 88 88"
              fill="none"
              className="pointer-events-none absolute -bottom-3 -left-1 z-20 hidden h-16 w-16 text-lime-accent/90 drop-shadow-[0_2px_6px_rgba(8,28,24,0.65)] sm:block"
            >
              <path
                d="M12 72 C 10 42, 24 24, 58 20"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray="6 6"
              />
              <path
                d="M50 12 L62 20 L52 30"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            {/* Emblem Logo Utama */}
            <div className="animate-float-subtle relative z-10 mx-auto w-[84%] max-w-[330px] -rotate-2 rounded-3xl border-[3px] border-white bg-emerald-dark p-2.5 shadow-[8px_8px_0_0_#8ce03b] sm:p-3">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-3.5 -left-3.5 z-20 flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-amber-flame text-emerald-dark shadow-[3px_3px_0_0_#081c18]"
              >
                <AsteriskIcon size={20} className="text-emerald-dark" />
              </div>

              <AssetSlot
                src={siteConfig.assets.logoUrl}
                alt={`Emblem resmi ${siteConfig.programName}`}
                label="Logo Resmi KKM"
                hint="PNG/WebP • images/brand"
                sizes="(max-width: 640px) 78vw, 310px"
                objectFit="contain"
                preload
                fetchPriority="high"
                className="aspect-square w-full rounded-2xl"
                imageClassName={hasLogo ? "scale-[1.14]" : ""}
              />

              <div className="mt-2.5 flex items-center justify-between gap-2 px-1.5">
                <span className="truncate font-display text-sm tracking-wide text-paper-surface uppercase">
                  {siteConfig.village}
                </span>
                <StickerBadge variant="amber" className="shrink-0 px-2.5 py-0.5 text-[10px]">
                  {siteConfig.year}
                </StickerBadge>
              </div>
            </div>

            {/* Aksen asterisk sudut bawah */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-1 -bottom-5 z-20 sm:right-4"
            >
              <AsteriskIcon size={40} className="text-lime-accent" spin />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
