import type { IgPostItem } from "@/types/content";

/**
 * Kurasi manual galeri Instagram @kkm_kruengbeukah27 (grid 3x3 rasio 4:5).
 * Tanpa Meta Graph API / widget pihak ketiga.
 *
 * PANDUAN TIM PDD:
 * - Unggah foto potret rasio 4:5 (1080x1350px) ke `public/images/ig/`.
 * - Urutan item menentukan posisi grid (item ke-1 muncul di kiri atas).
 * - Usahakan jumlah total kelipatan 3 (3, 6, atau 9 postingan) agar baris selalu rapi.
 * - Pilihan `type`: "image" | "carousel" | "reel"
 * - Format `date`: "YYYY-MM-DD" (contoh: "2027-01-05")
 */
export const curatedIgPosts: IgPostItem[] = [
  // Contoh postingan (hapus tanda // saat foto sudah diunggah ke public/images/ig/):
  // {
  //   id: "ig-01",
  //   title: "Filosofi Logo KKM",
  //   caption: "Makna di balik identitas visual KKM Desa Krueng Beukah 2027.",
  //   imageUrl: "/images/ig/post-01.jpg",
  //   permalink: "https://instagram.com/p/KODE_POST_01",
  //   type: "carousel",
  //   date: "2027-01-05",
  // },
  // {
  //   id: "ig-02",
  //   title: "Rilis Logo Resmi",
  //   caption: "Memperkenalkan logo resmi KKM Desa Krueng Beukah Umuslim Angkatan XXX.",
  //   imageUrl: "/images/ig/post-02.jpg",
  //   permalink: "https://instagram.com/p/KODE_POST_02",
  //   type: "image",
  //   date: "2027-01-05",
  // },
];
