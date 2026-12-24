import type { ReactNode } from "react";

export type StickerBadgeVariant =
  | "lime"
  | "amber"
  | "paper"
  | "emerald"
  | "dark";

export interface StickerBadgeProps {
  children: ReactNode;
  variant?: StickerBadgeVariant;
  tilt?: "none" | "left" | "right";
  className?: string;
}

const variantClasses: Record<StickerBadgeVariant, string> = {
  lime: "bg-lime-accent text-emerald-dark border-white",
  amber: "bg-amber-flame text-emerald-dark border-white",
  paper: "bg-paper-surface text-emerald-deep border-emerald-dark",
  emerald: "bg-emerald-deep text-lime-accent border-white",
  dark: "bg-emerald-dark text-paper-surface border-lime-accent/80",
};

const tiltClasses: Record<NonNullable<StickerBadgeProps["tilt"]>, string> = {
  none: "",
  left: "-rotate-2",
  right: "rotate-2",
};

/**
 * Label / badge die-cut bergaya stiker kolase yang konsisten dengan Visual DNA.
 */
export function StickerBadge({
  children,
  variant = "lime",
  tilt = "none",
  className = "",
}: StickerBadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border-2 px-3 py-1 text-xs font-extrabold tracking-wider uppercase shadow-[3px_3px_0_0_#081c18] ${variantClasses[variant]} ${tiltClasses[tilt]} ${className}`}
    >
      {children}
    </span>
  );
}
