# Panduan Pembaruan Konten Website (SOP Tim PDD)

Halo Tim PDD! 👋  
Kalian **tidak perlu menginstal aplikasi coding** (seperti VS Code atau Node.js) untuk mengisi foto, dokumen, daftar anggota, program kerja, filosofi logo, maupun galeri Instagram di website **KKM Desa Krueng Beukah 2027**. Semuanya cukup dilakukan **langsung lewat browser HP atau laptop di GitHub**.

---

## Aturan Emas Sebelum Mulai

1. **Hanya sentuh 2 folder ini**:
   - `public/` → tempat **mengunggah** file foto dan PDF.
   - `data/` → tempat **mengisi/mengubah** teks dan daftar konten.
   > **JANGAN mengubah** isi folder `app/`, `components/`, `types/`, `docs/`, atau file pengaturan lain. Jika butuh perubahan tampilan, warna, atau layout, kabari Koordinator Teknis/Developer.
2. **Aturan penamaan file (sangat penting)**:
   - Gunakan **huruf kecil semua**, **tanpa spasi**, dan **tanpa simbol aneh**.
   - Pakai tanda hubung `-` sebagai pengganti spasi.
   - Benar: `logo-kkm.png`, `post-01.jpg`, `gotong-royong-meunasah.jpg`, `proposal-kkm-2027.pdf`
   - Salah: `Foto KKM (1) Final!.JPG`, `Logo Baru.png`
3. **Nama file harus persis sama (peka huruf besar-kecil)**:
   - Di hosting web (Linux/Vercel), `Post-01.JPG` dianggap **berbeda** dengan `post-01.jpg`. Pastikan penulisan nama dan ekstensi (`.jpg`, `.png`, `.webp`, `.pdf`) di folder `data/` **100% sama** dengan file yang diunggah di `public/`.
4. **Jangan hapus tanda baca kode**:
   - Saat mengedit file di `data/`, pertahankan tanda kurung `{ }`, `[ ]`, tanda kutip `" "`, titik dua `:`, dan koma `,` di akhir tiap baris.
   - Tanda `//` di awal baris artinya **catatan/nonaktif**. Hapus tanda `//` hanya pada blok contoh yang ingin kalian aktifkan.
5. **Tenang jika terjadi kesalahan**:
   - Website utama **tidak akan langsung rusak/hilang** jika ada salah ketik kode. Vercel otomatis mempertahankan versi website terakhir yang berhasil tayang sampai kesalahan diperbaiki.

---

## Standar Ukuran & Format Aset (Agar Website Tetap Cepat)

