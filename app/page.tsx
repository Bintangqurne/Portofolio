import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import IntroSection from "./components/IntroSection";
import AboutMeSection from "./components/AboutMeSection";
import ImageGallerySection from "./components/ImageGallerySection";
import PinnedBase from "./components/PinnedBase";
import TechStackSection from "./components/TechStackSection";
import ExperienceSection from "./components/ExperienceSection";
import MusicPlayer from "./components/MusicPlayer";
import FooterSection from "./components/FooterSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d0d0d] text-white flex flex-col font-figtree selection:bg-white selection:text-black">
      <Navbar />
      <HeroSection />
      <IntroSection />
      <ImageGallerySection />
      {/* Card-stacking: TechStack (sticky base) → Experience slides up over it → Footer slides over Experience */}
      <div className="relative">
        {/* Slot 1: TechStack — sticky, stays pinned while Experience scrolls over */}
        <PinnedBase>
          <TechStackSection />
        </PinnedBase>
        {/* Slot 2: Experience — relative, natural scroll slides it up over TechStack */}
        <div className="relative z-20">
          <ExperienceSection />
        </div>
      </div>
      <MusicPlayer />
      <AboutMeSection />
      <FooterSection />
    </main>
  );
}
