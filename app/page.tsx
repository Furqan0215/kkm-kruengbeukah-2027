import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { AspirationForm } from "@/components/sections/AspirationForm";
import { DocumentArchive } from "@/components/sections/DocumentArchive";
import { HeroCollage } from "@/components/sections/HeroCollage";
import { InstagramCuratedGrid } from "@/components/sections/InstagramCuratedGrid";
import { KkmStatusStrip } from "@/components/sections/KkmStatusStrip";
import { ProkerBoard } from "@/components/sections/ProkerBoard";
import { TeamGrid } from "@/components/sections/TeamGrid";
import { VillageProfile } from "@/components/sections/VillageProfile";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { publicDocuments } from "@/data/documents";
import { prokerItems } from "@/data/proker";
import { siteConfig } from "@/data/site";
import { teamMembers } from "@/data/team";

export default function HomePage() {
  const uniqueDivisions = new Set(teamMembers.map((member) => member.division));

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip">
      <Navbar />

      <main id="konten-utama" className="flex-1">
        <HeroCollage />
        <KkmStatusStrip
          schedule={siteConfig.schedule}
          cohort={siteConfig.cohort}
          stats={{
            teamCount: teamMembers.length,
            divisionCount: uniqueDivisions.size,
            prokerCount: prokerItems.length,
            documentCount: publicDocuments.length,
          }}
        />
        <ScrollReveal>
          <VillageProfile />
        </ScrollReveal>
        <ScrollReveal>
          <TeamGrid />
        </ScrollReveal>
        <ScrollReveal>
          <ProkerBoard />
        </ScrollReveal>
        <ScrollReveal>
          <InstagramCuratedGrid />
        </ScrollReveal>
        <ScrollReveal>
          <DocumentArchive />
        </ScrollReveal>
        <ScrollReveal>
          <AspirationForm />
        </ScrollReveal>
      </main>

      <Footer />
    </div>
  );
}
