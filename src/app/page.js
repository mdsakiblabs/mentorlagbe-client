import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/layout/Hero";
import PlatformHighlights from "@/components/layout/PlatformHighlights";
import HowItWorks from "@/components/layout/HowItWorks";
import FeaturedTuitions from "@/components/layout/FeaturedTuitions";
import FinalCTA from "@/components/layout/FinalCTA";
import Footer from "@/components/layout/Footer";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <PlatformHighlights />
        <FeaturedTuitions />
        <HowItWorks />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
