import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { AspirationForm } from "@/components/sections/AspirationForm";
import { DocumentArchive } from "@/components/sections/DocumentArchive";
import { HeroCollage } from "@/components/sections/HeroCollage";
import { InstagramCuratedGrid } from "@/components/sections/InstagramCuratedGrid";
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
        <InstagramCuratedGrid />
        <DocumentArchive />
        <AspirationForm />
      </main>

      <Footer />
    </div>
  );
}
