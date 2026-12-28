import type { TeamDivision, TeamMember } from "@/types/content";

/**
 * Daftar filter divisi resmi (digunakan oleh TeamGrid).
 */
export const teamDivisions: readonly TeamDivision[] = [
  "BPH",
  "PDD",
  "Logistik",
  "Humas",
] as const;

/**
 * Daftar anggota kelompok KKM Desa Krueng Beukah 2027 (formasi 10 anggota).
 *
 * PANDUAN TIM PDD:
 * - Unggah foto potret rasio 3:4 ke `public/images/team/` (huruf kecil, tanpa spasi).
 * - Biarkan `photoUrl: ""` jika foto anggota belum tersedia.
 * - Pastikan `id` unik untuk setiap anggota ("m-01" s.d. "m-10").
 * - `instagramHandle` bersifat opsional (boleh "@username" atau "username").
 * - Pilihan `division` wajib persis salah satu dari:
 *   "BPH" | "PDD" | "Logistik" | "Humas"
 */
export const teamMembers: TeamMember[] = [
  {
    id: "m-01",
    name: "Furqan",
    role: "Ketua",
    division: "BPH",
    studyProgram: "S1 Informatika",
    photoUrl: "/images/team/furqan.jpeg",
  },
  {
    id: "m-02",
    name: "Putri Faziratul Jannati",
    role: "Sekretaris 1",
    division: "BPH",
    studyProgram: "S1 Informatika Medis",
    photoUrl: "/images/team/putri-faziratul-jannati.jpeg",
  },
  {
    id: "m-03",
    name: "Nurfaizah",
    role: "Sekretaris 2",
    division: "BPH",
    studyProgram: "S1 Informatika",
    photoUrl: "/images/team/nurfaizah.jpeg",
  },
  {
    id: "m-04",
    name: "Cut Mulina",
    role: "Bendahara",
    division: "BPH",
    studyProgram: "S1 Pendidikan Guru Sekolah Dasar (PGSD)",
    photoUrl: "/images/team/cut-mulina.jpeg",
  },
  {
    id: "m-05",
    name: "Haikal Al Munzammil",
    role: "Anggota Divisi PDD",
    division: "PDD",
    studyProgram: "S1 Pendidikan Guru Sekolah Dasar (PGSD)",
    photoUrl: "/images/team/haikal-al-munzammil.jpeg",
  },
  {
    id: "m-06",
    name: "Salshabila",
    role: "Anggota Divisi PDD",
    division: "PDD",
    studyProgram: "S1 Teknik Sipil",
    photoUrl: "/images/team/salshabila.jpeg",
  },
  {
    id: "m-07",
    name: "Alfiatul Rahmi",
    role: "Anggota Divisi PDD",
    division: "PDD",
    studyProgram: "S1 Administrasi Publik",
    photoUrl: "/images/team/alfiatul-rahmi.jpeg",
  },
  {
    id: "m-08",
    name: "Misbahul Jannah",
    role: "Anggota Divisi Logistik",
    division: "Logistik",
    studyProgram: "S1 Pendidikan Guru Sekolah Dasar (PGSD)",
    photoUrl: "/images/team/misbahul-jannah.jpeg",
  },
  {
    id: "m-09",
    name: "Husnul Khatimah",
    role: "Anggota Divisi Logistik",
    division: "Logistik",
    studyProgram: "S1 Pendidikan Guru Sekolah Dasar (PGSD)",
    photoUrl: "/images/team/husnul-khatimah.jpeg",
  },
  {
    id: "m-10",
    name: "Yuza Amanda",
    role: "Koordinator Humas",
    division: "Humas",
    studyProgram: "S1 Ekonomi Pembangunan",
    photoUrl: "/images/team/yuza-amanda.jpeg",
  },
];
