import type {
  ProkerCategory,
  ProkerItem,
  ProkerStatus,
} from "@/types/content";

/**
 * Daftar kategori & status program kerja resmi (digunakan oleh ProkerBoard).
 */
export const prokerCategories: readonly ProkerCategory[] = [
  "Utama",
  "Pendukung",
  "Sosial",
  "Keagamaan",
] as const;

export const prokerStatuses: readonly ProkerStatus[] = [
  "Perencanaan",
  "Berjalan",
  "Selesai",
] as const;

/**
 * Daftar program kerja & logbook KKM Desa Krueng Beukah 2027.
 *
 * PANDUAN TIM PDD:
 * - Unggah foto sampul rasio 16:9 atau 4:3 ke `public/images/proker/` (huruf kecil, tanpa spasi).
 * - Biarkan `coverUrl: ""` jika kegiatan belum berjalan atau foto belum tersedia.
 * - `slug`: huruf kecil tanpa spasi (dipisah tanda `-`), dipakai untuk URL `/proker/[slug]`.
 * - Pilihan `category`: "Utama" | "Pendukung" | "Sosial" | "Keagamaan"
 * - Pilihan `status`: "Perencanaan" | "Berjalan" | "Selesai"
 */
export const prokerItems: ProkerItem[] = [
  // Contoh program kerja (hapus tanda // saat data resmi sudah tersedia):
  // {
  //   slug: "gotong-royong-meunasah",
  //   title: "Gotong Royong Kebersihan Meunasah",
  //   category: "Sosial",
  //   status: "Perencanaan",
  //   date: "Januari 2027",
  //   location: "Meunasah Desa Krueng Beukah",
  //   summary:
  //     "Kegiatan kerja bakti bersama warga membersihkan area ibadah dan lingkungan sekitar.",
  //   coverUrl: "",
  //   objectives: [
  //     "Menjaga kebersihan dan kenyamanan area ibadah desa.",
  //   ],
  //   outcomes: [],
  //   galleryUrls: [],
  // },
];
