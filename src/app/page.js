import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/layout/Hero";
import PlatformHighlights from "@/components/layout/PlatformHighlights";
import HowItWorks from "@/components/layout/HowItWorks";

import FeaturedTuitions from "@/components/layout/FeaturedTuitions";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <PlatformHighlights />
        <FeaturedTuitions />
        <HowItWorks />
      </main>
    </>
  );
}
