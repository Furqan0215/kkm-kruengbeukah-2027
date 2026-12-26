"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { InstagramIcon } from "@/components/ui/InstagramIcon";
import { trapFocusOnTab } from "@/lib/focus-trap";
import type { NavLinkItem } from "@/types/content";

export interface NavbarMobileMenuProps {
  navLinks: NavLinkItem[];
  instagramHandle: string;
  instagramUrl: string;
  basePath?: "" | "/";
}

export function NavbarMobileMenu({
  navLinks,
  instagramHandle,
  instagramUrl,
  basePath = "",
}: NavbarMobileMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Tab") {
        trapFocusOnTab(event, navRef.current);
        return;
      }

      if (event.key === "Escape") {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    const frameId = window.requestAnimationFrame(() => {
      firstLinkRef.current?.focus();
    });

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      window.cancelAnimationFrame(frameId);
    };
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  return (
    <div className="lg:hidden">
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-controls="menu-navigasi-mobile"
        aria-label={isOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
        className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border-2 border-white/25 bg-emerald-deep/90 text-paper-surface shadow-[3px_3px_0_0_#081c18] transition-colors hover:border-lime-accent hover:text-lime-accent focus-visible:ring-2 focus-visible:ring-lime-accent"
      >
        {isOpen ? (
          <X className="h-5 w-5" aria-hidden="true" />
        ) : (
          <Menu className="h-5 w-5" aria-hidden="true" />
        )}
      </button>

      {isOpen && (
        <>
          <div
            aria-hidden="true"
            onClick={closeMenu}
            className="fixed inset-x-0 top-[72px] bottom-0 z-40 bg-emerald-dark/70 backdrop-blur-xs"
          />

          <nav
            ref={navRef}
            tabIndex={-1}
            id="menu-navigasi-mobile"
            aria-label="Navigasi mobile"
            className="fixed inset-x-4 top-[84px] z-50 rounded-2xl border-2 border-white bg-emerald-dark/98 p-4 shadow-[6px_6px_0_0_#081c18]"
          >
            <ul className="flex flex-col gap-1">
              {navLinks.map((link, index) => (
                <li key={link.href}>
                  <a
                    ref={index === 0 ? firstLinkRef : undefined}
                    href={
                      link.href.startsWith("#")
                        ? `${basePath}${link.href}`
                        : link.href
                    }
                    onClick={closeMenu}
                    className="flex min-h-[44px] items-center justify-between rounded-xl px-4 py-2.5 text-sm font-semibold text-paper-surface transition-colors hover:bg-emerald-deep hover:text-lime-accent focus-visible:ring-2 focus-visible:ring-lime-accent"
                  >
                    <span>{link.label}</span>
                    <span
                      aria-hidden="true"
                      className="text-xs text-lime-accent/80"
                    >
                      →
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-3 border-t border-white/15 pt-3">
              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMenu}
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border-2 border-white bg-lime-accent px-4 py-2.5 text-xs font-extrabold tracking-wider text-emerald-dark uppercase shadow-[3px_3px_0_0_#0b3b32] transition-transform hover:-translate-y-0.5 hover:bg-lime-hover focus-visible:ring-2 focus-visible:ring-lime-accent"
              >
                <InstagramIcon className="h-4 w-4" />
                <span>{instagramHandle}</span>
              </a>
            </div>
          </nav>
        </>
      )}
    </div>
  );
}
