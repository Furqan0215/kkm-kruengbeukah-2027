# Panduan Pembaruan Konten Website (SOP Tim PDD)

Halo Tim PDD! 👋  
Kalian **tidak perlu menginstal aplikasi coding** (seperti VS Code atau Node.js) untuk mengisi foto, dokumen, daftar anggota, program kerja, maupun galeri Instagram di website **KKM Desa Krueng Beukah 2027**. Semuanya cukup dilakukan **langsung lewat browser HP atau laptop di GitHub**.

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

Sebelum mengunggah foto, sebaiknya kompres dulu (misalnya lewat [squoosh.app](https://squoosh.app) atau kompresor gambar online) supaya website tetap cepat dibuka warga di jaringan seluler desa.

| Jenis Aset | Lokasi Folder Upload | Rasio Ideal | Ukuran Disarankan | Format |
| :--- | :--- | :--- | :--- | :--- |
| **Logo KKM** | `public/images/brand/` | Bebas / 1:1 (latar transparan) | < 300 KB | `.png` / `.webp` |
| **Latar Hero (Perbukitan)** | `public/images/brand/` | Lanskap `16:9` (lebar ≥ 1280px) | < 400 KB | `.jpg` / `.webp` |
| **Peta Wilayah Desa** | `public/images/brand/` | Kotak `1:1` atau `4:3` | < 400 KB | `.png` / `.webp` |
| **Foto DPL & Anggota** | `public/images/team/` | Kotak **`1:1`** (wajah di tengah) | < 250 KB | `.jpg` / `.webp` |
| **Sampul Program Kerja** | `public/images/proker/` | Lanskap **`16:9`** atau `4:3` | < 350 KB | `.jpg` / `.webp` |
| **Feed Instagram (Grid 3×3)** | `public/images/ig/` | Potret **`4:5`** (1080×1350px) | < 350 KB | `.jpg` / `.webp` |
| **Dokumen Publik** | `public/docs/` *(atau Google Drive)* | — | < 10 MB *(jika lokal)* | `.pdf` |

> **Tips PDF:** Jika ukuran file PDF lebih dari 10 MB (misalnya buku saku bergambar resolusi tinggi atau laporan akhir tebal), lebih baik unggah ke **Google Drive kelompok** lalu masukkan tautan Google Drive-nya ke `data/documents.ts`.

---

## Alur Kerja Utama (Cukup 3 Langkah)

### Langkah 1 — Unggah File Foto atau PDF ke GitHub
1. Buka repositori `kkm-kruengbeukah-2027` di browser dan login ke akun GitHub yang sudah diundang sebagai kolaborator.
2. Klik folder tujuan di dalam `public/` (contoh: `public` → `images` → `ig`).
3. Di pojok kanan atas daftar file, klik **Add file** → **Upload files**.
4. Tarik/pilih file yang sudah diberi nama rapi (huruf kecil, tanpa spasi).
5. Gulir ke bawah, isi kolom pesan singkat (contoh: `Upload foto post IG 01 sampai 03`).
6. Pastikan opsi **Commit directly to the `main` branch** terpilih, lalu klik tombol hijau **Commit changes**.

### Langkah 2 — Perbarui Daftar Teks di Folder `data/`
1. Kembali ke halaman utama repositori, lalu buka folder **`data/`**.
2. Klik file yang ingin diubah (misalnya `instagram.ts`).
3. Klik ikon **pensil** (*Edit this file*) di sisi kanan atas isi file.
4. Tambah atau ubah data sesuai panduan masing-masing file di bawah ini.
5. Klik tombol hijau **Commit changes...** → tulis pesan singkat (contoh: `Tambah 3 postingan IG awal`) → klik **Commit changes**.

### Langkah 3 — Tunggu Pembaruan Otomatis (1–3 Menit)
Setelah **Commit changes**, tidak perlu melakukan apa pun lagi. Vercel akan otomatis memperbarui website live dalam waktu sekitar **1–3 menit**. Buka alamat website lalu *refresh* (atau *hard refresh* `Ctrl + Shift + R` di laptop) untuk melihat hasilnya.

---

## Panduan Mengisi Setiap File di Folder `data/`

### 1. `data/site.ts` — Logo, Background Hero, Peta Desa & Foto DPL
Unggah aset terlebih dahulu ke `public/images/brand/` (dan foto DPL ke `public/images/team/`), lalu isi bagian yang bertanda `""`:

```ts
  dpl: {
    name: "Chalis As'ari, S.pd.I., M.pd",
    role: "Dosen Pembimbing Lapangan (DPL)",
    photoUrl: "/images/team/dpl.jpg",
  },
  assets: {
    logoUrl: "/images/brand/logo-kkm.png",
    heroBackgroundUrl: "/images/brand/perbukitan.jpg",
    villageMapUrl: "/images/brand/peta-krueng-beukah.png",
  },
```

> Biarkan `""` (tanda kutip kosong) untuk aset yang belum siap. Website otomatis menampilkan slot *blueprint* yang rapi.

---

### 2. `data/instagram.ts` — Kurasi Galeri Instagram (Grid 3×3)
- Unggah foto ke **`public/images/ig/`** (disarankan rasio `4:5` agar tidak terpotong).
- **Urutan sangat berpengaruh!** Item pertama di daftar akan tampil di **pojok kiri atas**, item ke-2 di tengah atas, item ke-3 di kanan atas, dan seterusnya.
- Usahakan jumlah total postingan selalu kelipatan **3** (3, 6, atau 9 foto) supaya baris grid selalu penuh dan sejajar.
- Pilihan `type` yang boleh dipakai (harus persis):
  - `"image"` (foto tunggal)
  - `"carousel"` (multi-slide — memunculkan ikon tumpukan di pojok foto)
  - `"reel"` (video/reels — memunculkan ikon tombol *play*)
- **Cara ambil `permalink`**: buka unggahan di Instagram → klik ikon titik tiga / *Share* → **Salin tautan** (*Copy link*).

**Contoh isi `data/instagram.ts`:**
```ts
import type { IgPostItem } from "@/types/content";

export const curatedIgPosts: IgPostItem[] = [
  {
    id: "ig-01",
    title: "Filosofi Logo KKM",
    caption: "Makna di balik identitas visual KKM Desa Krueng Beukah 2027.",
    imageUrl: "/images/ig/post-01.jpg",
    permalink: "[https://instagram.com/p/KODE_POST_01](https://instagram.com/p/KODE_POST_01)",
    type: "carousel",
    date: "2027-01-05",
  },
  {
    id: "ig-02",
    title: "Rilis Logo Resmi",
    caption: "Memperkenalkan logo resmi KKM Desa Krueng Beukah Umuslim Angkatan XXX.",
    imageUrl: "/images/ig/post-02.jpg",
    permalink: "[https://instagram.com/p/KODE_POST_02](https://instagram.com/p/KODE_POST_02)",
    type: "image",
    date: "2027-01-05",
  },
];
```

---

### 3. `data/team.ts` — Daftar Anggota Kelompok
- Unggah foto ke **`public/images/team/`** (jika foto seorang anggota belum ada, isi `photoUrl: ""`).
- Pastikan `id` berbeda untuk setiap anggota (`"m-01"`, `"m-02"`, `"m-03"`, dst.).
- Pilihan `division` yang boleh dipakai (**harus persis sama**, supaya filter tombol divisi berfungsi):
  - `"BPH"`
  - `"Acara"`
  - `"Humas & PDD"`
  - `"Perlengkapan"`
  - `"Konsumsi"`

**Contoh isi `data/team.ts`:**
```ts
import type { TeamMember } from "@/types/content";

export const teamMembers: TeamMember[] = [
  {
    id: "m-01",
    name: "Nama Lengkap Ketua",
    role: "Ketua Kelompok",
    division: "BPH",
    studyProgram: "Nama Program Studi",
    photoUrl: "/images/team/ketua.jpg",
  },
  {
    id: "m-02",
    name: "Nama Lengkap Anggota PDD",
    role: "Koordinator Humas & PDD",
    division: "Humas & PDD",
    studyProgram: "Nama Program Studi",
    photoUrl: "", // Boleh dikosongkan dulu jika foto belum siap
  },
];
```

---

### 4. `data/proker.ts` — Program Kerja & Logbook
- Unggah foto sampul ke **`public/images/proker/`** (boleh `coverUrl: ""` jika kegiatan belum berjalan).
- `slug`: nama pendek URL tanpa spasi & huruf kecil semua (contoh: `"mengajar-mengaji"` akan otomatis bisa dibuka di `/proker/mengajar-mengaji`).
- Pilihan `category` yang boleh dipakai (harus persis):
  - `"Utama"` | `"Pendukung"` | `"Sosial"` | `"Keagamaan"`
- Pilihan `status` yang boleh dipakai (harus persis):
  - `"Perencanaan"` | `"Berjalan"` | `"Selesai"`

**Contoh isi `data/proker.ts`:**
```ts
import type { ProkerItem } from "@/types/content";

export const prokerItems: ProkerItem[] = [
  {
    slug: "gotong-royong-meunasah",
    title: "Gotong Royong Kebersihan Meunasah",
    category: "Sosial",
    status: "Perencanaan",
    date: "Januari 2027",
    location: "Meunasah Desa Krueng Beukah",
    summary: "Kegiatan kerja bakti bersama warga membersihkan area ibadah dan lingkungan sekitar.",
    coverUrl: "",
  },
];
```

---

### 5. `data/documents.ts` — Arsip Dokumen Publik
Tersedia dua cara menambahkan dokumen:
- **Cara A (Google Drive — disarankan untuk file besar):** unggah PDF ke Google Drive → klik kanan **Bagikan** → ubah Akses Umum menjadi **"Siapa saja yang memiliki link" (Pelihat / Viewer)** → salin link-nya ke kolom `url`.
- **Cara B (File lokal < 10 MB):** unggah ke folder `public/docs/`, lalu isi `url: "/docs/nama-file.pdf"`.
- Pilihan `category` yang boleh dipakai (harus persis):
  - `"Proposal"` | `"Buku Saku"` | `"Rilis Pers"` | `"Laporan"` | `"Lainnya"`

**Contoh isi `data/documents.ts`:**
```ts
import type { PublicDocument } from "@/types/content";

export const publicDocuments: PublicDocument[] = [
  {
    id: "doc-01",
    title: "Proposal Kegiatan KKM 2027",
    category: "Proposal",
    description: "Rancangan program kerja utama dan pendukung selama masa pengabdian.",
    url: "[https://drive.google.com/file/d/ID_FILE_DRIVE/view](https://drive.google.com/file/d/ID_FILE_DRIVE/view)",
    updatedAt: "2027-01-10",
    fileFormat: "PDF",
  },
  {
    id: "doc-02",
    title: "Rilis Pers Pembukaan KKM",
    category: "Rilis Pers",
    description: "Siaran pers resmi kegiatan pelepasan dan penerimaan mahasiswa di desa.",
    url: "/docs/rilis-pers-pembukaan.pdf",
    updatedAt: "2027-01-12",
    fileFormat: "PDF",
  },
];
```

---

### 6. `data/logo-philosophy.ts` — Filosofi Logo
Saat mengedit file ini, cukup ubah teks judul dan deskripsi di dalam tanda kutip `" "` dengan tetap mengikuti struktur yang sudah dibuat Koordinator Teknis/Developer.

---

## Checklist Cepat Sebelum Klik "Commit changes"

- [ ] Nama file di `public/` sudah huruf kecil semua, tanpa spasi, dan tanpa simbol aneh.
- [ ] Path yang ditulis di `data/` selalu diawali garis miring `/images/...` atau `/docs/...` (bukan `public/images/...`).
- [ ] Tidak ada koma `,` atau tanda kutip `" "` yang tidak sengaja terhapus di antara dua item.
- [ ] Nilai `division`, `category`, `status`, dan `type` ditulis persis sesuai daftar pilihan.
- [ ] Untuk link Google Drive, akses sudah dibuka menjadi **"Siapa saja yang memiliki link"**.
- [ ] Setiap item baru di `team.ts`, `instagram.ts`, dan `documents.ts` memiliki `id` yang unik (tidak kembar).

---

## Solusi Jika Terjadi Masalah (Troubleshooting)

| Masalah yang Terjadi | Penyebab Paling Umum | Cara Mengatasi |
| :--- | :--- | :--- |
| **Gambar muncul kotak *blueprint* (tidak tampil)** | Path masih kosong (`""`) atau ada salah ketik nama file / ekstensi (mis. `.jpg` vs `.JPG`). | Cek nama file asli di folder `public/` lalu samakan huruf besar-kecilnya di file `data/`. |
| **Sudah klik Commit, tapi tampilan website belum berubah** | Vercel masih proses build, atau browser menyimpan cache lama. | Tunggu 2–3 menit lalu *refresh* halaman (coba buka lewat mode penyamaran / *Incognito*). |
| **Link dokumen Google Drive meminta izin akses** | Pengaturan berbagi Drive masih *Dibatasi*. | Buka Google Drive → **Bagikan** → ubah ke **Siapa saja yang memiliki link** → **Pelihat**. |
| **Ada tanda silang merah (❌) di samping riwayat Commit GitHub** | Kemungkinan ada tanda kutip, koma, atau kurung yang terhapus saat mengedit file `data/*.ts`. | Website live tetap aman (memakai versi sebelumnya). Klik tab **Commits** → buka commit terakhir yang bermasalah → lihat baris error atau kirim tangkapan layarnya ke Koordinator Teknis/Developer untuk diperbaiki (bisa juga di-*revert* ke versi sebelumnya). |
| **Foto anggota atau IG terlihat terpotong** | Rasio foto tidak sesuai standar (`1:1` untuk tim, `4:5` untuk IG). | Potong (*crop*) ulang foto sesuai rasio sebelum diunggah ulang. |

---

## Glosarium Mini

- **Commit**: Tombol untuk menyimpan perubahan ke riwayat proyek GitHub sekaligus memicu pembaruan otomatis ke website.
- **Path**: Alamat lokasi file di dalam repositori (contoh: `/images/ig/post-01.jpg` berarti file `post-01.jpg` ada di `public/images/ig/`).
- **Slug**: Teks alamat URL pendek untuk halaman detail proker (huruf kecil, dipisah tanda `-`, tanpa spasi).
- **Rasio Aspek**: Perbandingan lebar dan tinggi foto (`1:1` persegi, `4:5` potret seperti feed IG, `16:9` lanskap lebar).

---

*Butuh bantuan mengunggah atau menemukan error saat mengedit? Catat nama file yang terakhir diubah, ambil tangkapan layar, lalu koordinasikan ke Koordinator Teknis kelompok sebelum mencoba mengubah banyak file sekaligus.*
