import type { DocumentCategory, PublicDocument } from "@/types/content";

/**
 * Daftar kategori arsip dokumen resmi (digunakan oleh DocumentArchive).
 */
export const documentCategories: readonly DocumentCategory[] = [
  "Proposal",
  "Buku Saku",
  "Rilis Pers",
  "Laporan",
  "Lainnya",
] as const;

/**
 * Arsip dokumen publik KKM Desa Krueng Beukah 2027.
 *
 * PANDUAN TIM PDD:
 * - File besar (> 10 MB): unggah ke Google Drive, set akses "Siapa saja yang memiliki link" (Pelihat),
 *   lalu tempel tautannya pada kolom `url`.
 * - File lokal (< 10 MB): unggah ke `public/docs/`, lalu isi `url: "/docs/nama-file.pdf"`.
 * - Pilihan `category`: "Proposal" | "Buku Saku" | "Rilis Pers" | "Laporan" | "Lainnya"
 * - Pilihan `fileFormat`: "PDF" | "DOCX" | "XLSX" | "PPTX" | "Lainnya"
 * - Format `updatedAt`: "YYYY-MM-DD"
 */
export const publicDocuments: PublicDocument[] = [
  // Contoh dokumen (hapus tanda // saat dokumen resmi siap dipublikasikan):
  // {
  //   id: "doc-01",
  //   title: "Proposal Kegiatan KKM 2027",
  //   category: "Proposal",
  //   description:
  //     "Rancangan program kerja utama dan pendukung selama masa pengabdian.",
  //   url: "https://drive.google.com/file/d/ID_FILE_DRIVE/view",
  //   updatedAt: "2027-01-10",
  //   fileFormat: "PDF",
  // },
  // {
  //   id: "doc-02",
  //   title: "Rilis Pers Pembukaan KKM",
  //   category: "Rilis Pers",
  //   description:
  //     "Siaran pers resmi kegiatan pelepasan dan penerimaan mahasiswa di desa.",
  //   url: "/docs/rilis-pers-pembukaan.pdf",
  //   updatedAt: "2027-01-12",
  //   fileFormat: "PDF",
  // },
];
