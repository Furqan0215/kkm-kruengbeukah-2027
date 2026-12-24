import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { AsteriskIcon } from "@/components/ui/AsteriskIcon";
import { StickerBadge } from "@/components/ui/StickerBadge";
import { siteConfig } from "@/data/site";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col overflow-x-clip">
      <Navbar basePath="/" />

      <main
        id="konten-utama"
        className="bg-blueprint-grid relative flex flex-1 items-center justify-center px-4 py-16 sm:px-6 lg:px-8"
      >
        <div className="sticker-card-emerald relative w-full max-w-xl p-7 text-center sm:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-4 -right-4 hidden sm:block"
          >
            <AsteriskIcon size={40} className="text-lime-accent" spin />
          </div>

          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-white bg-amber-flame text-emerald-dark shadow-[4px_4px_0_0_#081c18]">
            <Compass className="h-7 w-7" aria-hidden="true" />
          </div>

          <StickerBadge variant="amber" tilt="left">
            Kode 404
          </StickerBadge>

          <h1 className="sticker-text mt-4 text-3xl sm:text-5xl">
            Halaman Tidak Ditemukan
          </h1>

          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-paper-surface/85 sm:text-base">
            Tautan yang Anda buka mungkin belum tersedia, sudah dipindahkan,
            atau alamatnya kurang tepat. Mari kembali ke portal utama{" "}
            {siteConfig.programName}.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border-2 border-white bg-lime-accent px-6 py-2.5 text-xs font-extrabold tracking-wider text-emerald-dark uppercase shadow-[4px_4px_0_0_#081c18] transition-transform hover:-translate-y-0.5 hover:bg-lime-hover focus-visible:ring-2 focus-visible:ring-lime-accent"
            >
              <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Kembali ke Beranda</span>
            </Link>

            <Link
              href="/#proker"
              className="inline-flex min-h-[46px] items-center justify-center rounded-full border-2 border-white/75 bg-emerald-deep px-6 py-2.5 text-xs font-extrabold tracking-wider text-paper-surface uppercase transition-colors hover:border-lime-accent hover:text-lime-accent focus-visible:ring-2 focus-visible:ring-lime-accent"
            >
              Lihat Program Kerja
            </Link>
          </div>
        </div>
      </main>

      <Footer basePath="/" />
    </div>
  );
}
