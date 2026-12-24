import { AsteriskIcon } from "@/components/ui/AsteriskIcon";
import { InstagramIcon } from "@/components/ui/InstagramIcon";
import { StickerBadge } from "@/components/ui/StickerBadge";
import { InstagramLightboxGrid } from "@/components/sections/InstagramLightboxGrid";
import { curatedIgPosts } from "@/data/instagram";
import { siteConfig } from "@/data/site";

export function InstagramCuratedGrid() {
  return (
    <section
      id="galeri"
      className="bg-blueprint-grid-dark relative w-full overflow-x-clip border-b-2 border-white/15 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <StickerBadge variant="lime" tilt="left">
              <AsteriskIcon size={12} className="text-emerald-dark" />
              Galeri Kurasi 3×3
            </StickerBadge>
            <h2 className="sticker-text-sm mt-4 text-3xl sm:text-4xl lg:text-5xl">
              Feed Instagram
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-paper-surface/85 sm:text-base">
              Dokumentasi pilihan bergaya puzzle feed langsung dari akun resmi{" "}
              <span className="font-semibold text-lime-accent">
                {siteConfig.instagramHandle}
              </span>
              .
            </p>
          </div>

          <a
            href={siteConfig.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 self-start rounded-full border-2 border-white bg-lime-accent px-5 py-2.5 text-xs font-extrabold tracking-wide text-emerald-dark shadow-[4px_4px_0_0_#0b3b32] transition-transform hover:-translate-y-0.5 hover:bg-lime-hover focus-visible:ring-2 focus-visible:ring-lime-accent sm:self-auto"
          >
            <InstagramIcon className="h-4 w-4" />
            <span>{siteConfig.instagramHandle}</span>
          </a>
        </div>

        <InstagramLightboxGrid
          posts={curatedIgPosts}
          instagramHandle={siteConfig.instagramHandle}
        />
      </div>
    </section>
  );
}
