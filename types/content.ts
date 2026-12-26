/**
 * Kontrak tipe TypeScript untuk seluruh file konten di folder `data/`.
 * Tim PDD tidak perlu mengubah file ini — cukup perbarui file di `data/*.ts`.
 */

export interface NavLinkItem {
  label: string;
  href: string;
}

export interface DplProfile {
  name: string;
  role: string;
  photoUrl: string;
}

export interface SiteAssets {
  logoUrl: string;
  heroBackgroundUrl: string;
  villageMapUrl: string;
}

export interface VillageMapPin {
  id: string;
  label: string;
  description: string;
  /** Posisi horizontal pada slot peta dalam persen (0–100) */
  xPercent: number;
  /** Posisi vertikal pada slot peta dalam persen (0–100) */
  yPercent: number;
}

export interface VillageInfo {
  overview: string;
  potentials: string[];
  mapNote: string;
}

export interface KkmSchedule {
  /** Tanggal pembekalan / perbekalan KKM ("YYYY-MM-DD") */
  briefingDate: string;
  /** Tanggal mulai KKM / Hari ke-1 ("YYYY-MM-DD") */
  startDate: string;
  /** Tanggal berakhir KKM inklusif ("YYYY-MM-DD") */
  endDate: string;
  /** Total hari pelaksanaan KKM */
  totalDays: number;
}

export interface SiteConfig {
  programName: string;
  shortTitle: string;
  university: string;
  universityShort: string;
  cohort: string;
  year: number;
  village: string;
  district: string;
  regency: string;
  province: string;
  locationFull: string;
  periodLabel: string;
  tagline: string;
  description: string;
  instagramHandle: string;
  instagramUrl: string;
  /** Tautan Google Maps biasa opsional (tanpa SDK berbayar). Kosongkan "" jika belum tersedia. */
  googleMapsUrl?: string;
  /** URL embed iframe Google Maps opsional (tanpa API key berbayar). Kosongkan "" jika belum tersedia. */
  googleMapsEmbedUrl?: string;
  schedule: KkmSchedule;
  dpl: DplProfile;
  assets: SiteAssets;
  villageInfo: VillageInfo;
  mapPins: VillageMapPin[];
  navLinks: NavLinkItem[];
}

export type LogoAccent = "emerald" | "lime" | "amber" | "white";

export interface LogoPhilosophyItem {
  id: string;
  symbol: string;
  title: string;
  meaning: string;
  accent: LogoAccent;
}

export interface LogoPhilosophyConfig {
  heading: string;
  intro: string;
  emptyNote: string;
  items: LogoPhilosophyItem[];
}

export type TeamDivision =
  | "BPH"
  | "Acara"
  | "Humas & PDD"
  | "Perlengkapan"
  | "Konsumsi";

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  division: TeamDivision;
  studyProgram: string;
  photoUrl: string;
  /** Handle Instagram pribadi opsional (mis. "@username" atau "username") */
  instagramHandle?: string;
}

export type ProkerCategory = "Utama" | "Pendukung" | "Sosial" | "Keagamaan";

export type ProkerStatus = "Perencanaan" | "Berjalan" | "Selesai";

export interface ProkerItem {
  slug: string;
  title: string;
  category: ProkerCategory;
  status: ProkerStatus;
  date: string;
  location: string;
  summary: string;
  coverUrl: string;
  objectives?: string[];
  outcomes?: string[];
  galleryUrls?: string[];
}

export type IgPostType = "image" | "carousel" | "reel";

export interface IgPostItem {
  id: string;
  title: string;
  caption: string;
  imageUrl: string;
  permalink: string;
  type: IgPostType;
  date: string;
}

export type DocumentCategory =
  | "Proposal"
  | "Buku Saku"
  | "Rilis Pers"
  | "Laporan"
  | "Lainnya";

export type DocumentFileFormat = "PDF" | "DOCX" | "XLSX" | "PPTX" | "Lainnya";

export interface PublicDocument {
  id: string;
  title: string;
  category: DocumentCategory;
  description: string;
  url: string;
  updatedAt: string;
  fileFormat: DocumentFileFormat;
}
