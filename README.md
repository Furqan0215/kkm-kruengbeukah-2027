# Portal Web Portofolio — KKM Desa Krueng Beukah 2027

Website portofolio resmi **KKM Desa Krueng Beukah — Universitas Almuslim (Umuslim) Angkatan XXX Tahun 2027** (`@kkm_kruengbeukah27`), Kecamatan Peusangan Selatan, Kabupaten Bireuen, Provinsi Aceh.

Website ini dirancang agar selaras dengan identitas visual Instagram kelompok (*Emerald Blueprint Grid & Editorial Collage*), cepat diakses melalui jaringan seluler, **gratis permanen tanpa biaya server/database**, dan mudah diperbarui oleh tim PDD langsung dari browser GitHub.

---

## Informasi Proyek

| Atribut | Detail |
| :--- | :--- |
| **Program** | KKM Desa Krueng Beukah — Universitas Almuslim (Angkatan XXX, 2027) |
| **Lokasi Pengabdian** | Desa Krueng Beukah, Kec. Peusangan Selatan, Kab. Bireuen, Aceh |
| **DPL** | Chalis As'ari, S.pd.I., M.pd |
| **Instagram Resmi** | [`@kkm_kruengbeukah27`](https://instagram.com/kkm_kruengbeukah27) |
| **Tech Stack** | Next.js (App Router), React, TypeScript, Tailwind CSS, `lucide-react` |
| **Hosting & CI/CD** | Vercel Hobby Plan (Gratis) terhubung ke GitHub |
| **Form Aspirasi** | Web3Forms (tanpa backend/database) |

---

## Panduan Cepat Berdasarkan Peran

- **Tim PDD / Publikasi (Non-Teknis)**: Langsung baca [`CONTRIBUTING_KONTEN.md`](./CONTRIBUTING_KONTEN.md) untuk cara mengunggah foto, dokumen PDF, memperbarui daftar anggota, program kerja, dan kurasi galeri Instagram lewat browser GitHub.
- **Developer / Koordinator Teknis**: Rujuk [`docs/PRD.md`](./docs/PRD.md) dan aturan kerja bertahap di `.agent/skills/` sebelum melakukan perubahan kode atau menambah fitur.

---

## Struktur Direktori Utama

```text
kkm-kruengbeukah-2027/
├── app/                         # Routing, layout global, metadata SEO, globals.css
│   └── proker/[slug]/           # Halaman detail tiap Program Kerja
├── components/
│   ├── layout/                  # Navbar & Footer
│   ├── sections/                # Hero, Profil Desa, Tim, Proker, IG, Arsip, Aspirasi
│   └── ui/                      # Komponen primitif (AssetSlot, AsteriskIcon, StickerBadge)
├── data/                        # [AREA TIM PDD] Konten situs dalam format TypeScript
│   ├── site.ts                  # Identitas resmi, DPL & path aset utama
│   ├── logo-philosophy.ts       # Makna elemen logo KKM
│   ├── team.ts                  # Daftar anggota kelompok per divisi
│   ├── proker.ts                # Daftar program kerja & status pelaksanaan
│   ├── instagram.ts             # Kurasi galeri Instagram grid 3×3
│   └── documents.ts             # Arsip dokumen publik (PDF lokal / Google Drive)
├── public/                      # [AREA TIM PDD] File gambar & PDF statis
│   ├── images/
│   │   ├── brand/               # Logo KKM, latar perbukitan, peta desa
│   │   ├── team/                # Foto DPL & anggota kelompok (rasio 1:1)
│   │   ├── proker/              # Dokumentasi sampul program kerja
│   │   └── ig/                  # 6–9 gambar kurasi feed Instagram (rasio 4:5)
│   └── docs/                    # File PDF publik lokal (opsional)
├── types/
│   └── content.ts               # Kontrak tipe data TypeScript
├── docs/
│   └── PRD.md                   # Product Requirements Document & roadmap fase
├── .agent/skills/               # Aturan kerja & design guard untuk Antigravity
├── .env.local.example           # Template variabel lingkungan
└── CONTRIBUTING_KONTEN.md       # SOP pembaruan konten untuk tim PDD
```

---

## Menjalankan Proyek secara Lokal (Developer)

### Prasyarat
- **Node.js** versi LTS terbaru (disarankan v20 atau lebih baru)
- **Git**

### Langkah Instalasi

```bash
# 1. Clone repositori
git clone [https://github.com/](https://github.com/)<USERNAME_ATAU_ORG>/kkm-kruengbeukah-2027.git
cd kkm-kruengbeukah-2027

# 2. Pasang dependensi
npm install

# 3. Salin file environment (opsional saat pengembangan awal)
cp .env.local.example .env.local

# 4. Jalankan server lokal
npm run dev
```

Buka `http://localhost:3000` di browser untuk melihat tampilan website.

### Pengecekan Sebelum Push / Merge

```bash
npm run lint
npx tsc --noEmit
npm run build
```

---

## Konfigurasi Variabel Lingkungan

Lihat `.env.local.example`:

| Variabel | Wajib? | Keterangan |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_WEB3FORMS_KEY` | Opsional (aktif saat form siap dipakai) | Access Key gratis dari [web3forms.com](https://web3forms.com) menggunakan email resmi kelompok agar pesan dari **Buku Tamu & Aspirasi** masuk ke kotak masuk email tim. Jika kosong, website tetap berjalan normal dan form otomatis menampilkan mode pratinjau aman. |

---

## Deployment Gratis ke Vercel

1. Masuk ke [vercel.com](https://vercel.com) menggunakan akun GitHub pengelola repositori.
2. Klik **Add New → Project**, lalu pilih repositori `kkm-kruengbeukah-2027`.
3. Biarkan pengaturan build default Next.js, lalu klik **Deploy**.
4. *(Opsional saat email kelompok siap)* Masuk ke **Project Settings → Environment Variables**, tambahkan `NEXT_PUBLIC_WEB3FORMS_KEY`, lalu klik **Redeploy**.
5. Setiap ada perubahan baru yang masuk (*push/commit*) ke branch utama (`main`), Vercel otomatis membangun ulang dan memperbarui website dalam ±1–3 menit.

---

## Prinsip Pemeliharaan & Batasan Arsitektur

- **Tanpa Database & Tanpa CMS Eksternal**: Seluruh konten dikelola melalui file `data/*.ts` agar website tetap dapat diakses sebagai arsip digital angkatan setelah masa KKN selesai tanpa biaya langganan.
- **Smart Empty-State**: Selama file gambar belum diunggah (`""`) atau array data masih kosong (`[]`), komponen `<AssetSlot />` dan tiap section otomatis menampilkan slot *blueprint* yang rapi tanpa ikon gambar rusak (*broken image*).
- **Kurasi Manual Instagram**: Galeri 3×3 menggunakan data lokal di `data/instagram.ts` agar bebas dari kendala token Meta Graph API kedaluwarsa dan komposisi *puzzle feed* tetap presisi.

---

## Lisensi & Atribusi

Dikelola oleh **Tim KKM Desa Krueng Beukah — Universitas Almuslim Angkatan XXX (2027)** untuk keperluan publikasi, dokumentasi, dan pelaporan pengabdian masyarakat.