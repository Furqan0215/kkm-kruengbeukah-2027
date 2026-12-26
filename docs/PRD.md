# PRD — Website Portofolio KKM Desa Krueng Beukah 2027

## 1. Identitas & Konteks Proyek
- **Nama Program**: KKM Desa Krueng Beukah — Universitas Almuslim (Umuslim) Angkatan XXX Tahun 2027
- **Lokasi Pengabdian**: Desa Krueng Beukah, Kec. Peusangan Selatan, Kab. Bireuen, Provinsi Aceh
- **Dosen Pembimbing Lapangan (DPL)**: Chalis As'ari, S.Pd.I., M.Pd.
- **Instagram Resmi**: `@kkm_kruengbeukah27` (`https://www.instagram.com/kkm_kruengbeukah27/`)
- **Tujuan Produk**: Portal portofolio digital yang profesional, estetik, selaras dengan identitas Instagram kelompok, cepat diakses di jaringan seluler pedesaan, gratis permanen, dan mudah diperbarui oleh tim non-teknis (PDD).
- **Audiens Utama**: Pihak kampus (LPPM/DPL Universitas Almuslim), perangkat dan warga Desa Krueng Beukah, serta pengunjung media sosial.

## 2. Keputusan Arsitektur Terkunci (DILARANG Diubah Tanpa Izin)
| Area | Keputusan Final |
| :--- | :--- |
| Framework | Next.js (App Router), React, TypeScript (strict mode) |
| Styling & Ikon | Tailwind CSS + `lucide-react` |
| Font | `next/font/google` (`Anton` weight `400`, `Plus Jakarta Sans`, `Caveat`) |
| Hosting & CI/CD | Vercel Hobby Plan (Gratis) terhubung ke GitHub |
| Pengelolaan Konten | **Opsi A**: File statis terstruktur di `data/*.ts` (bisa diedit via GitHub Web oleh tim PDD) |
| Galeri Instagram | **Opsi B**: Kurasi manual grid 3×3 (`data/instagram.ts`), **tanpa** Meta Graph API / widget pihak ketiga |
| Fitur Tambahan | Aktif: **Arsip Dokumen Publik** (`data/documents.ts`) & **Buku Tamu / Form Aspirasi** via Web3Forms |
| Status Aset Awal | **Kosong**. Semua gambar memakai `<AssetSlot/>` selama path masih `""`; semua array data awal bernilai `[]` |

## 3. Sistem Desain (Visual DNA)
Estetika mengusung gaya **Modern Editorial Collage & Tactical Map** yang selaras dengan feed Instagram kelompok:
- **Palet Warna**:
  - `emerald-deep`: `#0B3B32` (latar utama Cartesian Blueprint Grid)
  - `emerald-dark`: `#081C18` (latar gelap untuk section kontras & footer)
  - `slate-navy`: `#132A3A` (transisi gradasi hero section)
  - `lime-accent`: `#8CE03B` (judul stiker, tombol utama, badge status)
  - `amber-flame`: `#F59E0B` (aksen sekunder elemen obor logo & kartu DPL)
  - `paper-surface`: `#F8FAFC` (kartu sobekan kertas catatan, dokumen, dan form)
- **Motif Grafis**:
  - Latar *Cartesian Blueprint Grid* murni CSS (`linear-gradient`, ukuran 32×32 px).
  - Tipografi judul *die-cut sticker* (`.sticker-text`: teks lime dengan stroke putih dan bayangan lembut).
  - Bingkai kartu stiker (`.sticker-card`: border putih solid + hard drop shadow).
  - Elemen aksen asterisk 8-sudut hijau limau, garis panah putus-putus, dan ikon *pushpin* pada kartu profil desa.