Sebelum mengunggah foto, sebaiknya kompres dulu (misalnya lewat [squoosh.app](https://squoosh.app)) supaya website tetap cepat dibuka warga di jaringan seluler desa.

| Jenis Aset | Lokasi Folder Upload | Rasio Ideal | Ukuran Disarankan | Format |
| :--- | :--- | :--- | :--- | :--- |
| **Logo KKM** | `public/images/brand/` | Bebas / `1:1` (latar transparan) | < 300 KB | `.png` / `.webp` |
| **Latar Hero (Perbukitan)** | `public/images/brand/` | Lanskap `16:9` (lebar ≥ 1280px) | < 400 KB | `.jpg` / `.webp` |
| **Peta Wilayah Desa** | `public/images/brand/` | Kotak `1:1` atau `4:3` | < 400 KB | `.png` / `.webp` |
| **Foto DPL** | `public/images/team/` | Kotak **`1:1`** (wajah di tengah) | < 250 KB | `.jpg` / `.webp` |
| **Foto Anggota** | `public/images/team/` | Potret **`3:4`** (kepala/wajah di bagian atas) | < 300 KB | `.jpg` / `.jpeg` / `.webp` |
| **Sampul Program Kerja** | `public/images/proker/` | Lanskap **`16:9`** (atau `4:3`) | < 350 KB | `.jpg` / `.webp` |
| **Feed Instagram (Grid 3×3)** | `public/images/ig/` | Potret **`4:5`** (1080×1350px) | < 350 KB | `.jpg` / `.webp` |
| **Dokumen Publik** | `public/docs/` *(atau Google Drive)* | — | < 10 MB *(jika lokal)* | `.pdf` |

> **Tips PDF:** Jika ukuran file PDF lebih dari 10 MB (misalnya buku saku bergambar resolusi tinggi atau laporan akhir tebal), unggah ke **Google Drive kelompok** lalu masukkan tautan Google Drive-nya ke `data/documents.ts`.

---

## Alur Kerja Utama (Cukup 3 Langkah)

### Langkah 1 — Unggah File Foto atau PDF ke GitHub
1. Buka repositori `kkm-kruengbeukah-2027` di browser dan login ke akun GitHub kolaborator.
2. Klik folder tujuan di dalam `public/` (contoh: `public` → `images` → `ig`).
3. Di pojok kanan atas daftar file, klik **Add file** → **Upload files**.
4. Tarik/pilih file yang sudah diberi nama rapi (huruf kecil, tanpa spasi).
5. Gulir ke bawah, isi pesan commit singkat (contoh: `Upload foto post IG 01 sampai 03`).
6. Pastikan opsi **Commit directly to the `main` branch** terpilih, lalu klik **Commit changes**.

### Langkah 2 — Perbarui Daftar Teks di Folder `data/`
1. Kembali ke halaman utama repositori, lalu buka folder **`data/`**.
2. Klik file yang ingin diubah (misalnya `instagram.ts`).
3. Klik ikon **pensil** (*Edit this file*) di sisi kanan atas isi file.
4. Tambah atau ubah data sesuai panduan masing-masing file di bawah ini.
5. Klik **Commit changes...** → tulis pesan singkat → klik **Commit changes**.

### Langkah 3 — Tunggu Pembaruan Otomatis (1–3 Menit)
Setelah **Commit changes**, Vercel otomatis memperbarui website live dalam waktu sekitar **1–3 menit**. Refresh browser (atau tekan `Ctrl + Shift + R` di laptop) untuk melihat hasilnya.

---

## Panduan Mengisi Setiap File di Folder `data/`

### 1. `data/site.ts` — Logo, Background Hero, Peta Desa, DPL, Potensi & Pin Peta
Unggah aset terlebih dahulu ke `public/images/brand/` (dan foto DPL ke `public/images/team/`), lalu isi field yang bertanda `""`:

```ts
  dpl: {
    name: "Chalis As'ari, S.Pd.I., M.Pd.",
    role: "Dosen Pembimbing Lapangan (DPL)",
    photoUrl: "/images/team/dpl.jpg",
  },
  assets: {
    logoUrl: "/images/brand/logo-kkm.png",
    heroBackgroundUrl: "/images/brand/perbukitan.jpg",
    villageMapUrl: "/images/brand/peta-krueng-beukah.png",
  },
  villageInfo: {
    overview: "Ringkasan profil Desa Krueng Beukah...",
    potentials: [
      "Pertanian & perkebunan masyarakat",
      "Kegiatan keagamaan & pendidikan meunasah",
    ],
    mapNote: "Klik titik pin pada peta untuk melihat detail lokasi strategis desa.",
  },
  mapPins: [
    {
      id: "pin-meunasah",
      label: "Meunasah Desa",
      description: "Pusat kegiatan keagamaan dan musyawarah masyarakat.",
      xPercent: 52,
      yPercent: 48,
    },
  ],
```

- `xPercent` dan `yPercent` adalah posisi titik pin pada gambar peta dalam persen (`0` sampai `100`).
- Biarkan `""` untuk aset yang belum siap, dan `[]` untuk `potentials` / `mapPins` jika belum ada data resmi. Website otomatis menampilkan slot *blueprint* yang rapi.

---

### 2. `data/logo-philosophy.ts` — Filosofi Logo KKM
Isi narasi resmi setiap elemen logo pada array `items`. Nilai `accent` yang tersedia: `"emerald"` | `"lime"` | `"amber"` | `"white"`.

```ts
import type { LogoPhilosophyConfig } from "@/types/content";

export const logoPhilosophy: LogoPhilosophyConfig = {
  heading: "Filosofi Logo KKM",
  intro:
    "Mengenal makna di balik identitas visual resmi KKM Desa Krueng Beukah — Universitas Almuslim Angkatan XXX Tahun 2027.",
  emptyNote:
    "Uraian resmi setiap elemen logo sedang disiapkan oleh tim PDD pada file data/logo-philosophy.ts.",
  items: [
    {
      id: "logo-obor",
      symbol: "Obor",
      title: "Semangat Ilmu & Pengabdian",
      meaning: "Melambangkan cahaya ilmu pengetahuan yang dibawa mahasiswa untuk masyarakat.",
      accent: "amber",
    },
  ],
};
```

---

### 3. `data/instagram.ts` — Kurasi Galeri Instagram (Grid 3×3)
- Unggah foto ke **`public/images/ig/`** (rasio `4:5` agar tidak terpotong).
- **Urutan menentukan posisi grid** (item pertama muncul di pojok kiri atas).
- Usahakan jumlah total kelipatan **3** (3, 6, atau 9 foto) agar baris grid selalu sejajar.
- Pilihan `type` (wajib persis): `"image"` | `"carousel"` | `"reel"`.
- **Cara ambil `permalink`**: buka unggahan di Instagram → klik *Share* / titik tiga → **Salin tautan**.

```ts
import type { IgPostItem } from "@/types/content";

export const curatedIgPosts: IgPostItem[] = [
  {
    id: "ig-01",
    title: "Filosofi Logo KKM",
    caption: "Makna di balik identitas visual KKM Desa Krueng Beukah 2027.",
    imageUrl: "/images/ig/post-01.jpg",
    permalink: "https://instagram.com/p/KODE_POST_01",
    type: "carousel",
    date: "2027-01-05",
  },
  {
    id: "ig-02",
    title: "Rilis Logo Resmi",
    caption: "Memperkenalkan logo resmi KKM Desa Krueng Beukah Umuslim Angkatan XXX.",
    imageUrl: "/images/ig/post-02.jpg",
    permalink: "https://instagram.com/p/KODE_POST_02",
    type: "image",
    date: "2027-01-05",
  },
];
```

---

### 4. `data/team.ts` — Daftar Anggota Kelompok (10 Anggota) & Divisi
- Formasi kelompok berjumlah **10 anggota** (di desktop ditampilkan rapi **2 baris × 5 kolom**).
- Daftar filter divisi disimpan di `teamDivisions` (`"BPH"`, `"PDD"`, `"Logistik"`, `"Humas"`). **Jangan diubah** kecuali disetujui developer agar tombol filter tetap sinkron.
- Unggah foto potret rasio **`3:4`** ke **`public/images/team/`** (boleh `photoUrl: ""` jika foto belum siap).
- Pastikan `id` unik untuk setiap anggota (`"m-01"` s.d. `"m-10"`).
- Field opsional **`instagramHandle`**: isi handle Instagram pribadi anggota (boleh `"@username"` maupun `"username"`); website otomatis menampilkannya sebagai tombol tautan menuju profil Instagram tanpa dobel `@`.

```ts
import type { TeamDivision, TeamMember } from "@/types/content";

export const teamDivisions: readonly TeamDivision[] = [
  "BPH",
  "PDD",
  "Logistik",
  "Humas",
] as const;

export const teamMembers: TeamMember[] = [
  {
    id: "m-01",
    name: "Nama Lengkap Ketua",
    role: "Ketua",
    division: "BPH",
    studyProgram: "Nama Program Studi",
    photoUrl: "/images/team/ketua.jpeg",
    instagramHandle: "@username_ketua",
  },
  {
    id: "m-02",
    name: "Nama Lengkap Anggota PDD",
    role: "Anggota Divisi PDD",
    division: "PDD",
    studyProgram: "Nama Program Studi",
    photoUrl: "",
    instagramHandle: "username_pdd",
  },
];
```

---

### 5. `data/proker.ts` — Program Kerja & Halaman Detail `/proker/[slug]`
- Daftar filter kategori disimpan di `prokerCategories` (`"Utama"`, `"Pendukung"`, `"Sosial"`, `"Keagamaan"`), dan status di `prokerStatuses` (`"Perencanaan"`, `"Berjalan"`, `"Selesai"`).
- Unggah foto sampul ke **`public/images/proker/`** (boleh `coverUrl: ""` jika foto belum tersedia).
- **Cara kerja halaman `/proker/[slug]`**: setiap item yang kalian tambahkan ke `prokerItems` otomatis memiliki tombol **Lihat Detail** di kartu beranda **dan** halaman detail mandiri di alamat `/proker/<slug>`. Contoh: `slug: "gotong-royong-meunasah"` akan otomatis dapat dibuka di `/proker/gotong-royong-meunasah`.
- Field tambahan opsional khusus halaman detail: `objectives` (daftar tujuan), `outcomes` (daftar hasil/dampak), dan `galleryUrls` (daftar path foto dokumentasi tambahan di `public/images/proker/`).

```ts
import type { ProkerCategory, ProkerItem, ProkerStatus } from "@/types/content";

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

export const prokerItems: ProkerItem[] = [
  {
    slug: "gotong-royong-meunasah",
    title: "Gotong Royong Kebersihan Meunasah",
    category: "Sosial",
    status: "Perencanaan",
    date: "Januari 2027",
    location: "Meunasah Desa Krueng Beukah",
    summary:
      "Kegiatan kerja bakti bersama warga membersihkan area ibadah dan lingkungan sekitar.",
    coverUrl: "",
    objectives: [
      "Menjaga kebersihan dan kenyamanan area ibadah desa.",
    ],
    outcomes: [],
    galleryUrls: [],
  },
];
```

---

### 6. `data/documents.ts` — Arsip Dokumen Publik
- Daftar filter kategori disimpan di `documentCategories` (`"Proposal"`, `"Buku Saku"`, `"Rilis Pers"`, `"Laporan"`, `"Lainnya"`).
- Pilihan `fileFormat`: `"PDF"` | `"DOCX"` | `"XLSX"` | `"PPTX"` | `"Lainnya"`.
- Tersedia dua cara menambahkan dokumen:
  - **Cara A (Google Drive — disarankan untuk file > 10 MB):** unggah ke Google Drive → klik **Bagikan** → set Akses Umum **"Siapa saja yang memiliki link" (Pelihat)** → salin link ke kolom `url`.
  - **Cara B (File lokal < 10 MB):** unggah ke `public/docs/`, lalu isi `url: "/docs/nama-file.pdf"`.

```ts
import type { DocumentCategory, PublicDocument } from "@/types/content";

export const documentCategories: readonly DocumentCategory[] = [
  "Proposal",
  "Buku Saku",
  "Rilis Pers",
  "Laporan",
  "Lainnya",
] as const;

export const publicDocuments: PublicDocument[] = [
  {
    id: "doc-01",
    title: "Proposal Kegiatan KKM 2027",
    category: "Proposal",
    description:
      "Rancangan program kerja utama dan pendukung selama masa pengabdian.",
    url: "https://drive.google.com/file/d/ID_FILE_DRIVE/view",
    updatedAt: "2027-01-10",
    fileFormat: "PDF",
  },
  {
    id: "doc-02",
    title: "Rilis Pers Pembukaan KKM",
    category: "Rilis Pers",
    description:
      "Siaran pers resmi kegiatan pelepasan dan penerimaan mahasiswa di desa.",
    url: "/docs/rilis-pers-pembukaan.pdf",
    updatedAt: "2027-01-12",
    fileFormat: "PDF",
  },
];
```

---

## Checklist Cepat Sebelum Klik "Commit changes"

- [ ] Nama file di `public/` sudah huruf kecil semua, tanpa spasi, dan tanpa simbol aneh.
- [ ] Path yang ditulis di `data/` selalu diawali garis miring `/images/...` atau `/docs/...` (bukan `public/images/...`).
- [ ] Tidak ada koma `,` atau tanda kutip `" "` yang tidak sengaja terhapus di antara dua item.
- [ ] Nilai `division`, `category`, `status`, `type`, `accent`, dan `fileFormat` ditulis persis sesuai daftar pilihan.
- [ ] Untuk link Google Drive, akses sudah dibuka menjadi **"Siapa saja yang memiliki link"**.
- [ ] Setiap item baru memiliki `id` (atau `slug` pada `proker.ts`) yang unik dan huruf kecil.
- [ ] Jangan menghapus export `teamDivisions`, `prokerCategories`, `prokerStatuses`, atau `documentCategories`.

---

## Solusi Jika Terjadi Masalah (Troubleshooting)

| Masalah yang Terjadi | Penyebab Paling Umum | Cara Mengatasi |
| :--- | :--- | :--- |
| **Gambar muncul kotak *blueprint*** | Path masih kosong (`""`) atau salah ketik nama file/ekstensi (mis. `.jpg` vs `.JPG`). | Cek nama file asli di folder `public/` lalu samakan huruf besar-kecilnya di `data/`. |
| **Sudah klik Commit, tapi web belum berubah** | Vercel masih proses build atau cache browser lama. | Tunggu 2–3 menit lalu *hard refresh* (`Ctrl + Shift + R` / mode Incognito). |
| **Link Google Drive meminta izin akses** | Pengaturan berbagi Drive masih *Dibatasi*. | Buka Drive → **Bagikan** → ubah ke **Siapa saja yang memiliki link** → **Pelihat**. |
| **Halaman `/proker/...` menampilkan 404** | `slug` belum disimpan di `data/proker.ts` atau berbeda huruf besar-kecil. | Cocokkan `slug` pada `data/proker.ts` (gunakan huruf kecil dan `-`). |
| **Tanda silang merah (❌) di riwayat Commit GitHub** | Ada tanda kutip, koma, atau kurung yang terhapus saat mengedit `data/*.ts`. | Website live tetap aman (memakai versi sebelumnya). Cek log commit atau koordinasikan ke Koordinator Teknis. |

---

*Butuh bantuan mengunggah atau menemukan error saat mengedit? Catat nama file yang terakhir diubah, ambil tangkapan layar, lalu koordinasikan ke Koordinator Teknis kelompok sebelum mengubah banyak file sekaligus.*
