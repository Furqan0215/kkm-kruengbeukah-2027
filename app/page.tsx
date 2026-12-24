import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { HeroCollage } from "@/components/sections/HeroCollage";
import { ProkerBoard } from "@/components/sections/ProkerBoard";
import { TeamGrid } from "@/components/sections/TeamGrid";
import { VillageProfile } from "@/components/sections/VillageProfile";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col overflow-x-clip">
      <Navbar />

      <main id="konten-utama" className="flex-1">
        <HeroCollage />
        <VillageProfile />
        <TeamGrid />
        <ProkerBoard />

        {/* Penanda posisi section Fase 4: #galeri (InstagramCuratedGrid), #dokumen (DocumentArchive), #aspirasi (AspirationForm) */}
      </main>

      <Footer />
    </div>
  );
}
