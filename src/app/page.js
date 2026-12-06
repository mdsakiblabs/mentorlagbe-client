import Hero from "@/components/layout/Hero";
import PlatformHighlights from "@/components/layout/PlatformHighlights";
import HowItWorks from "@/components/layout/HowItWorks";
import FeaturedTuitions from "@/components/layout/FeaturedTuitions";
import FinalCTA from "@/components/layout/FinalCTA";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <PlatformHighlights />
      <FeaturedTuitions />
      <HowItWorks />
      <FinalCTA />
    </main>
  );
}
