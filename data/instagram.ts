import type { IgPostItem } from "@/types/content";

/**
 * Kurasi manual galeri Instagram @kkm_kruengbeukah27 (grid 3x3 rasio 4:5).
 * Tanpa Meta Graph API / widget pihak ketiga.
 *
 * PANDUAN TIM PDD:
 * - Unggah foto potret rasio 4:5 (1080x1350px) ke `public/images/ig/`.
 * - Urutan item menentukan posisi grid (item ke-1 muncul di kiri atas).
 * - Usahakan jumlah total kelipatan 3 (3, 6, atau 9 postingan) agar baris selalu rapi.
 * - Pilihan `type`: "image" | "carousel" | "reel"
 * - Format `date`: "YYYY-MM-DD" (contoh: "2027-01-05")
 */
export const curatedIgPosts: IgPostItem[] = [
  {
    id: "ig-01",
    title: "Filosofi Logo KKM",
    caption: `[PHILOSOPHY OF OUR LOGO ✨💚]

Hopefully we always stay solid and sincere in serving! 💚

Stay connected with us:
Instagram & TikTok
@kkm_kruengbeukah27
#kruengbekahbrangkat

#universitasalmuslim #logo #kkn #kkmumuslim`,
    imageUrl: "/images/ig/9.jpg",
    permalink: "https://www.instagram.com/p/DhDUjGoEY4H/",
    type: "carousel",
    date: "2026-12-17",
  },
  {
    id: "ig-02",
    title: "Logo Resmi KKM",
    caption: `[THIS IS OUR LOGO ✨💚]

Introducing our new identity!

The flame represents spirit, the book represents knowledge, and the green color represents hope for Krueng Beukah Village. ✨

Stay connected with us:
Instagram & TikTok
@kkm_kruengbeukah27
#kruengbekahbrangkat

#universitasalmuslim #logo #kkn #kkmumuslim`,
    imageUrl: "/images/ig/8.jpg",
    permalink: "https://www.instagram.com/p/DhDUNipRnOm/",
    type: "image",
    date: "2026-12-17",
  },
  {
    id: "ig-03",
    title: "Rilis Logo",
    caption: `[RILIS LOGO ✨💚]

This is our logo 🔥

Simbol semangat, kebersamaan, dan tekad kami untuk mengabdi di Desa Krueng Beukah.

Stay connected with us:
Instagram & TikTok
@kkm_kruengbeukah27
#kruengbekahbrangkat

#universitasalmuslim #logo #kkn #kkmumuslim`,
    imageUrl: "/images/ig/7.jpg",
    permalink: "https://www.instagram.com/p/DhDT8BAR9Sq/",
    type: "image",
    date: "2026-12-17",
  },
  {
    id: "ig-04",
    title: "Rilis Lokasi",
    caption: `[RILIS LOKASI 📍✨]

Desa Krueng Beukah, Kec. Peusangan Selatan, Kab. Bireuen, Provinsi Aceh.

Sebuah langkah baru KKM Krueng Beukah 2027 - Universitas Almuslim Angkatan XXX dimulai di sini. Semoga setiap langkah yang kami jalani diberi kelancaran dan keberkahan. 😊

Stay connected with us:
Instagram & TikTok
@kkm_kruengbeukah27
#kruengbekahbrangkat

#universitasalmuslim #rilislokasi #kkn #kkmumuslim`,
    imageUrl: "/images/ig/6.jpg",
    permalink: "https://www.instagram.com/p/DhCkykgxs6S/",
    type: "image",
    date: "2026-12-17",
  },
  {
    id: "ig-05",
    title: "Mengenal Desa Krueng Beukah",
    caption: `[MENGENAL DESA KRUENG BEUKAH 📍✨]

Sebelum kita melangkah lebih jauh, yuk kenalan dulu sama desa tempat kami akan mengabdi! 💚

Desa Krueng Beukah terletak di Kecamatan Peusangan Selatan, Kabupaten Bireuen, Provinsi Aceh. Desa yang kental dengan nilai kekeluargaan, gotong royong, serta adat istiadat dan budaya Aceh. Masyarakatnya menjunjung tinggi nilai keagamaan dan kebersamaan dalam kehidupan sehari-hari.

Semoga dengan mengenal lebih dekat desa ini, kami bisa lebih memahami, lebih dekat dengan masyarakat, dan bisa menghadirkan program yang benar-benar bermanfaat dan berkelanjutan.

Stay connected with us:
Instagram & TikTok
@kkm_kruengbeukah27
#kruengbekahbrangkat

#universitasalmuslim #rilislokasi #kkn #kkmumuslim`,
    imageUrl: "/images/ig/5.jpg",
    permalink: "https://www.instagram.com/p/DhCkpcDxqF_/",
    type: "image",
    date: "2026-12-17",
  },
  {
    id: "ig-06",
    title: "Peta Desa Krueng Beukah",
    caption: `[PETA DESA KRUENG BEUKAH 🗺️📍]

Ini dia peta wilayah tempat kami akan mengabdi! 💚

Desa Krueng Beukah, Kec. Peusangan Selatan, Kab. Bireuen, Provinsi Aceh. Dikelilingi hamparan hijau, sawah, dan suasana desa yang asri dan menenangkan. ✨

Stay connected with us:
Instagram & TikTok
@kkm_kruengbeukah27
#kruengbekahbrangkat

#universitasalmuslim #rilislokasi #kkn #kkmumuslim`,
    imageUrl: "/images/ig/4.jpg",
    permalink: "https://www.instagram.com/p/DhCkgD9RM3M/",
    type: "image",
    date: "2026-12-17",
  },
  {
    id: "ig-07",
    title: "Coming Soon (3/3)",
    caption: `[COMING SOON 👀]

Akhirnya kita mulai! 🔥

Sebuah langkah baru kita mulai di sini,
KKM Krueng Beukah 2027 - Universitas Almuslim Angkatan XXX ✨

Semoga perjalanan ini menjadi awal yang baik, penuh dengan pengalaman berharga, kebersamaan yang kuat, dan hasil yang bermanfaat. Semoga setiap langkah yang kita jalani diberi kelancaran dan keberkahan. 😊

Stay connected with us:
Instagram & TikTok
@kkm_kruengbeukah27
#kruengbekahbrangkat`,
    imageUrl: "/images/ig/3.jpg",
    permalink: "https://www.instagram.com/p/DhAq3dikWNp/",
    type: "image",
    date: "2026-12-16",
  },
  {
    id: "ig-08",
    title: "Coming Soon (2/3)",
    caption: `[COMING SOON 👀]

Akhirnya kita mulai! 🔥

Sebuah langkah baru kita mulai di sini,
KKM Krueng Beukah 2027 - Universitas Almuslim Angkatan XXX ✨

Semoga perjalanan ini menjadi awal yang baik, penuh dengan pengalaman berharga, kebersamaan yang kuat, dan hasil yang bermanfaat. Semoga setiap langkah yang kita jalani diberi kelancaran dan keberkahan. 😊

Stay connected with us:
Instagram & TikTok
@kkm_kruengbeukah27
#kruengbekahbrangkat`,
    imageUrl: "/images/ig/2.jpg",
    permalink: "https://www.instagram.com/p/DhAqvGjEfLm/",
    type: "carousel",
    date: "2026-12-16",
  },
  {
    id: "ig-09",
    title: "Coming Soon (1/3)",
    caption: `[COMING SOON 👀]

Akhirnya kita mulai! 🔥

Sebuah langkah baru kita mulai di sini,
KKM Krueng Beukah 2027 - Universitas Almuslim Angkatan XXX ✨

Semoga perjalanan ini menjadi awal yang baik, penuh dengan pengalaman berharga, kebersamaan yang kuat, dan hasil yang bermanfaat. Semoga setiap langkah yang kita jalani diberi kelancaran dan keberkahan. 😊

Stay connected with us:
Instagram & TikTok
@kkm_kruengbeukah27
#kruengbekahbrangkat`,
    imageUrl: "/images/ig/1.jpg",
    permalink: "https://www.instagram.com/p/DhAqhahkTt_/",
    type: "image",
    date: "2026-12-16",
  },
];
