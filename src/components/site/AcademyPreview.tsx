import { Link } from "@tanstack/react-router";
import { Check, ArrowRight } from "lucide-react";
import { useReveal } from "@/hooks/use-reveal";
import products from "@/assets/products.jpg";

export function AcademyPreview() {
  useReveal();
  const features = [
    "Small batch, hands-on bridal practice",
    "International techniques · HD & Airbrush",
    "Professional starter kit included",
    "Career & freelancing mentorship",
    "Government recognised certification",
    "Internship & placement assistance",
  ];

  return (
    <section className="bg-ivory text-onyx">
      <div className="container-luxe py-20 md:py-28">
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          <div className="reveal order-2 md:order-1 relative">
            <div className="aspect-square rounded-3xl overflow-hidden shadow-luxe">
              <img src={products} alt="Nikks Makeup Academy kit" className="h-full w-full object-cover" loading="lazy" />
            </div>
            <div className="absolute -top-5 -right-5 glass-light rounded-2xl p-4 hidden md:block">
              <div className="text-xs uppercase tracking-[0.25em] text-onyx/60">Next Batch</div>
              <div className="font-serif text-2xl text-rosegold">Opens Soon</div>
            </div>
          </div>

          <div className="reveal order-1 md:order-2">
            <p className="text-xs tracking-[0.35em] uppercase text-rosegold">The Academy</p>
            <h2 className="mt-3 font-serif text-4xl md:text-5xl leading-tight">
              Become the artist
              <span className="italic"> brides whisper about.</span>
            </h2>
            <p className="mt-5 text-onyx/75 leading-relaxed">
              From self-makeup masterclasses to the full Professional Bridal Course
              — learn the craft, the business, and the confidence to build a luxury
              beauty career, online or at our Mumbai studio.
            </p>

            <ul className="mt-8 grid sm:grid-cols-2 gap-3">
              {features.map((f) => (
                <li key={f} className="flex gap-2 text-sm text-onyx/80">
                  <Check size={18} className="text-rosegold shrink-0 mt-0.5" /> {f}
                </li>
              ))}
            </ul>

            <Link
              to="/academy"
              className="mt-10 inline-flex items-center gap-2 px-7 py-4 rounded-full bg-onyx text-ivory hover-lift"
            >
              Explore Courses <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
