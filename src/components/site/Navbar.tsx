import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "@/assets/logo-nikks.png";

const links = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/academy", label: "Academy" },
  { to: "/contact", label: "Contact" },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "glass py-3" : "py-5 bg-transparent"
      }`}
    >
      <div className="container-luxe flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <span className="size-11 md:size-12 rounded-full bg-ivory p-1 shadow-luxe flex items-center justify-center overflow-hidden">
            <img src={logo} alt="Nikks Makeup Artist" className="h-full w-full object-contain" />
          </span>
          <span className="hidden sm:flex flex-col leading-tight">
            <span className="font-serif text-lg md:text-xl tracking-wide">Nikks<span className="text-rosegold">.</span></span>
            <span className="text-[9px] uppercase tracking-[0.3em] text-muted-foreground">Makeup Artist</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-9">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeOptions={{ exact: l.to === "/" }}
              className="text-sm tracking-wide text-foreground/80 hover:text-rosegold transition-colors relative"
              activeProps={{ className: "text-rosegold" }}
            >
              {l.label}
            </Link>
          ))}
          <a
            href="https://wa.me/917710002234"
            target="_blank"
            rel="noreferrer"
            className="px-5 py-2 rounded-full text-sm font-medium gradient-rosegold text-onyx hover-lift"
          >
            Book Consultation
          </a>
        </nav>

        <button
          className="md:hidden p-2 -mr-2 text-foreground"
          aria-label="Menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden mt-3 mx-4 rounded-2xl bg-ivory text-onyx p-6 animate-fade-up shadow-luxe border border-rosegold/30">
          <div className="flex flex-col gap-5">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="font-serif text-2xl text-onyx hover:text-rosegold transition-colors"
              >
                {l.label}
              </Link>
            ))}
            <a
              href="https://wa.me/917710002234"
              className="mt-2 px-5 py-3 text-center rounded-full gradient-rosegold text-onyx font-medium"
            >
              Book Consultation
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
