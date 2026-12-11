import { StadiumExperience } from "@/components/stadium/StadiumExperience";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/hero/HeroSection";
import { MatchSection } from "@/components/matches/MatchSection";
import { FeaturesSection } from "@/components/sections/FeaturesSection";
import { FinalCTA } from "@/components/sections/FinalCTA";

export default function Home() {
  return (
    <>
      <StadiumExperience />
      <Navbar />
      <main className="pointer-events-none relative z-10">
        <HeroSection />
        <MatchSection />
        <FeaturesSection />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
