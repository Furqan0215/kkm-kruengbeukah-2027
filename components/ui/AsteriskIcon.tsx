export interface AsteriskIconProps {
  className?: string;
  size?: number;
  title?: string;
  /** Rotasi lambat dekoratif (otomatis nonaktif saat prefers-reduced-motion) */
  spin?: boolean;
}

/**
 * Ikon SVG asterisk 8-sudut ringan khas identitas visual @kkm_kruengbeukah27.
 */
export function AsteriskIcon({
  className = "text-lime-accent",
  size = 28,
  title,
  spin = false,
}: AsteriskIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role={title ? "img" : "presentation"}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      className={`shrink-0 ${spin ? "animate-spin-slow" : ""} ${className}`}
    >
      {title && <title>{title}</title>}
      <rect x="27" y="4" width="10" height="56" rx="5" fill="currentColor" />
      <rect x="4" y="27" width="56" height="10" rx="5" fill="currentColor" />
      <rect
        x="27"
        y="4"
        width="10"
        height="56"
        rx="5"
        transform="rotate(45 32 32)"
        fill="currentColor"
      />
      <rect
        x="27"
        y="4"
        width="10"
        height="56"
        rx="5"
        transform="rotate(-45 32 32)"
        fill="currentColor"
      />
    </svg>
  );
}
