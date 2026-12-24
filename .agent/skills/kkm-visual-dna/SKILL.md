---
name: kkm-visual-dna
description: Maintain the exact visual identity of KKM Desa Krueng Beukah 2027 (@kkm_kruengbeukah27) — Emerald Blueprint Grid, die-cut lime sticker typography, scrapbook paper notes, and crisp editorial collage styling. Apply whenever building or styling UI components.
---

# KKM Visual DNA Design Skill

## Token Warna Resmi
- Latar utama grid: `#0B3B32` (`.bg-blueprint-grid`)
- Latar gelap kontras: `#081C18` (`bg-emerald-dark`)
- Aksen gradasi hero: `#132A3A` (`slate-navy`)
- Aksen primer / CTA / judul: `#8CE03B` (`lime-accent`)
- Aksen sekunder / DPL / obor: `#F59E0B` (`amber-flame`)
- Permukaan kartu kertas: `#F8FAFC` (`paper-surface`) dengan teks `#081C18` atau `#0B3B32`

## Tipografi
- Judul besar / Display: `font-display` (`Anton`, wajib `weight: "400"`, `uppercase`). Gunakan `.sticker-text` secara selektif untuk judul section/hero, bukan paragraf panjang.
- Teks isi & UI: `font-sans` (`Plus Jakarta Sans`).
- Aksen catatan tangan / label kecil: `font-note` (`Caveat`).

## Elemen Ciri Khas
- Latar grid memakai CSS `linear-gradient` murni (< 1 KB), bukan gambar PNG berulang.
- Kartu catatan desa/dokumen/form menggunakan `.sticker-card` (border putih solid + hard shadow) agar serasa tempelan stiker/kolase majalah.
- Aksen bintang asterisk 8-sudut dibuat sebagai komponen SVG ringan (`AsteriskIcon`), animasi hanya memakai properti GPU (`transform`, `opacity`).

## Pantangan Desain
- JANGAN memakai palet ungu/biru SaaS standar, glassmorphism berlebihan yang menurunkan keterbacaan, atau gradien neon pelangi.
- JANGAN menempatkan teks abu-abu tipis di atas `#0B3B32`; pastikan rasio kontras teks mudah dibaca.
- JANGAN membuat animasi berat yang mengganggu performa HP kelas menengah.