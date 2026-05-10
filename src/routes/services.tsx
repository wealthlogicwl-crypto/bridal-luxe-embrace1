import { createFileRoute, Link } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { MobileCta, FloatingWhatsapp } from "@/components/site/MobileCta";
import { useReveal } from "@/hooks/use-reveal";
import { Clock, IndianRupee, ArrowRight } from "lucide-react";
import hero from "@/assets/hero-bride.jpg";
import south from "@/assets/bride-south.jpg";
import reception from "@/assets/bride-reception.jpg";
import haldi from "@/assets/bride-haldi.jpg";
import products from "@/assets/products.jpg";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Bridal Makeup Services in Mumbai · Nikksmakeupartist" },
      { name: "description", content: "Explore HD bridal, airbrush bridal, South Indian bridal, reception, haldi, mehendi and destination wedding makeup packages by Nikks in Mumbai." },
      { property: "og:title", content: "Luxury Bridal Makeup Services · Nikksmakeupartist" },
      { property: "og:description", content: "Premium bridal makeup, hairstyling and saree draping for every wedding event." },
    ],
  }),
  component: ServicesPage,
});

const services = [
  { title: "HD Bridal Makeup", desc: "Camera-ready, long-lasting HD makeup with luxury imported products.", price: "35,000", duration: "3 hrs", img: hero, tag: "Signature" },
  { title: "Airbrush Bridal Makeup", desc: "Featherlight, second-skin finish for an ethereal bridal glow.", price: "45,000", duration: "3.5 hrs", img: reception, tag: "Couture" },
  { title: "South Indian Bridal", desc: "Traditional artistry, gold-toned eyes and timeless temple beauty.", price: "32,000", duration: "3 hrs", img: south, tag: "Traditional" },
  { title: "Reception Makeup", desc: "Glamorous, smoky & glossy reception looks with editorial finish.", price: "22,000", duration: "2 hrs", img: reception, tag: "Editorial" },
  { title: "Engagement Makeup", desc: "Soft, romantic glam — the moment that begins it all.", price: "18,000", duration: "2 hrs", img: haldi, tag: "Romantic" },
  { title: "Haldi Makeup", desc: "Sun-kissed, dewy & joyful looks for the haldi celebration.", price: "12,000", duration: "1.5 hrs", img: haldi, tag: "Soft Glam" },
  { title: "Mehendi Makeup", desc: "Fresh, festive looks designed to last through the music & dance.", price: "12,000", duration: "1.5 hrs", img: south, tag: "Festive" },
  { title: "Cocktail & Party Glam", desc: "Statement eyes and bold, modern finishes for evening soirées.", price: "15,000", duration: "1.5 hrs", img: reception, tag: "Glam" },
  { title: "Fashion & Editorial", desc: "Concept-led artistry for shoots, campaigns and lookbooks.", price: "On request", duration: "Per brief", img: products, tag: "Editorial" },
  { title: "Hairstyling", desc: "Bridal updos, soft waves and traditional hair design.", price: "8,000", duration: "1 hr", img: south, tag: "Hair" },
  { title: "Saree Draping", desc: "Couture saree drapes — Bengali, Maharashtrian, Lehenga & more.", price: "5,000", duration: "45 min", img: south, tag: "Drape" },
  { title: "Destination Wedding", desc: "Multi-event bespoke packages anywhere in India & abroad.", price: "On request", duration: "Full event", img: hero, tag: "Bespoke" },
];

function ServicesPage() {
  useReveal();
  return (
    <div className="min-h-screen bg-onyx text-foreground">
      <Navbar />
      <main>
        <section className="pt-36 pb-12 md:pt-44 md:pb-16">
          <div className="container-luxe text-center">
            <p className="text-xs tracking-[0.35em] uppercase text-rosegold">Services</p>
            <h1 className="mt-4 font-serif text-5xl md:text-7xl leading-[1.05]">
              The luxury bridal <span className="italic gradient-text">menu.</span>
            </h1>
            <p className="mt-5 max-w-xl mx-auto text-foreground/70">
              Premium beauty experiences for every event of your wedding journey — and beyond.
            </p>
          </div>
        </section>

        <section className="pb-24">
          <div className="container-luxe grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <article
                key={s.title}
                className="reveal group overflow-hidden rounded-3xl bg-card border border-border hover-lift flex flex-col"
                style={{ transitionDelay: `${i * 40}ms` }}
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img src={s.img} alt={s.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1.4s] group-hover:scale-110" />
                  <div className="absolute top-3 left-3 text-[10px] tracking-[0.25em] uppercase glass px-3 py-1 rounded-full">{s.tag}</div>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="font-serif text-2xl">{s.title}</h3>
                  <p className="mt-2 text-sm text-foreground/70 leading-relaxed">{s.desc}</p>
                  <div className="mt-5 flex items-center justify-between text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1"><IndianRupee size={12} className="text-rosegold" /> From <span className="text-rosegold ml-1">{s.price}</span></span>
                    <span className="inline-flex items-center gap-1"><Clock size={12} className="text-rosegold" /> {s.duration}</span>
                  </div>
                  <Link to="/contact" className="mt-5 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full gradient-rosegold text-onyx font-medium text-sm">
                    Enquire <ArrowRight size={14} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
      <Footer />
      <MobileCta />
      <FloatingWhatsapp />
    </div>
  );
}
