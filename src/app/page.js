import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/layout/Hero";
import PlatformHighlights from "@/components/layout/PlatformHighlights";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <PlatformHighlights />
      </main>
    </>
  );
}
