import Image from "next/image";
import { ImageIcon } from "lucide-react";

export interface AssetSlotProps {
  /** Path gambar di `public/` (mis. `/images/team/dpl.jpg`) atau `""` jika belum tersedia */
  src: string;
  /** Teks alternatif wajib untuk aksesibilitas */
  alt: string;
  /** Label informatif yang tampil pada placeholder blueprint saat `src` kosong */
  label?: string;
  /** Petunjuk opsional pada placeholder (mis. "Rasio 4:5" atau "public/images/ig/") */
  hint?: string;
  /** Kelas rasio/ukuran pembungkus, default `aspect-square` */
  className?: string;
  /** Kelas tambahan untuk elemen `Image` */
  imageClassName?: string;
  /** Nilai `sizes` akurat untuk `next/image` */
  sizes?: string;
  /** Mode penyesuaian gambar: `cover` untuk foto, `contain` untuk logo/peta */
  objectFit?: "cover" | "contain";
  /**
   * Gunakan `preload` (pengganti `priority` di Next.js 16) hanya untuk gambar LCP di atas fold.
   */
  preload?: boolean;
  /** Prioritas fetch opsional untuk browser */
  fetchPriority?: "high" | "low" | "auto";
  /** Gunakan `loading="eager"` jika ingin menonaktifkan lazy loading tanpa `<link rel="preload">` */
  loading?: "eager" | "lazy";
  /** Tampilan placeholder: default gelap emerald-lime, atau `paper` untuk kartu terang */
  placeholderTone?: "emerald" | "paper";
  /** Mode kompak untuk slot kecil (mis. avatar logo di Navbar) */
  compact?: boolean;
}

export function AssetSlot({
  src,
  alt,
  label,
  hint,
  className = "aspect-square w-full",
  imageClassName = "",
  sizes = "(max-width: 768px) 100vw, 50vw",
  objectFit = "cover",
  preload = false,
  fetchPriority,
  loading,
  placeholderTone = "emerald",
  compact = false,
}: AssetSlotProps) {
  const trimmedSrc = src.trim();
  const displayLabel = label?.trim() || alt;

  if (!trimmedSrc) {
    const isPaper = placeholderTone === "paper";
    return (
      <div
        role="img"
        aria-label={`${alt} (slot gambar belum diisi)`}
        className={`relative flex flex-col items-center justify-center overflow-hidden border border-dashed text-center select-none ${
          isPaper
            ? "border-emerald-deep/40 bg-emerald-deep/5 text-emerald-deep"
            : "border-lime-accent/55 bg-blueprint-grid text-paper-surface"
        } ${compact ? "p-1.5" : "p-4"} ${className}`}
      >
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute top-1.5 left-1.5 h-2.5 w-2.5 border-t border-l ${
            isPaper ? "border-emerald-deep/45" : "border-lime-accent/65"
          }`}
        />
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute right-1.5 bottom-1.5 h-2.5 w-2.5 border-r border-b ${
            isPaper ? "border-emerald-deep/45" : "border-lime-accent/65"
          }`}
        />

        <span
          aria-hidden="true"
          className={`flex items-center justify-center rounded-full border ${
            compact ? "h-6 w-6" : "mb-2.5 h-10 w-10"
          } ${
            isPaper
              ? "border-emerald-deep/25 bg-emerald-deep/10 text-emerald-deep"
              : "border-lime-accent/40 bg-emerald-dark/70 text-lime-accent"
          }`}
        >
          <ImageIcon className={compact ? "h-3.5 w-3.5" : "h-5 w-5"} />
        </span>

        {!compact && (
          <>
            <span
              className={`max-w-[90%] text-xs font-semibold tracking-wide uppercase ${
                isPaper ? "text-emerald-deep" : "text-lime-accent"
              }`}
            >
              {displayLabel}
            </span>
            {hint && (
              <span
                className={`mt-1 max-w-[92%] text-[11px] leading-snug ${
                  isPaper ? "text-emerald-deep/75" : "text-paper-surface/75"
                }`}
              >
                {hint}
              </span>
            )}
          </>
        )}
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image
        src={trimmedSrc}
        alt={alt}
        fill
        sizes={sizes}
        preload={preload}
        fetchPriority={fetchPriority}
        loading={preload ? undefined : loading}
        className={`${
          objectFit === "contain" ? "object-contain" : "object-cover"
        } ${imageClassName}`}
      />
    </div>
  );
}