## 4. Struktur Halaman & Komponen Utama
Website memakai arsitektur **Hybrid Single-Page Showcase** (`app/page.tsx`) + rute detail opsional (`app/proker/[slug]/page.tsx`):
1. `Navbar` (`components/layout/Navbar.tsx`) — Sticky glassmorphism, identitas Umuslim Angkatan XXX, navigasi anchor, tombol CTA `@kkm_kruengbeukah27`.
2. `HeroCollage` (`components/sections/HeroCollage.tsx`) — Komposisi kolase hero + tombol interaktif Filosofi Logo (modal/drawer).
3. `VillageProfile` (`components/sections/VillageProfile.tsx`) — Kartu catatan sobekan kertas profil Desa Krueng Beukah + slot peta wilayah interaktif dengan titik pin/tooltip tanpa SDK Google Maps.
4. `TeamGrid` (`components/sections/TeamGrid.tsx`) — Kartu khusus DPL + filter divisi (`Semua`, `BPH`, `Acara`, `Humas & PDD`, `Perlengkapan`, `Konsumsi`) + kartu ID Card anggota.
5. `ProkerBoard` (`components/sections/ProkerBoard.tsx`) — Kartu program kerja dengan status (`Perencanaan`, `Berjalan`, `Selesai`), filter kategori, dan tautan detail.
6. `InstagramCuratedGrid` (`components/sections/InstagramCuratedGrid.tsx`) — Grid 3×3 (rasio 4:5) dengan placeholder 9 slot otomatis jika kosong + modal lightbox.
7. `DocumentArchive` (`components/sections/DocumentArchive.tsx`) — Filter kategori (`Proposal`, `Buku Saku`, `Rilis Pers`, `Laporan`) + empty-state informatif.
8. `AspirationForm` (`components/sections/AspirationForm.tsx`) — Form Buku Tamu & Aspirasi terhubung ke Web3Forms via `NEXT_PUBLIC_WEB3FORMS_KEY` (mode preview aman jika key belum dipasang).
9. `Footer` (`components/layout/Footer.tsx`) — Hak cipta, identitas kampus/desa, tautan cepat, dan CTA Instagram.

## 5. Struktur Direktori Wajib
- `app/` — Routing, layout global, metadata SEO, `globals.css`.
- `components/layout/` — `Navbar`, `Footer`.
- `components/sections/` — Satu file per section utama.
- `components/ui/` — Primitif UI reusable (`AssetSlot`, `AsteriskIcon`, `StickerBadge`).
- `data/` — Area khusus tim PDD (`site.ts`, `team.ts`, `proker.ts`, `instagram.ts`, `documents.ts`, `logo-philosophy.ts`).
- `types/content.ts` — Kontrak TypeScript untuk seluruh file di `data/`.
- `public/images/{brand,team,ig,proker}/` dan `public/docs/` — Tempat unggah aset manual.

## 6. Batasan Keras (Out of Scope / Dilarang)
- DILARANG menambahkan database (MySQL, Firebase, Supabase, Prisma).
- DILARANG menambahkan CMS pihak ketiga (Sanity, Strapi, Keystatic, Decap).
- DILARANG memasang SDK Google Maps berbayar, widget Instagram ber-watermark, atau library animasi berat jika CSS/Tailwind cukup.
- DILARANG mengarang nama anggota, foto palsu (stock photo eksternal/URL acak), atau klaim statistik desa fiktif. Gunakan placeholder resmi `<AssetSlot/>` dan empty-state yang rapi.
- DILARANG mengerjakan lebih dari satu fase tanpa persetujuan pengguna.

## 7. Peta Tahapan Eksekusi & Kriteria Selesai (DoD)
- **Fase 0 — Audit & Inisialisasi**: Cek isi repo/versi paket, pastikan TypeScript & Tailwind aktif, pasang `lucide-react`, buat `.env.local.example` & struktur folder. *(DoD: proyek kosong berjalan bersih tanpa error).*
- **Fase 1 — Design System & Kontrak Data**: Implementasi `globals.css`, `layout.tsx`, `types/content.ts`, semua file `data/*.ts` (kosong siap isi kecuali identitas resmi), dan komponen `ui/` (`AssetSlot`, `AsteriskIcon`, `StickerBadge`). *(DoD: `npm run build` lulus).*
- **Fase 2 — Kerangka Global & Hero**: Bangun `Navbar`, `Footer`, dan `HeroCollage` + modal Filosofi Logo, lalu pasang ke `app/page.tsx`. *(DoD: responsif di mobile 375px & desktop, animasi halus).*
- **Fase 3 — Profil Desa, Tim & Proker**: Bangun `VillageProfile`, `TeamGrid`, dan `ProkerBoard` beserta empty-state elegan. *(DoD: semua filter berfungsi, nol teks/foto hardcoded di komponen).*
- **Fase 4 — Galeri IG, Arsip Dokumen & Aspirasi**: Bangun `InstagramCuratedGrid` (9 slot placeholder + lightbox), `DocumentArchive`, dan `AspirationForm` (Web3Forms). *(DoD: form aman tanpa API key, modal bisa ditutup dengan Esc/overlay).*
- **Fase 5 — Rute Detail, Dokumentasi PDD & QA Akhir**: Opsional `app/proker/[slug]/page.tsx`, buat `CONTRIBUTING_KONTEN.md`, metadata OpenGraph/SEO, audit aksesibilitas/kontras, dan verifikasi `npm run lint` + `npm run build`. *(DoD: nol error TypeScript/ESLint/build, siap push ke GitHub & deploy ke Vercel).*