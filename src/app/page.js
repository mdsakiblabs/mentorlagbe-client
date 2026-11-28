import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/layout/Hero";
import PlatformHighlights from "@/components/layout/PlatformHighlights";
import HowItWorks from "@/components/layout/HowItWorks";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <PlatformHighlights />
        <HowItWorks />
      </main>
    </>
  );
}
