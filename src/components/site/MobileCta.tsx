import { Phone, MessageCircle, Calendar } from "lucide-react";
import { Link } from "@tanstack/react-router";

export function MobileCta() {
  return (
    <div className="md:hidden fixed bottom-3 inset-x-3 z-40">
      <div className="glass rounded-full shadow-luxe flex items-center justify-between px-2 py-2">
        <a href="tel:+919999999999" className="flex-1 flex items-center justify-center gap-2 py-2 text-sm">
          <Phone size={16} className="text-rosegold" /> Call
        </a>
        <a
          href="https://wa.me/919999999999"
          target="_blank"
          rel="noreferrer"
          className="flex-1 flex items-center justify-center gap-2 py-2 text-sm border-x border-border"
        >
          <MessageCircle size={16} className="text-rosegold" /> WhatsApp
        </a>
        <Link
          to="/contact"
          className="flex-1 flex items-center justify-center gap-2 py-2 text-sm font-medium gradient-rosegold text-onyx rounded-full ml-1"
        >
          <Calendar size={16} /> Book
        </Link>
      </div>
    </div>
  );
}

export function FloatingWhatsapp() {
  return (
    <a
      href="https://wa.me/919999999999"
      target="_blank"
      rel="noreferrer"
      aria-label="WhatsApp"
      className="hidden md:flex fixed bottom-6 right-6 z-40 size-14 rounded-full bg-[#25D366] text-white items-center justify-center shadow-luxe hover-lift animate-float"
    >
      <MessageCircle size={24} />
    </a>
  );
}
