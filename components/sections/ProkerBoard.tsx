import { AsteriskIcon } from "@/components/ui/AsteriskIcon";
import { StickerBadge } from "@/components/ui/StickerBadge";
import { ProkerFilterBoard } from "@/components/sections/ProkerFilterBoard";
import {
  prokerCategories,
  prokerItems,
  prokerStatuses,
} from "@/data/proker";
import { siteConfig } from "@/data/site";

export function ProkerBoard() {
  return (
    <section
      id="proker"
      className="bg-blueprint-grid relative w-full overflow-x-clip border-b-2 border-white/15 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="max-w-2xl">
          <StickerBadge variant="lime" tilt="left">
            <AsteriskIcon size={12} className="text-emerald-dark" />
            Catatan Lapangan
          </StickerBadge>
          <h2 className="sticker-text-sm mt-4 text-3xl sm:text-4xl lg:text-5xl">
            Program Kerja
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-paper-surface/85 sm:text-base">
            Papan pantau agenda utama, pendukung, sosial, dan keagamaan selama
            pelaksanaan KKM di {siteConfig.village}.
          </p>
        </div>

        <ProkerFilterBoard
          items={prokerItems}
          categories={prokerCategories}
          statuses={prokerStatuses}
        />
      </div>
    </section>
  );
}
