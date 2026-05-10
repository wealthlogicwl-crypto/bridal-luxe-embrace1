import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { MobileCta, FloatingWhatsapp } from "@/components/site/MobileCta";
import { Hero } from "@/components/site/Hero";
import { About } from "@/components/site/About";
import { FounderStory } from "@/components/site/FounderStory";
import { ServicesPreview } from "@/components/site/ServicesPreview";
import { AcademyPreview } from "@/components/site/AcademyPreview";
import { GalleryGrid } from "@/components/site/GalleryGrid";
import { Testimonials } from "@/components/site/Testimonials";
import { CtaBanner } from "@/components/site/CtaBanner";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Nikksmakeupartist · Luxury Bridal Makeup Artist in Mumbai" },
      { name: "description", content: "Mumbai's signature luxury bridal makeup artist. HD, airbrush & destination wedding looks crafted by Nikita and team. Premium academy enrolling now." },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <div className="min-h-screen bg-onyx text-foreground">
      <Navbar />
      <main>
        <Hero />
        <About />
        <FounderStory />
        <ServicesPreview />
        <AcademyPreview />
        <GalleryGrid />
        <Testimonials />
        <CtaBanner />
      </main>
      <Footer />
      <MobileCta />
      <FloatingWhatsapp />
    </div>
  );
}
