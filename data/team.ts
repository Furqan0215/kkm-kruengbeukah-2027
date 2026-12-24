import type { TeamDivision, TeamMember } from "@/types/content";

/**
 * Daftar filter divisi resmi (digunakan oleh TeamGrid).
 */
export const teamDivisions: readonly TeamDivision[] = [
  "BPH",
  "Acara",
  "Humas & PDD",
  "Perlengkapan",
  "Konsumsi",
] as const;

/**
 * Daftar anggota kelompok KKM Desa Krueng Beukah 2027.
 *
 * PANDUAN TIM PDD:
 * - Unggah foto rasio 1:1 ke `public/images/team/` (huruf kecil, tanpa spasi).
 * - Biarkan `photoUrl: ""` jika foto anggota belum tersedia.
 * - Pastikan `id` unik untuk setiap anggota ("m-01", "m-02", dst.).
 * - Pilihan `division` wajib persis salah satu dari:
 *   "BPH" | "Acara" | "Humas & PDD" | "Perlengkapan" | "Konsumsi"
 */
export const teamMembers: TeamMember[] = [
  // Contoh data anggota (hapus tanda // saat data resmi sudah tersedia):
  // {
  //   id: "m-01",
  //   name: "Nama Lengkap Ketua",
  //   role: "Ketua Kelompok",
  //   division: "BPH",
  //   studyProgram: "Nama Program Studi",
  //   photoUrl: "/images/team/ketua.jpg",
  // },
  // {
  //   id: "m-02",
  //   name: "Nama Lengkap Anggota PDD",
  //   role: "Koordinator Humas & PDD",
  //   division: "Humas & PDD",
  //   studyProgram: "Nama Program Studi",
  //   photoUrl: "",
  // },
];
