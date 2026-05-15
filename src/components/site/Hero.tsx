import { Link } from "@tanstack/react-router";
import { ArrowRight, Star, Sparkles, MessageCircle } from "lucide-react";
import heroBride from "@/assets/hero-bride.jpg";

export function Hero() {
  return (
    <section className="relative min-h-[100svh] flex items-end md:items-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={heroBride}
          alt="Luxury Indian bridal makeup by Nikks"
          className="absolute inset-0 h-full w-full object-cover object-[60%_top] md:object-[center_top] scale-105"
        />
        <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
        <div className="absolute inset-0 bg-gradient-to-r from-onyx/80 via-onyx/30 to-transparent" />
      </div>

      {/* Floating sparkles */}
      <div className="absolute top-24 right-10 hidden md:block animate-float">
        <Sparkles className="text-rosegold/60" size={28} />
      </div>

      <div className="container-luxe relative z-10 pb-28 pt-32 md:py-0">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 glass px-4 py-1.5 rounded-full text-xs tracking-[0.2em] uppercase animate-fade-in">
            <span className="size-1.5 rounded-full bg-rosegold animate-pulse" />
            Mumbai · Bridal Couture Beauty
          </div>

          <h1 className="mt-6 font-serif text-[2.7rem] leading-[1.05] sm:text-6xl md:text-7xl lg:text-[5.5rem] animate-fade-up">
            Luxury Bridal Makeup
            <br />
            <span className="italic gradient-text">crafted for your</span>
            <br />
            most beautiful moments.
          </h1>

          <p className="mt-6 max-w-xl text-base md:text-lg text-foreground/80 leading-relaxed animate-fade-up [animation-delay:.2s]">
            Personalised, long-lasting bridal artistry by Nikita & team — blending
            timeless Indian elegance with modern editorial finesse for brides across
            India and the world.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-3 animate-fade-up [animation-delay:.35s]">
            <Link
              to="/contact"
              className="group inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full gradient-rosegold text-onyx font-medium hover-lift shadow-glow"
            >
              Book Bridal Consultation
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to="/academy"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full glass text-foreground hover:text-rosegold transition-colors"
            >
              Explore Academy Courses
            </Link>
          </div>

          {/* Trust badges */}
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 max-w-2xl animate-fade-up [animation-delay:.5s]">
            {[
              { icon: <Star size={14} className="fill-rosegold text-rosegold shrink-0" />, label: "5.0 Rating" },
              { label: "70+ Reviews" },
              { label: "Bridal Specialists" },
              { label: "Luxury Kit" },
            ].map((b, i) => (
              <div key={i} className="glass rounded-xl px-2.5 py-2.5 text-[11px] sm:text-xs flex items-center gap-1.5 min-w-0">
                {b.icon ?? <Sparkles size={13} className="text-rosegold shrink-0" />}
                <span className="text-foreground/85 truncate">{b.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* WhatsApp floating */}
      <a
        href="https://wa.me/917710002234"
        target="_blank"
        rel="noreferrer"
        className="md:hidden absolute right-4 bottom-24 z-20 size-12 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-luxe animate-float"
        aria-label="WhatsApp"
      >
        <MessageCircle size={20} />
      </a>

      {/* Scroll cue */}
      <div className="hidden lg:block absolute bottom-6 right-8 text-[10px] tracking-[0.4em] text-foreground/50 uppercase pointer-events-none">
        Scroll
      </div>
    </section>
  );
}
