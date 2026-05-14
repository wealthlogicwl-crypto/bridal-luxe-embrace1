import { Link } from "@tanstack/react-router";
import { Instagram, Youtube, Phone, Mail, MapPin } from "lucide-react";
import logo from "@/assets/logo-nikks.png";

export function Footer() {
  return (
    <footer className="bg-onyx border-t border-border pb-24 md:pb-0">
      <div className="container-luxe py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3">
              <span className="size-14 rounded-full bg-ivory p-1.5 flex items-center justify-center">
                <img src={logo} alt="Nikks Makeup Artist" className="h-full w-full object-contain rounded-full" />
              </span>
              <h3 className="font-serif text-3xl">
                Nikks<span className="text-rosegold">.</span>
              </h3>
            </div>
            <p className="mt-4 max-w-md text-muted-foreground leading-relaxed">
              Luxury bridal artistry & makeup academy by Nikita Jain — based at
              Solus, Hiranandani Estate, Thane West. Serving brides across
              India and the world.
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
              <li className="flex items-start gap-2">
                <Phone size={14} className="text-rosegold mt-1 shrink-0" />
                <a href="tel:+917710002234" className="hover:text-rosegold">+91 77100 02234</a>
              </li>
              <li className="flex items-start gap-2">
                <Mail size={14} className="text-rosegold mt-1 shrink-0" />
                <a href="mailto:nikitajain1397@gmail.com" className="hover:text-rosegold break-all">nikitajain1397@gmail.com</a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={14} className="text-rosegold mt-1 shrink-0" />
                <span>Solus Building, 512, Hiranandani Estate, Thane West, Thane, Maharashtra 400607, India</span>
              </li>
            </ul>
            <div className="mt-6 space-y-2">
              <a
                href="https://instagram.com/nikksmakeupartist"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-sm text-foreground/80 hover:text-rosegold"
              >
                <Instagram size={16} className="text-rosegold" /> @nikksmakeupartist
              </a>
              <a
                href="https://instagram.com/nikksmakeoveracademy"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-sm text-foreground/80 hover:text-rosegold"
              >
                <Instagram size={16} className="text-rosegold" /> @nikksmakeoveracademy
              </a>
              <a
                href="https://youtube.com/@Nikksmakeupartist"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-sm text-foreground/80 hover:text-rosegold"
              >
                <Youtube size={16} className="text-rosegold" /> @nikksmakeupartist
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-border flex flex-col md:flex-row gap-3 items-center justify-between text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} Nikksmakeupartist. All rights reserved.</p>
          <p>Thane · Mumbai · Destination Weddings · International Bookings</p>
        </div>
      </div>
    </footer>
  );
}
