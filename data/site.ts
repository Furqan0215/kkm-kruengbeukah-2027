import type { SiteConfig } from "@/types/content";

/**
 * Konfigurasi identitas resmi & aset utama website KKM Desa Krueng Beukah 2027.
 *
 * PANDUAN TIM PDD:
 * - Unggah file gambar terlebih dahulu ke `public/images/brand/` (atau `public/images/team/` untuk foto DPL).
 * - Gunakan nama file huruf kecil tanpa spasi (contoh: `logo-kkm.png`, `perbukitan.jpg`).
 * - Biarkan `""` jika aset belum siap — website otomatis menampilkan slot blueprint yang rapi.
 */
export const siteConfig: SiteConfig = {
  programName: "KKM Desa Krueng Beukah",
  shortTitle: "Krueng Beukah '27",
  university: "Universitas Almuslim",
  universityShort: "Umuslim",
  cohort: "Angkatan XXX",
  year: 2027,
  village: "Desa Krueng Beukah",
  district: "Kec. Peusangan Selatan",
  regency: "Kab. Bireuen",
  province: "Provinsi Aceh",
  locationFull:
    "Desa Krueng Beukah, Kec. Peusangan Selatan, Kab. Bireuen, Provinsi Aceh",
  periodLabel: "KKM Angkatan XXX • 2027",
  tagline: "Pengabdian Masyarakat Mahasiswa Universitas Almuslim",
  description:
    "Portal portofolio resmi KKM Desa Krueng Beukah — Universitas Almuslim (Umuslim) Angkatan XXX Tahun 2027 di Kec. Peusangan Selatan, Kab. Bireuen, Provinsi Aceh.",
  instagramHandle: "@kkm_kruengbeukah27",
  instagramUrl: "https://instagram.com/kkm_kruengbeukah27",

  dpl: {
    name: "Chalis As'ari, S.pd.I., M.pd",
    role: "Dosen Pembimbing Lapangan (DPL)",
    photoUrl: "", // Contoh setelah upload: "/images/team/dpl.jpg"
  },

  assets: {
    logoUrl: "", // Contoh setelah upload: "/images/brand/logo-kkm.png"
    heroBackgroundUrl: "", // Contoh setelah upload: "/images/brand/perbukitan.jpg"
    villageMapUrl: "", // Contoh setelah upload: "/images/brand/peta-krueng-beukah.png"
  },

  villageInfo: {
    overview:
      "Desa Krueng Beukah terletak di Kecamatan Peusangan Selatan, Kabupaten Bireuen, Provinsi Aceh. Ruang ini disiapkan untuk merangkum profil wilayah, kehidupan masyarakat, dan dokumentasi lapangan selama pelaksanaan KKM Angkatan XXX Tahun 2027.",
    potentials: [
      // Contoh item (hapus tanda // jika data resmi desa sudah tersedia):
      // "Pertanian & perkebunan masyarakat",
      // "Kegiatan keagamaan & pendidikan meunasah",
    ],
    mapNote:
      "Titik lokasi strategis desa dapat ditambahkan pada daftar `mapPins` di `data/site.ts` setelah peta wilayah diunggah.",
  },

  mapPins: [
    // Contoh titik pin peta interaktif (koordinat dalam persen 0–100 dari ukuran gambar peta):
    // {
    //   id: "pin-meunasah",
    //   label: "Meunasah Desa",
    //   description: "Pusat kegiatan keagamaan dan musyawarah masyarakat.",
    //   xPercent: 52,
    //   yPercent: 48,
    // },
  ],

  navLinks: [
    { label: "Profil Desa", href: "#profil" },
    { label: "Tim & DPL", href: "#tim" },
    { label: "Program Kerja", href: "#proker" },
    { label: "Galeri IG", href: "#galeri" },
    { label: "Dokumen", href: "#dokumen" },
    { label: "Aspirasi", href: "#aspirasi" },
  ],
};
