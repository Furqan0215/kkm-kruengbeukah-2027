"use client";

import { useEffect, useRef, useState } from "react";
import type { NavLinkItem } from "@/types/content";

export interface NavbarDesktopNavProps {
  navLinks: NavLinkItem[];
  basePath?: "" | "/";
}

export function NavbarDesktopNav({
  navLinks,
  basePath = "",
}: NavbarDesktopNavProps) {
  const [activeHref, setActiveHref] = useState<string>("");

  const resolveHref = (href: string) =>
    href.startsWith("#") ? `${basePath}${href}` : href;

  useEffect(() => {
    if (basePath !== "") return;

    const sectionEntries = navLinks
      .filter((link) => link.href.startsWith("#"))
      .map((link) => ({
        href: link.href,
        id: link.href.slice(1),
      }))
      .filter((entry) => entry.id.length > 0);

    if (sectionEntries.length === 0) return;

    let frameId: number | null = null;

    const updateActiveSection = () => {
      frameId = null;

      const existing = sectionEntries
        .map((entry) => ({
          href: entry.href,
          element: document.getElementById(entry.id),
        }))
        .filter(
          (entry): entry is { href: string; element: HTMLElement } =>
            entry.element !== null
        );

      if (existing.length === 0) {
        setActiveHref("");
        return;
      }

      const threshold = Math.min(220, Math.max(140, window.innerHeight * 0.28));
      const scrollBottom = window.scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      if (docHeight > window.innerHeight + 16 && scrollBottom >= docHeight - 24) {
        setActiveHref(existing[existing.length - 1].href);
        return;
      }

      let current = "";
      for (const item of existing) {
        const rect = item.element.getBoundingClientRect();
        if (rect.top <= threshold) {
          current = item.href;
        }
      }

      setActiveHref(current);
    };

    const scheduleUpdate = () => {
      if (frameId !== null) return;
      frameId = window.requestAnimationFrame(updateActiveSection);
    };

    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    return () => {
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [navLinks, basePath]);

  return (
    <nav
      aria-label="Navigasi utama"
      className="hidden items-center gap-1 lg:flex"
    >
      {navLinks.map((link) => {
        const isActive = basePath === "" && activeHref === link.href;
        return (
          <a
            key={link.href}
            href={resolveHref(link.href)}
            aria-current={isActive ? "location" : undefined}
            className={`relative inline-flex min-h-[40px] items-center rounded-lg border px-3 py-2 text-xs font-bold tracking-wide uppercase transition-colors focus-visible:ring-2 focus-visible:ring-lime-accent ${
              isActive
                ? "border-lime-accent/65 bg-lime-accent/15 text-lime-accent shadow-[2px_2px_0_0_#081c18]"
                : "border-transparent text-paper-surface/90 hover:bg-white/10 hover:text-lime-accent"
            }`}
          >
            {link.label}
          </a>
        );
      })}
    </nav>
  );
}

export function ScrollProgressBar() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frameId: number | null = null;

    const updateProgress = () => {
      frameId = null;
      const bar = barRef.current;
      if (!bar) return;

      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio =
        maxScroll > 0
          ? Math.min(1, Math.max(0, window.scrollY / maxScroll))
          : 0;

      bar.style.transform = `scaleX(${ratio})`;
    };

    const scheduleUpdate = () => {
      if (frameId !== null) return;
      frameId = window.requestAnimationFrame(updateProgress);
    };

    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    return () => {
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] w-full overflow-hidden bg-white/10"
    >
      <div
        ref={barRef}
        className="h-full w-full origin-left bg-lime-accent will-change-transform"
        style={{ transform: "scaleX(0)" }}
      />
    </div>
  );
}
