import { Link } from "@tanstack/react-router";
import { Instagram, Youtube, Phone, Mail, MapPin } from "lucide-react";
import logo from "@/assets/logo-nikks.png";

export function Footer() {
  return (
    <footer className="bg-onyx border-t border-border">
      <div className="container-luxe py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3">
              <span className="size-14 rounded-full bg-ivory p-1.5 flex items-center justify-center">
                <img src={logo} alt="Nikks Makeup Artist" className="h-full w-full object-contain" />
              </span>
              <h3 className="font-serif text-3xl">
                Nikks<span className="text-rosegold">.</span>
              </h3>
            </div>
            <p className="mt-4 max-w-md text-muted-foreground leading-relaxed">
              Creating timeless beauty with elegance, artistry, and care — for
              brides, families, and aspiring artists across India and the world.
            </p>
            <div className="hairline w-24 mt-6" />
            <p className="mt-6 italic font-serif text-rosegold/90">
              "Your most beautiful moments deserve a touch that lasts forever."
            </p>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.3em] text-rosegold">Explore</h4>
            <ul className="mt-5 space-y-3 text-sm text-foreground/80">
              <li><Link to="/services" className="hover:text-rosegold">Services</Link></li>
              <li><Link to="/academy" className="hover:text-rosegold">Makeup Academy</Link></li>
              <li><Link to="/contact" className="hover:text-rosegold">Book Consultation</Link></li>
              <li><a href="#gallery" className="hover:text-rosegold">Gallery</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.3em] text-rosegold">Contact</h4>
            <ul className="mt-5 space-y-3 text-sm text-foreground/80">
              <li className="flex items-center gap-2"><Phone size={14} className="text-rosegold" /> +91 99999 99999</li>
              <li className="flex items-center gap-2"><Mail size={14} className="text-rosegold" /> hello@nikksmakeupartist.com</li>
              <li className="flex items-center gap-2"><MapPin size={14} className="text-rosegold" /> Mumbai, India</li>
            </ul>
            <div className="mt-6 flex items-center gap-3">
              <a href="https://instagram.com/nikksmakeupartist" target="_blank" rel="noreferrer" className="p-2 rounded-full glass hover:text-rosegold" aria-label="Instagram"><Instagram size={16} /></a>
              <a href="https://youtube.com/@Nikksmakeupartist" target="_blank" rel="noreferrer" className="p-2 rounded-full glass hover:text-rosegold" aria-label="YouTube"><Youtube size={16} /></a>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-border flex flex-col md:flex-row gap-3 items-center justify-between text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} Nikksmakeupartist. All rights reserved.</p>
          <p>Mumbai · Destination Weddings · International Bookings</p>
        </div>
      </div>
    </footer>
  );
}
