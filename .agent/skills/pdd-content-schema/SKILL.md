---
name: pdd-content-schema
description: Keep all editable website content separated inside typed data/*.ts files so non-technical PDD team members can update the site via GitHub Web, and enforce graceful <AssetSlot/> empty-states for missing images or empty arrays. Apply whenever creating sections, data files, or image slots.
---

# PDD Content Schema & Empty-State Skill

## Aturan Data & Pemisahan
1. **Nol Hardcode di JSX**: Nama anggota, jabatan, judul proker, caption IG, tautan PDF, dan path gambar tidak boleh ditulis langsung di komponen React. Semuanya wajib diimpor dari `data/*.ts`.
2. **Wajib Bertipe Ketat**: Setiap file di `data/` wajib menggunakan interface dari `types/content.ts`.
3. **Ramah Editor GitHub Web**: Setiap file `data/*.ts` yang kosong (`[]`) wajib menyertakan 1 blok contoh terkomentar yang jelas (format tanggal, nama file huruf kecil tanpa spasi, contoh path `/images/...`).
4. **Dilarang Data Fiktif**: Jangan pernah mengisi gambar dummy dari Unsplash/Picsum atau nama anggota karangan. Biarkan `""` untuk aset dan `[]` untuk daftar yang belum diserahkan tim.

## Standar Empty-State
- Semua gambar wajib dirender melalui `<AssetSlot src={...} alt={...} label={...} />`.
- Saat `src` kosong (`""`), `<AssetSlot/>` otomatis menampilkan kotak blueprint bertema emerald-lime dengan label slot yang jelas (tanpa ikon *broken image*).
- Saat array data kosong (`[]`), tampilkan UI empty-state yang rapi (untuk `InstagramCuratedGrid`: tampilkan 9 slot blueprint 3×3; untuk `TeamGrid`/`ProkerBoard`/`DocumentArchive`: tampilkan kartu informasi yang menyebutkan nama file `data/*.ts` yang perlu diisi nanti).
- Pertahankan tampilan tetap simetris dan pantas dipresentasikan baik saat kosong maupun setelah terisi penuh.