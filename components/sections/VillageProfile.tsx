import { CheckCircle2, MapPin, Sprout } from "lucide-react";
import { AsteriskIcon } from "@/components/ui/AsteriskIcon";
import { StickerBadge } from "@/components/ui/StickerBadge";
import { VillageMapPins } from "@/components/sections/VillageMapPins";
import { siteConfig } from "@/data/site";

export function VillageProfile() {
  const { villageInfo, assets, mapPins } = siteConfig;

  return (
    <section
      id="profil"
      className="bg-blueprint-grid relative w-full overflow-x-clip border-b-2 border-white/15 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="max-w-2xl">
          <StickerBadge variant="lime" tilt="left">
            <AsteriskIcon size={12} className="text-emerald-dark" />
            Profil Wilayah
          </StickerBadge>
          <h2 className="sticker-text-sm mt-4 text-3xl sm:text-4xl lg:text-5xl">
            Mengenal {siteConfig.village}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-paper-surface/85 sm:text-base">
            Catatan ringkas wilayah pengabdian {siteConfig.cohort} ({siteConfig.year}) di{" "}
            {siteConfig.district}, {siteConfig.regency}, {siteConfig.province}.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:mt-12 lg:grid-cols-12 lg:gap-10">
          {/* Kolom Kiri — Kartu Catatan Sobekan Kertas Scrapbook */}
          <article className="sticker-card paper-note-tape relative p-6 pt-8 sm:p-8 sm:pt-9 lg:col-span-6 lg:-rotate-1 lg:transition-transform lg:hover:rotate-0">
            {/* Aksen Pushpin SVG ringan */}
            <svg
              aria-hidden="true"
              viewBox="0 0 36 36"
              fill="none"
              className="pointer-events-none absolute top-3.5 right-4 h-8 w-8 drop-shadow-[0_2px_3px_rgba(8,28,24,0.3)]"
            >
              <circle cx="18" cy="14" r="9" fill="#F59E0B" stroke="#081C18" strokeWidth="2.5" />
              <circle cx="15" cy="11" r="2.5" fill="#FEF3C7" />
              <path
                d="M18 23 L18 32"
                stroke="#081C18"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>

            <StickerBadge variant="emerald">Catatan Desa</StickerBadge>

            <h3 className="mt-3 font-display text-2xl tracking-wide text-emerald-deep uppercase sm:text-3xl">
              Gambaran Umum Wilayah
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-emerald-deep/90 sm:text-base">
              {villageInfo.overview}
            </p>

            {/* Identitas Administratif Resmi (tanpa statistik fiktif) */}
            <dl className="mt-6 grid grid-cols-1 gap-3 rounded-xl border-2 border-emerald-deep/15 bg-emerald-deep/5 p-4 sm:grid-cols-2">
              <div>
                <dt className="text-[11px] font-bold tracking-wider text-emerald-deep/70 uppercase">
                  Desa / Gampong
                </dt>
                <dd className="mt-0.5 text-sm font-bold text-emerald-deep">
                  {siteConfig.village}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-bold tracking-wider text-emerald-deep/70 uppercase">
                  Kecamatan
                </dt>
                <dd className="mt-0.5 text-sm font-bold text-emerald-deep">
                  {siteConfig.district}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-bold tracking-wider text-emerald-deep/70 uppercase">
                  Kabupaten
                </dt>
                <dd className="mt-0.5 text-sm font-bold text-emerald-deep">
                  {siteConfig.regency}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-bold tracking-wider text-emerald-deep/70 uppercase">
                  Provinsi
                </dt>
                <dd className="mt-0.5 text-sm font-bold text-emerald-deep">
                  {siteConfig.province}
                </dd>
              </div>
            </dl>

            {/* Potensi Desa */}
            <div className="mt-6 border-t border-emerald-deep/15 pt-5">
              <div className="flex items-center gap-2">
                <Sprout
                  className="h-5 w-5 shrink-0 text-emerald-deep"
                  aria-hidden="true"
                />
                <h3 className="font-display text-lg tracking-wide text-emerald-deep uppercase">
                  Potensi Desa
                </h3>
              </div>

              {villageInfo.potentials.length === 0 ? (
                <div className="mt-3 rounded-xl border-2 border-dashed border-emerald-deep/30 bg-white/80 p-4 text-sm text-emerald-deep/85">
                  <p className="font-semibold text-emerald-deep">
                    Daftar potensi desa belum diisi.
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-emerald-deep/75 sm:text-sm">
                    Tim PDD dapat menambahkan potensi resmi desa pada bagian{" "}
                    <code className="rounded bg-emerald-deep/10 px-1.5 py-0.5 font-mono text-xs font-semibold text-emerald-deep">
                      villageInfo.potentials
                    </code>{" "}
                    di{" "}
                    <code className="rounded bg-emerald-deep/10 px-1.5 py-0.5 font-mono text-xs font-semibold text-emerald-deep">
                      data/site.ts
                    </code>
                    .
                  </p>
                </div>
              ) : (
                <ul className="mt-3 space-y-2">
                  {villageInfo.potentials.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 rounded-xl border border-emerald-deep/15 bg-white px-3.5 py-2.5 text-sm font-medium text-emerald-deep shadow-[2px_2px_0_0_rgba(11,59,50,0.12)]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-emerald-deep"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </article>

          {/* Kolom Kanan — Peta Wilayah & Hotspot Interaktif */}
          <div className="sticker-card-emerald p-5 sm:p-6 lg:col-span-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-lime-accent/40 bg-lime-accent/15 text-lime-accent">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-xl tracking-wide text-paper-surface uppercase">
                    Peta Wilayah Desa
                  </h3>
                  <p className="text-xs text-paper-surface/75">
                    Peta taktis statis tanpa SDK pihak ketiga
                  </p>
                </div>
              </div>
              <StickerBadge variant="dark" className="text-[11px]">
                Interaktif
              </StickerBadge>
            </div>

            <VillageMapPins
              mapUrl={assets.villageMapUrl}
              villageName={siteConfig.village}
              pins={mapPins}
              mapNote={villageInfo.mapNote}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
