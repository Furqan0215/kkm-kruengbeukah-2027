import { AsteriskIcon } from "@/components/ui/AsteriskIcon";
import { StickerBadge } from "@/components/ui/StickerBadge";
import { DocumentFilterList } from "@/components/sections/DocumentFilterList";
import { documentCategories, publicDocuments } from "@/data/documents";
import { siteConfig } from "@/data/site";

export function DocumentArchive() {
  return (
    <section
      id="dokumen"
      className="bg-blueprint-grid relative w-full overflow-x-clip border-b-2 border-white/15 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <StickerBadge variant="amber" tilt="right">
            <AsteriskIcon size={12} className="text-emerald-dark" />
            Arsip Terbuka
          </StickerBadge>
          <h2 className="sticker-text-sm mt-4 text-3xl sm:text-4xl lg:text-5xl">
            Dokumen Publik
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-paper-surface/85 sm:text-base">
            Kumpulan proposal, buku saku, rilis pers, dan laporan resmi{" "}
            {siteConfig.programName} ({siteConfig.year}) untuk kampus maupun
            masyarakat.
          </p>
        </div>

        <DocumentFilterList
          documents={publicDocuments}
          categories={documentCategories}
        />
      </div>
    </section>
  );
}
