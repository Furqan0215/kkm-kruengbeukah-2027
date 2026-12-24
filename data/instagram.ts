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
  {
    id: "ig-01",
    title: "Filosofi Logo KKM",
    caption: "Makna di balik identitas visual KKM Desa Krueng Beukah 2027.",
    imageUrl: "/images/ig/9.jpg",
    permalink: "https://www.instagram.com/kkm_kruengbeukah27/",
    type: "carousel",
    date: "2026-12-25",
  },
  {
    id: "ig-02",
    title: "Logo Resmi KKM",
    caption: "Identitas resmi KKM Desa Krueng Beukah Universitas Almuslim Angkatan XXX.",
    imageUrl: "/images/ig/8.jpg",
    permalink: "https://www.instagram.com/kkm_kruengbeukah27/",
    type: "image",
    date: "2026-12-25",
  },
  {
    id: "ig-03",
    title: "Rilis Logo",
    caption: "Memperkenalkan logo resmi KKM Desa Krueng Beukah 2027.",
    imageUrl: "/images/ig/7.jpg",
    permalink: "https://www.instagram.com/kkm_kruengbeukah27/",
    type: "image",
    date: "2026-12-25",
  },
  {
    id: "ig-04",
    title: "Rilis Lokasi",
    caption: "Lokasi pengabdian di Desa Krueng Beukah, Kec. Peusangan Selatan, Kab. Bireuen, Aceh.",
    imageUrl: "/images/ig/6.jpg",
    permalink: "https://www.instagram.com/kkm_kruengbeukah27/",
    type: "image",
    date: "2026-12-25",
  },
  {
    id: "ig-05",
    title: "Profil Singkat Desa",
    caption: "Desa Krueng Beukah menjunjung nilai kekeluargaan, gotong royong, adat Aceh, dan keagamaan.",
    imageUrl: "/images/ig/5.jpg",
    permalink: "https://www.instagram.com/kkm_kruengbeukah27/",
    type: "image",
    date: "2026-12-25",
  },
  {
    id: "ig-06",
    title: "Peta Desa Krueng Beukah",
    caption: "Gambaran wilayah pengabdian KKM di Desa Krueng Beukah.",
    imageUrl: "/images/ig/4.jpg",
    permalink: "https://www.instagram.com/kkm_kruengbeukah27/",
    type: "image",
    date: "2026-12-25",
  },
  {
    id: "ig-07",
    title: "Coming Soon (1/3)",
    caption: "KKM Desa Krueng Beukah 2027 Universitas Almuslim Angkatan XXX.",
    imageUrl: "/images/ig/3.jpg",
    permalink: "https://www.instagram.com/kkm_kruengbeukah27/",
    type: "image",
    date: "2026-12-25",
  },
  {
    id: "ig-08",
    title: "Coming Soon (2/3)",
    caption: "KKM Desa Krueng Beukah 2027 segera hadir.",
    imageUrl: "/images/ig/2.jpg",
    permalink: "https://www.instagram.com/kkm_kruengbeukah27/",
    type: "carousel",
    date: "2026-12-25",
  },
  {
    id: "ig-09",
    title: "Coming Soon (3/3)",
    caption: "KKM Desa Krueng Beukah 2027 Universitas Almuslim Angkatan XXX.",
    imageUrl: "/images/ig/1.jpg",
    permalink: "https://www.instagram.com/kkm_kruengbeukah27/",
    type: "image",
    date: "2026-12-25",
  },
];
