import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { VisionMission } from "@/components/sections/VisionMission";
import { AnnouncementsTicker } from "@/components/sections/AnnouncementsTicker";
import { StatsSection } from "@/components/sections/StatsSection";
import { FeaturedAdverts } from "@/components/sections/FeaturedAdverts";
import { CtaStrip } from "@/components/sections/CtaStrip";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <AnnouncementsTicker />
        <VisionMission />
        <StatsSection />
        <FeaturedAdverts />
        <CtaStrip />
      </main>
      <Footer />
    </>
  );
}
