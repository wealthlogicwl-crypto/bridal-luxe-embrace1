import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { useReveal } from "@/hooks/use-reveal";
import south from "@/assets/bride-south.jpg";
import reception from "@/assets/bride-reception.jpg";
import haldi from "@/assets/bride-haldi.jpg";
import hero from "@/assets/hero-bride.jpg";

const services = [
  { title: "HD Bridal Makeup", price: "₹35,000", duration: "3 hrs", img: hero, tag: "Signature" },
  { title: "Airbrush Bridal", price: "₹45,000", duration: "3.5 hrs", img: reception, tag: "Couture" },
  { title: "South Indian Bridal", price: "₹32,000", duration: "3 hrs", img: south, tag: "Traditional" },
  { title: "Reception Glam", price: "₹22,000", duration: "2 hrs", img: reception, tag: "Editorial" },
  { title: "Haldi & Mehendi", price: "₹15,000", duration: "1.5 hrs", img: haldi, tag: "Soft Glam" },
  { title: "Destination Wedding", price: "On request", duration: "Full event", img: hero, tag: "Bespoke" },
];

export function ServicesPreview() {
  useReveal();
  return (
    <section id="services" className="bg-onyx">
      <div className="container-luxe py-20 md:py-28">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 reveal">
          <div>
            <p className="text-xs tracking-[0.35em] uppercase text-rosegold">Signature Services</p>
            <h2 className="mt-3 font-serif text-4xl md:text-5xl">
              Looks designed around <span className="italic gradient-text">you.</span>
            </h2>
          </div>
          <Link to="/services" className="text-sm text-foreground/80 hover:text-rosegold inline-flex items-center gap-2">
            View all services <ArrowUpRight size={16} />
          </Link>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <article
              key={s.title}
              className="reveal group relative overflow-hidden rounded-3xl bg-card border border-border hover-lift"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src={s.img}
                  alt={s.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1.4s] group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-onyx via-onyx/30 to-transparent" />
              </div>
              <div className="absolute top-4 left-4 text-[10px] tracking-[0.25em] uppercase glass px-3 py-1 rounded-full">
                {s.tag}
              </div>
              <div className="absolute inset-x-0 bottom-0 p-6">
                <h3 className="font-serif text-2xl">{s.title}</h3>
                <div className="mt-2 flex items-center justify-between text-sm text-foreground/80">
                  <span>From <span className="text-rosegold font-medium">{s.price}</span></span>
                  <span className="text-xs">{s.duration}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
