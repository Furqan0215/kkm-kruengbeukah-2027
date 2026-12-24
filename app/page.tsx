import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { HeroCollage } from "@/components/sections/HeroCollage";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col overflow-x-clip">
      <Navbar />

      <main id="konten-utama" className="flex-1">
        <HeroCollage />

        {/* Penanda posisi section Fase 3: #profil (VillageProfile), #tim (TeamGrid), #proker (ProkerBoard) */}
        {/* Penanda posisi section Fase 4: #galeri (InstagramCuratedGrid), #dokumen (DocumentArchive), #aspirasi (AspirationForm) */}
      </main>

      <Footer />
    </div>
  );
}
