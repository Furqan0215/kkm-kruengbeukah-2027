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
  instagramUrl: "https://www.instagram.com/kkm_kruengbeukah27/",
  // Contoh setelah koordinat resmi tersedia: "https://maps.app.goo.gl/..."
  googleMapsUrl: "https://maps.app.goo.gl/3DotdKe8BTR7U9b19",
  // Embed Google Maps satelit interaktif gratis (tanpa API key)
  googleMapsEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7554.007429875002!2d96.7884131402735!3d5.165495029247409!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3047664b401c33c3%3A0xc546ed855a1af748!2sKrueng%20Beukah%2C%20Kec.%20Peusangan%20Sel.%2C%20Kabupaten%20Bireuen%2C%20Aceh!5e1!3m2!1sid!2sid!4v1798312371726!5m2!1sid!2sid",

  schedule: {
    briefingDate: "2026-12-31", // Perbekalan KKM — 31 Desember 2026
    startDate: "2027-01-04", // Mulai KKM / Hari ke-1 — 4 Januari 2027
    // Hari ke-22 inklusif (25 Jan 2027). Ubah ke "2027-01-26" jika penarikan dilakukan keesokan pagi.
    endDate: "2027-01-25",
    totalDays: 22,
  },

  dpl: {
    name: "Chalis As'ari, S.Pd.I., M.Pd.",
    role: "Dosen Pembimbing Lapangan (DPL)",
    photoUrl: "", // Contoh setelah upload: "/images/team/dpl.jpg"
  },

  assets: {
    logoUrl:"/images/brand/logo-kkm.png",
    heroBackgroundUrl: "/images/brand/perbukitan.jpg",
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
      "Geser dan perbesar peta untuk melihat wilayah Desa Krueng Beukah, atau buka Google Maps untuk rute navigasi langsung.",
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
