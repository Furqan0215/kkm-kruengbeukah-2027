import { AssetSlot } from "@/components/ui/AssetSlot";
import { InstagramIcon } from "@/components/ui/InstagramIcon";
import { NavbarMobileMenu } from "@/components/layout/NavbarMobileMenu";
import {
  NavbarDesktopNav,
  ScrollProgressBar,
} from "@/components/layout/NavbarScrollControls";
import { siteConfig } from "@/data/site";

export interface NavbarProps {
  basePath?: "" | "/";
}

export function Navbar({ basePath = "" }: NavbarProps) {
  const resolveHref = (href: string) =>
    href.startsWith("#") ? `${basePath}${href}` : href;

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/15 bg-emerald-dark/80 backdrop-blur-md">
      <a
        href="#konten-utama"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:border-2 focus:border-white focus:bg-lime-accent focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-emerald-dark focus:shadow-[3px_3px_0_0_#081c18]"
      >
        Langsung ke konten utama
      </a>

      <div className="mx-auto flex h-[72px] w-full max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Identitas & Slot Logo */}
        <a
          href={resolveHref("#beranda")}
          className="group flex min-h-[44px] min-w-0 items-center gap-2.5 rounded-xl pr-2 focus-visible:ring-2 focus-visible:ring-lime-accent"
        >
          <AssetSlot
            src={siteConfig.assets.logoUrl}
            alt={`Logo ${siteConfig.programName}`}
            sizes="44px"
            objectFit="contain"
            compact
            className="h-10 w-10 shrink-0 rounded-xl border-2 border-white bg-emerald-deep shadow-[2px_2px_0_0_#081c18]"
          />
          <div className="min-w-0 leading-tight">
            <span className="block truncate font-display text-base tracking-wide text-paper-surface uppercase transition-colors group-hover:text-lime-accent sm:text-lg">
              {siteConfig.shortTitle}
            </span>
            <span className="block truncate text-[11px] font-semibold tracking-wider text-lime-accent/90 uppercase">
              {siteConfig.universityShort} • {siteConfig.cohort}
            </span>
          </div>
        </a>

        {/* Navigasi Desktop */}
        <NavbarDesktopNav navLinks={siteConfig.navLinks} basePath={basePath} />

        {/* CTA Instagram Desktop */}
        <div className="hidden shrink-0 items-center lg:flex">
          <a
            href={siteConfig.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] items-center gap-2 rounded-full border-2 border-white bg-lime-accent px-4 py-2 text-xs font-extrabold tracking-wide text-emerald-dark shadow-[3px_3px_0_0_#081c18] transition-transform hover:-translate-y-0.5 hover:bg-lime-hover focus-visible:ring-2 focus-visible:ring-lime-accent"
          >
            <InstagramIcon className="h-4 w-4" />
            <span>{siteConfig.instagramHandle}</span>
          </a>
        </div>

        {/* Menu Mobile */}
        <NavbarMobileMenu
          navLinks={siteConfig.navLinks}
          instagramHandle={siteConfig.instagramHandle}
          instagramUrl={siteConfig.instagramUrl}
          basePath={basePath}
        />
      </div>

      <ScrollProgressBar />
    </header>
  );
}
