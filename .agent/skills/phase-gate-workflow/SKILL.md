---
name: phase-gate-workflow
description: Enforce strict step-by-step phased development, minimal file changes, verification builds, and user approval gates on the KKM web project. Always apply when creating, editing, or refactoring code.
---

# Phase-Gate Workflow

## Aturan Eksekusi
1. **Satu Fase Sekali Jalan**: Kerjakan HANYA ruang lingkup fase yang diminta pengguna. Jangan mencicil komponen fase berikutnya.
2. **Audit Sebelum Menulis**: Baca struktur folder dan file terkait terlebih dahulu sebelum membuat atau mengubah file. Hindari duplikasi komponen atau utility yang sudah ada.
3. **Rencana Singkat di Awal**: Sebelum mengedit, tampilkan daftar file yang akan dibuat atau diubah (maksimal 1 baris alasan per file).
4. **Minim Perubahan**: Jangan memformat ulang atau mengubah file di luar ruang lingkup fase aktif kecuali diperlukan untuk kompilasi.
5. **Verifikasi Wajib**: Sebelum menyatakan selesai, jalankan:
   - `npm run lint` (jika tersedia)
   - `npx tsc --noEmit`
   - `npm run build`
   Perbaiki error sampai seluruh pengecekan lulus bersih.
6. **Laporan Akhir & Stop Gate**: Akhiri giliran dengan ringkasan padat (file dibuat/diubah, hasil build, cara mengecek di browser) lalu **berhenti dan minta persetujuan** sebelum melanjutkan fase berikutnya.