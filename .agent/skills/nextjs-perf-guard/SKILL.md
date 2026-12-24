---
name: nextjs-perf-guard
description: Enforce high performance, low JavaScript bundle size, free-tier Vercel compatibility, and clean Next.js App Router patterns. Apply whenever installing packages, writing React components, configuring Next.js, or integrating forms/assets.
---

# Next.js Performance & Free-Tier Guard

## Arsitektur Komponen
- Default ke **React Server Components**. Tambahkan `"use client"` hanya pada komponen daun yang benar-benar butuh state/event/browser API (filter divisi, modal lightbox, form aspirasi, menu mobile).
- Kirim data dari Server Component (`app/page.tsx`) sebagai props ke Client Component interaktif.

## Gambar, Font & Bundle
- Wajib memakai `next/image` (melalui `<AssetSlot/>`) dengan atribut `sizes` yang akurat dan `priority` khusus gambar LCP di atas fold (`HeroCollage`).
- Wajib memakai `next/font/google` dengan `display: "swap"`.
- Dilarang menambah package npm baru selain `lucide-react` kecuali disetujui eksplisit pengguna (hindari Framer Motion jika animasi CSS/Tailwind sudah memadai).

## Keamanan & Infrastruktur Rp0
- Tidak ada database, tidak ada API route berbayar, tidak ada Meta Graph API token.
- Form aspirasi hanya memakai Web3Forms dengan `NEXT_PUBLIC_WEB3FORMS_KEY`. Jika env variable kosong, form tetap bisa di-render dan menampilkan peringatan halus (bukan crash/unhandled exception).
- Pastikan seluruh link eksternal memakai `target="_blank" rel="noopener noreferrer"`.