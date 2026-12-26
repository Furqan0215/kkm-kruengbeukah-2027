"use client";

import { useEffect, useRef, type ReactNode } from "react";

export interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}

/**
 * Scroll reveal ringan berbasis CSS transition + native IntersectionObserver.
 * Aman terhadap SSR (konten tidak pernah macet di opacity-0 jika JS gagal atau
 * prefers-reduced-motion aktif). Jangan membungkus elemen modal atau position: fixed.
 */
export function ScrollReveal({
  children,
  className = "",
  delayMs = 0,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (
      prefersReducedMotion ||
      typeof window.IntersectionObserver === "undefined"
    ) {
      element.dataset.reveal = "shown";
      return;
    }

    const rect = element.getBoundingClientRect();
    if (rect.top < window.innerHeight * 1.05) {
      element.dataset.reveal = "shown";
      return;
    }

    element.dataset.reveal = "hidden";

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
            element.dataset.reveal = "shown";
            observer.disconnect();
            break;
          }
        }
      },
      {
        threshold: 0.06,
        rootMargin: "0px 0px -24px 0px",
      }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={ref}
      style={delayMs > 0 ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={`transition-[opacity,transform] duration-500 ease-out data-[reveal=hidden]:translate-y-4 data-[reveal=hidden]:opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${className}`}
    >
      {children}
    </div>
  );
}
