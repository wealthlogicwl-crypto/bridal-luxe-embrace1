import { Phone, MessageCircle, Calendar } from "lucide-react";
import { Link } from "@tanstack/react-router";

const BRIDAL_PHONE = "+917710002234";
const BRIDAL_WA_NUM = "917710002234";

function buildWa(num: string, msg: string) {
  return `https://wa.me/${num}?text=${encodeURIComponent(msg)}`;
}

type CtaProps = {
  phone?: string;
  waNumber?: string;
  message?: string;
};

export function MobileCta({
  phone = BRIDAL_PHONE,
  waNumber = BRIDAL_WA_NUM,
  message = "Hi Team Nikksmakeupartist, I'd like to book a bridal consultation.",
}: CtaProps) {
  const wa = buildWa(waNumber, message);
  return (
    <div className="md:hidden fixed bottom-3 inset-x-3 z-40">
      <div className="glass rounded-full shadow-luxe flex items-center justify-between px-2 py-2">
        <a href={`tel:${phone}`} className="flex-1 flex items-center justify-center gap-2 py-2 text-sm">
          <Phone size={16} className="text-rosegold" /> Call
        </a>
        <a
          href={wa}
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

export function FloatingWhatsapp({
  waNumber = BRIDAL_WA_NUM,
  message = "Hi Team Nikksmakeupartist, I'd like to book a consultation.",
}: CtaProps) {
  const wa = buildWa(waNumber, message);
  return (
    <a
      href={wa}
      target="_blank"
      rel="noreferrer"
      aria-label="WhatsApp"
      className="hidden md:flex fixed bottom-6 right-6 z-40 size-14 rounded-full bg-[#25D366] text-white items-center justify-center shadow-luxe hover-lift animate-float"
    >
      <MessageCircle size={24} />
    </a>
  );
}
