import { GraduationCap, MapPin, UserRound } from "lucide-react";
import { ScrollToTopButton } from "@/components/layout/ScrollToTopButton";
import { AssetSlot } from "@/components/ui/AssetSlot";
import { AsteriskIcon } from "@/components/ui/AsteriskIcon";
import { InstagramIcon } from "@/components/ui/InstagramIcon";
import { ShareButton } from "@/components/ui/ShareButton";
import { StickerBadge } from "@/components/ui/StickerBadge";
import { siteConfig } from "@/data/site";

export interface FooterProps {
  basePath?: "" | "/";
}

export function Footer({ basePath = "" }: FooterProps) {
  const resolveHref = (href: string) =>
    href.startsWith("#") ? `${basePath}${href}` : href;

  return (
    <footer className="bg-blueprint-grid-dark relative w-full overflow-x-clip border-t-2 border-white/15 text-paper-surface">
      <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          {/* Identitas Utama */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-4">
              <AssetSlot
                src={siteConfig.assets.logoUrl}
                alt={`Logo ${siteConfig.programName}`}
                sizes="68px"
                objectFit="contain"
                compact
                className="h-[68px] w-[68px] shrink-0 rounded-2xl border-2 border-white bg-emerald-deep shadow-[4px_4px_0_0_#8ce03b]"
              />
              <div className="min-w-0">
                <StickerBadge variant="lime" className="mb-2">
                  {siteConfig.cohort} • {siteConfig.year}
                </StickerBadge>
                <h2 className="font-display text-2xl tracking-wide text-paper-surface uppercase sm:text-3xl">
                  {siteConfig.programName}
                </h2>
                <p className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-lime-accent">
                  <GraduationCap
                    className="h-4 w-4 shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    {siteConfig.university} ({siteConfig.universityShort})
                  </span>
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-3 rounded-2xl border border-white/15 bg-emerald-deep/45 p-4 text-sm text-paper-surface/90">
              <p className="flex items-start gap-2.5 leading-relaxed">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-lime-accent"
                  aria-hidden="true"
                />
                <span>{siteConfig.locationFull}</span>
              </p>
              <p className="flex items-start gap-2.5 leading-relaxed">
                <UserRound
                  className="mt-0.5 h-4 w-4 shrink-0 text-amber-flame"
                  aria-hidden="true"
                />
                <span>
                  <span className="block text-xs font-semibold tracking-wider text-amber-flame uppercase">
                    {siteConfig.dpl.role}
                  </span>
                  <span className="font-semibold text-paper-surface">
                    {siteConfig.dpl.name}
                  </span>
                </span>
              </p>
            </div>
          </div>

          {/* Tautan Cepat */}
          <div className="md:col-span-3">
            <h2 className="flex items-center gap-2 font-display text-lg tracking-wide text-lime-accent uppercase">
              <AsteriskIcon size={16} className="text-lime-accent" />
              <span>Tautan Cepat</span>
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-2 md:grid-cols-1">
              {siteConfig.navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={resolveHref(link.href)}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-lg text-sm font-medium text-paper-surface/85 transition-colors hover:text-lime-accent focus-visible:ring-2 focus-visible:ring-lime-accent"
                  >
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-lime-accent/70"
                    />
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Kanal Resmi Instagram */}
          <div className="md:col-span-4">
            <div className="sticker-card-emerald p-5">
              <p className="font-note text-xl text-lime-accent">
                Ikuti cerita pengabdian kami
              </p>
              <h2 className="mt-1 font-display text-xl tracking-wide text-paper-surface uppercase">
                Instagram Resmi
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-paper-surface/80">
                Dokumentasi harian, rilis program kerja, dan kabar terbaru
                langsung dari {siteConfig.village}.
              </p>
              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border-2 border-white bg-lime-accent px-5 py-2.5 text-xs font-extrabold tracking-wide text-emerald-dark shadow-[4px_4px_0_0_#0b3b32] transition-transform hover:-translate-y-0.5 hover:bg-lime-hover focus-visible:ring-2 focus-visible:ring-lime-accent"
              >
                <InstagramIcon className="h-4 w-4" />
                <span>{siteConfig.instagramHandle}</span>
              </a>
              <ShareButton
                title={`${siteConfig.programName} ${siteConfig.year} | ${siteConfig.universityShort} ${siteConfig.cohort}`}
                text={siteConfig.description}
                variant="outline"
                className="mt-2.5 w-full"
              />
            </div>
          </div>
        </div>

        {/* Baris Hak Cipta */}
        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/15 pt-6 text-xs text-paper-surface/75 sm:flex-row sm:items-center">
          <p>
            © {siteConfig.year} {siteConfig.programName} —{" "}
            {siteConfig.university} ({siteConfig.cohort}). Seluruh hak cipta
            dilindungi.
          </p>
          <p className="font-medium text-lime-accent/90">
            {siteConfig.district}, {siteConfig.regency}, {siteConfig.province}
          </p>
        </div>
      </div>

      <ScrollToTopButton />
    </footer>
  );
}
