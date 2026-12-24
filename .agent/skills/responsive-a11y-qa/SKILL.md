---
name: responsive-a11y-qa
description: Validate mobile-first responsiveness (375px–1440px), WCAG readability, keyboard accessibility, Indonesian copywriting polish, and SEO metadata before completing any UI section or final QA phase.
---

# Responsive, Accessibility, Copy & SEO Skill

## Checklist Responsif & Sentuh
- Uji alur tata letak dari lebar `375px` (HP), `768px` (tablet), hingga `1280px+` (desktop). Pastikan nol *horizontal overflow*.
- Grid Instagram tetap 3 kolom (`grid-cols-3`) di semua ukuran layar agar nuansa *puzzle feed* 3×3 terjaga; sesuaikan hanya `gap` (`gap-2 sm:gap-3.5`).
- Area klik tombol/navigasi mobile minimal nyaman disentuh (`min-h-[44px]` pada tombol utama).

## Aksesibilitas (a11y)
- Semua tombol ikon (hamburger menu, tutup modal) wajib memiliki `aria-label` berbahasa Indonesia.
- Modal/lightbox (`HeroCollage` Filosofi Logo & `InstagramCuratedGrid`) wajib mendukung penutupan lewat tombol `Escape` dan klik backdrop, serta mengunci fokus visual (`focus-visible:ring-2`).
- Sediakan struktur heading berurutan (tepat satu `<h1>` di Hero, `<h2>` per section, `<h3>` untuk kartu).

## Copywriting & SEO
- Gunakan Bahasa Indonesia yang formal-hangat, ringkas, dan mencerminkan semangat pengabdian mahasiswa (hindari lorem ipsum atau istilah Inggris yang tidak perlu).
- Lengkapi `metadata` di `app/layout.tsx` (title, description, OpenGraph basic, `lang="id"`).
- Pastikan ikon/teks penting memiliki kontras tinggi di atas `#0B3B32`, `#081C18`, maupun `#F8FAFC`.