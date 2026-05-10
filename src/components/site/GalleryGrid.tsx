import { useReveal } from "@/hooks/use-reveal";
import hero from "@/assets/hero-bride.jpg";
import south from "@/assets/bride-south.jpg";
import reception from "@/assets/bride-reception.jpg";
import haldi from "@/assets/bride-haldi.jpg";
import studio from "@/assets/studio.jpg";
import products from "@/assets/products.jpg";

const items = [
  { src: hero, label: "Royal Red", span: "row-span-2" },
  { src: south, label: "South Indian Bride" },
  { src: reception, label: "Reception Glam" },
  { src: haldi, label: "Haldi Glow" },
  { src: studio, label: "The Studio", span: "col-span-2" },
  { src: products, label: "Luxury Kit" },
];

export function GalleryGrid() {
  useReveal();
  return (
    <section id="gallery" className="bg-onyx">
      <div className="container-luxe py-20 md:py-28">
        <div className="reveal text-center max-w-2xl mx-auto">
          <p className="text-xs tracking-[0.35em] uppercase text-rosegold">Gallery</p>
          <h2 className="mt-3 font-serif text-4xl md:text-5xl">
            A portfolio of <span className="italic gradient-text">unforgettable</span> brides.
          </h2>
          <p className="mt-4 text-foreground/70">
            Cinematic moments from real weddings, editorial shoots and academy transformations.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-2 md:grid-cols-4 auto-rows-[180px] md:auto-rows-[220px] gap-3 md:gap-4">
          {items.map((it, i) => (
            <figure
              key={i}
              className={`reveal relative overflow-hidden rounded-2xl group ${it.span ?? ""}`}
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <img
                src={it.src}
                alt={it.label}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-[1.4s] group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-onyx/80 via-transparent to-transparent opacity-80" />
              <figcaption className="absolute bottom-3 left-3 right-3 text-xs tracking-[0.2em] uppercase text-ivory/90">
                {it.label}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
