import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import hero from "@/assets/hero-bride.jpg";

export function CtaBanner() {
  return (
    <section className="relative overflow-hidden">
      <img src={hero} alt="" className="absolute inset-0 h-full w-full object-cover object-[60%_30%] opacity-50" loading="lazy" />
      <div className="absolute inset-0 bg-gradient-to-r from-onyx via-onyx/70 to-onyx/40" />

      <div className="relative container-luxe py-24 md:py-32 text-center">
        <p className="text-xs tracking-[0.35em] uppercase text-rosegold">Bookings Open</p>
        <h2 className="mt-4 font-serif text-4xl md:text-6xl max-w-3xl mx-auto leading-tight">
          Let's design your <span className="italic gradient-text">dream bridal look</span> together.
        </h2>
        <p className="mt-5 max-w-xl mx-auto text-foreground/75">
          Limited bridal slots each season. Reserve your date with a personal consultation.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3">
          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full gradient-rosegold text-onyx font-medium hover-lift shadow-glow"
          >
            Book Consultation <ArrowRight size={16} />
          </Link>
          <a
            href="https://wa.me/919999999999"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full glass"
          >
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
