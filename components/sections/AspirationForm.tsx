import { MessageSquareHeart } from "lucide-react";
import { AsteriskIcon } from "@/components/ui/AsteriskIcon";
import { InstagramIcon } from "@/components/ui/InstagramIcon";
import { StickerBadge } from "@/components/ui/StickerBadge";
import { AspirationFormClient } from "@/components/sections/AspirationFormClient";
import { siteConfig } from "@/data/site";

export function AspirationForm() {
  return (
    <section
      id="aspirasi"
      className="bg-blueprint-grid-dark relative w-full overflow-x-clip py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Kolom Kiri — Pengantar Buku Tamu & Aspirasi */}
          <div className="lg:col-span-5">
            <StickerBadge variant="lime" tilt="left">
              <AsteriskIcon size={12} className="text-emerald-dark" />
              Buku Tamu
            </StickerBadge>
            <h2 className="sticker-text-sm mt-4 text-3xl sm:text-4xl lg:text-5xl">
              Suara &amp; Aspirasi
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-paper-surface/85 sm:text-base">
              Sampaikan saran, usulan kegiatan, apresiasi, maupun pesan bagi
              mahasiswa {siteConfig.programName} ({siteConfig.cohort}{" "}
              {siteConfig.year}).
            </p>

            <div className="blueprint-dashed mt-6 space-y-4 rounded-2xl bg-emerald-deep/45 p-5">
              <div className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-lime-accent/40 bg-emerald-dark text-lime-accent">
                  <MessageSquareHeart className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-lg tracking-wide text-paper-surface uppercase">
                    Terbuka Untuk Semua
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-paper-surface/80 sm:text-sm">
                    Terbuka bagi perangkat desa, warga {siteConfig.village},
                    civitas {siteConfig.university}, serta pengunjung media
                    sosial.
                  </p>
                </div>
              </div>

              <div className="border-t border-white/15 pt-4">
                <p className="text-xs font-semibold text-paper-surface/75">
                  Atau hubungi kami lewat pesan langsung di Instagram:
                </p>
                <a
                  href={siteConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2.5 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border-2 border-white bg-emerald-dark px-4 py-2 text-xs font-extrabold tracking-wide text-lime-accent shadow-[3px_3px_0_0_#0b3b32] transition-colors hover:bg-lime-accent hover:text-emerald-dark focus-visible:ring-2 focus-visible:ring-lime-accent"
                >
                  <InstagramIcon className="h-4 w-4" />
                  <span>{siteConfig.instagramHandle}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Kolom Kanan — Formulir Web3Forms */}
          <div className="lg:col-span-7">
            <AspirationFormClient programName={siteConfig.programName} />
          </div>
        </div>
      </div>
    </section>
  );
}
