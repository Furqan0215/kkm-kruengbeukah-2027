import type { LogoPhilosophyConfig } from "@/types/content";

/**
 * Filosofi elemen logo resmi KKM Desa Krueng Beukah 2027.
 *
 * PANDUAN TIM PDD:
 * - Tambahkan penjelasan resmi tiap elemen logo ke dalam array `items`.
 * - Pilihan nilai `accent`: "emerald" | "lime" | "amber" | "white"
 */
export const logoPhilosophy: LogoPhilosophyConfig = {
  heading: "Filosofi Logo KKM",
  intro:
    "Mengenal makna di balik identitas visual resmi KKM Desa Krueng Beukah — Universitas Almuslim Angkatan XXX Tahun 2027.",
  emptyNote:
    "Uraian resmi setiap elemen logo sedang disiapkan oleh tim PDD pada file data/logo-philosophy.ts.",
  items: [
    {
      id: "logo-keseluruhan",
      symbol: "Keseluruhan Logo",
      title: "Pengabdian & Kemajuan Berkelanjutan",
      meaning:
        "Melambangkan pengabdian yang membumi, bersinergi dengan warga, dan menyalakan semangat kemajuan berkelanjutan bagi desa.",
      accent: "white",
    },
    {
      id: "logo-api-oranye",
      symbol: "Api Oranye",
      title: "Semangat & Cahaya Ilmu",
      meaning:
        "Melambangkan semangat membara, cahaya ilmu, serta kehangatan pengabdian mahasiswa saat membaur bersama warga.",
      accent: "amber",
    },
    {
      id: "logo-lengkung-kuning",
      symbol: "Lengkung Kuning",
      title: "Sinergi Kampus & Masyarakat",
      meaning:
        "Melambangkan wadah sinergi antara kampus dan masyarakat, memadukan ilmu akademik dengan kearifan lokal demi harapan kemajuan gampong.",
      accent: "lime",
    },
    {
      id: "logo-lekukan-hijau",
      symbol: "Lekukan Hijau",
      title: "Pertumbuhan & Dampak Lestari",
      meaning:
        "Melambangkan aliran kehidupan, pertumbuhan, dan keberlanjutan program kerja yang memberi dampak lestari bagi Desa Krueng Beukah.",
      accent: "emerald",
    },
  ],
};
