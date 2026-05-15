import { Check, Sparkles, Crown, Gem, Wand2 } from "lucide-react";
import { useReveal } from "@/hooks/use-reveal";
import bgImg from "@/assets/svc-bg.jpg";
import hdBridal from "@/assets/svc-hd-bridal.jpg";
import luxuryTeam from "@/assets/svc-luxury-team.jpg";
import nonBridalHd from "@/assets/svc-nonbridal-hd.jpg";
import nonBridalLuxury from "@/assets/svc-nonbridal-luxury.jpg";
import signatureNikita from "@/assets/svc-signature-nikita.jpg";
import airbrush from "@/assets/svc-airbrush.jpg";

const WHATSAPP = "https://wa.me/917710002234";

type Pkg = {
  tag: string;
  title: string;
  price: string;
  byline?: string;
  badge?: string;
  duration?: string;
  description?: string;
  img: string;
  included: string[];
  products?: string;
  individual?: string[];
  complimentary?: string[];
  exclusions?: string[];
  extras?: string[];
  cta: string;
  icon: React.ReactNode;
  highlight?: boolean;
};

function PackageCard({ p, i }: { p: Pkg; i: number }) {
  return (
    <article
      className="reveal group relative overflow-hidden rounded-3xl bg-ivory border border-onyx/10 hover-lift flex flex-col shadow-luxe"
      style={{ transitionDelay: `${i * 70}ms` }}
    >
      {/* Image */}
      <div className="relative aspect-[3/4] overflow-hidden bg-onyx/5">
        <img src={p.img} alt={p.title} loading="lazy"
             className="h-full w-full object-cover object-top transition-transform duration-[1.4s] group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-onyx/80 via-onyx/20 to-transparent" />
        <div className="absolute top-4 left-4 inline-flex items-center gap-2 text-[10px] tracking-[0.25em] uppercase glass px-3 py-1.5 rounded-full text-ivory">
          {p.icon} {p.tag}
        </div>
        {p.badge && (
          <div className="absolute top-4 right-4 text-[10px] tracking-[0.2em] uppercase bg-rosegold text-onyx px-3 py-1.5 rounded-full font-medium">
            {p.badge}
          </div>
        )}
        <div className="absolute bottom-4 left-4 right-4 text-ivory">
          <h3 className="font-serif text-2xl md:text-3xl leading-tight">{p.title}</h3>
          {p.byline && <p className="text-xs mt-1 text-ivory/80">{p.byline}</p>}
        </div>
      </div>

      {/* Body */}
      <div className="p-6 md:p-8 flex-1 flex flex-col text-onyx">
        <div className="flex items-end justify-between border-b border-onyx/10 pb-5">
          <div>
            <div className="text-[10px] uppercase tracking-[0.3em] text-onyx/50">Investment</div>
            <div className="font-serif text-4xl text-rosegold mt-1">{p.price}</div>
          </div>
          {p.duration && (
            <div className="text-right">
              <div className="text-[10px] uppercase tracking-[0.3em] text-onyx/50">Session</div>
              <div className="text-sm font-medium mt-1">{p.duration}</div>
            </div>
          )}
        </div>

        {p.description && (
          <p className="mt-5 text-sm text-onyx/70 leading-relaxed italic">{p.description}</p>
        )}

        <div className="mt-5">
          <div className="text-[10px] uppercase tracking-[0.3em] text-rosegold">Included</div>
          <ul className="mt-3 space-y-2">
            {p.included.map((s) => (
              <li key={s} className="flex gap-2 text-sm text-onyx/85">
                <Check size={16} className="text-rosegold shrink-0 mt-0.5" /> {s}
              </li>
            ))}
          </ul>
        </div>

        {p.products && (
          <div className="mt-5 rounded-2xl bg-onyx/[0.04] p-4">
            <div className="text-[10px] uppercase tracking-[0.3em] text-rosegold">Luxury Products</div>
            <p className="mt-2 text-xs text-onyx/75 leading-relaxed">{p.products}</p>
          </div>
        )}

        {p.complimentary && (
          <div className="mt-4">
            <div className="text-[10px] uppercase tracking-[0.3em] text-rosegold">Complimentary</div>
            <ul className="mt-2 space-y-1.5">
              {p.complimentary.map((s) => (
                <li key={s} className="flex gap-2 text-sm text-onyx/85">
                  <Sparkles size={14} className="text-rosegold shrink-0 mt-0.5" /> {s}
                </li>
              ))}
            </ul>
          </div>
        )}

        {p.individual && (
          <div className="mt-4">
            <div className="text-[10px] uppercase tracking-[0.3em] text-onyx/50">À la carte</div>
            <ul className="mt-2 grid grid-cols-1 gap-1 text-xs text-onyx/70">
              {p.individual.map((s) => <li key={s}>• {s}</li>)}
            </ul>
          </div>
        )}

        {p.exclusions && (
          <div className="mt-4">
            <div className="text-[10px] uppercase tracking-[0.3em] text-onyx/50">Add-ons / Excluded</div>
            <ul className="mt-2 grid grid-cols-1 gap-1 text-xs text-onyx/60">
              {p.exclusions.map((s) => <li key={s}>• {s}</li>)}
            </ul>
          </div>
        )}

        {p.extras && p.extras.map((e) => (
          <p key={e} className="mt-3 text-xs text-onyx/70 italic">{e}</p>
        ))}

        <a
          href={`${WHATSAPP}?text=${encodeURIComponent(`Hi Team Nikksmakeupartist, I'd like to enquire about: ${p.title} (${p.price})`)}`}
          target="_blank" rel="noreferrer"
          className="mt-7 inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full gradient-rosegold text-onyx font-medium hover-lift shadow-glow"
        >
          {p.cta}
        </a>
      </div>
    </article>
  );
}

function SectionHeader({ kicker, title, sub }: { kicker: string; title: string; sub: string }) {
  return (
    <div className="reveal text-center max-w-3xl mx-auto">
      <p className="text-xs tracking-[0.35em] uppercase text-rosegold">{kicker}</p>
      <h2 className="mt-4 font-serif text-4xl md:text-5xl lg:text-6xl leading-[1.05] text-onyx">
        {title}
      </h2>
      <div className="hairline w-20 mt-6 mx-auto" />
      <p className="mt-5 text-onyx/70 leading-relaxed">{sub}</p>
    </div>
  );
}

const bridal: Pkg[] = [
  {
    tag: "HD Bridal",
    title: "HD Bridal Package",
    price: "₹20,000",
    byline: "By Team Nikksmakeupartist",
    duration: "1.5 Hour Premium Session",
    img: hdBridal,
    icon: <Gem size={12} className="text-rosegold" />,
    description: "Begin your special day with a flawless glam experience curated with soft, classy, and elegant bridal artistry — designed to enhance your natural beauty.",
    included: [
      "HD Bridal Makeup customised to skin tone & features",
      "Professional Hairstyling",
      "Saree / Dupatta / Lehenga Draping",
    ],
    products: "PAC, Forever 52, Milani, Kay Beauty, ELF, NYX Cosmetics & more",
    exclusions: [
      "Real Hair Extension – ₹3,500 (Rent)",
      "Refundable Deposit – ₹5,000",
      "Lashes & Lenses",
      "Flowers & Travelling Charges",
    ],
    cta: "Book Bridal Glam",
  },
  {
    tag: "Luxury Bridal",
    title: "Luxury Bridal Makeup, Hairstyle & Draping",
    price: "₹30,000",
    byline: "By Team Nikksmakeupartist",
    badge: "5+ Yrs Artist",
    duration: "Approx. 2h 30m",
    img: luxuryTeam,
    icon: <Crown size={12} className="text-rosegold" />,
    highlight: true,
    description: "The ultimate bridal transformation with luxury international products and expert artistry — designed for the modern, graceful bride.",
    included: [
      "Luxury Bridal Makeup",
      "Customised Bridal Hairstyle",
      "Saree / Dupatta / Lehenga Draping",
    ],
    products: "NARS, MAC, Charlotte Tilbury, Huda Beauty, Estée Lauder, Bobbi Brown, Dior, Laura Mercier & more",
    complimentary: ["Premium Quality Lashes", "Coloured Lenses"],
    exclusions: [
      "Real Hair Extension – ₹3,500 (Rent)",
      "Refundable Deposit – ₹5,000",
      "Flowers & Travelling Charges",
    ],
    extras: ["Trial Makeup Charges – ₹5,000"],
    cta: "Reserve Luxury Bridal",
  },
];

const nonBridal: Pkg[] = [
  {
    tag: "HD Premium",
    title: "HD Premium Makeover Package",
    price: "₹6,500",
    img: nonBridalLuxury,
    icon: <Sparkles size={12} className="text-rosegold" />,
    included: ["HD Premium Makeup", "Professional Hairstyle", "Saree / Dupatta Draping"],
    products: "PAC, Forever 52, Milani, Kay Beauty, ELF Cosmetics, NYX Cosmetics & more",
    individual: ["Makeup – ₹2,500", "Hairstyle – ₹2,500", "Draping – ₹1,500"],
    exclusions: [
      "Lashes & Lenses – ₹500",
      "Synthetic Hair Extensions – ₹1,000",
      "Real Hair Extensions – ₹3,500",
      "Refundable Deposit – ₹5,000",
      "Travel Allowance Excluded",
      "Flowers Excluded",
    ],
    cta: "Book HD Glam",
  },
  {
    tag: "Luxury Glam",
    title: "Luxury Non-Bridal Makeover",
    price: "₹15,000",
    img: nonBridalHd,
    icon: <Crown size={12} className="text-rosegold" />,
    description: "Premium luxury makeover designed for modern glam looks with high-end products and detailed artistry.",
    included: ["Luxury Makeup", "Premium Hairstyle", "Saree / Dupatta Draping"],
    products: "MAC, NARS, Charlotte Tilbury, Huda Beauty, Estée Lauder, Dior, Bobbi Brown, Laura Mercier & more",
    individual: ["Makeup – ₹8,000", "Hairstyle – ₹5,500", "Draping – ₹1,500"],
    exclusions: [
      "Lashes & Lenses – ₹500",
      "Synthetic Hair Extensions – ₹1,000",
      "Real Hair Extensions – ₹3,500",
      "Refundable Deposit – ₹5,000",
      "Travel Allowance Excluded",
      "Flowers Excluded",
    ],
    cta: "Book Luxury Glam",
  },
];

const signature: Pkg[] = [
  {
    tag: "Signature Bridal",
    title: "Luxury Bridal Package by Nikita Jain",
    price: "₹40,000",
    img: signatureNikita,
    icon: <Crown size={12} className="text-rosegold" />,
    badge: "By Nikita",
    included: ["Bridal Makeup", "Hairstyle", "Draping"],
    products: "NARS, MAC, Huda Beauty, Charlotte Tilbury, Estée Lauder, Dior, Natasha Denona, Makeup By Mario, Laura Mercier",
    individual: [
      "Synthetic Hair Extensions – ₹1,000",
      "Real Hair Extensions – ₹3,500",
      "Refundable Deposit – ₹5,000",
    ],
    exclusions: ["Flowers Excluded", "Travelling Charges Excluded"],
    cta: "Book Signature Bridal",
  },
  {
    tag: "Airbrush Luxury",
    title: "Luxury Airbrush Bridal Package",
    price: "₹45,000",
    byline: "By Nikita Jain",
    img: airbrush,
    icon: <Wand2 size={12} className="text-rosegold" />,
    badge: "By Nikita",
    description: "Luxury bridal makeover using high-end airbrush machinery for a flawless, lightweight, natural-looking finish.",
    included: ["Bridal Makeup with Airbrush", "Hairstyle", "Draping"],
    products: "NARS, MAC, Huda Beauty, Charlotte Tilbury, Estée Lauder, Dior, Natasha Denona, Makeup By Mario, Laura Mercier",
    individual: [
      "Synthetic Hair Extensions – ₹1,000",
      "Real Hair Extensions – ₹3,500",
      "Refundable Deposit – ₹5,000",
    ],
    exclusions: ["Flowers Excluded", "Travelling Charges Excluded"],
    cta: "Reserve Airbrush Bridal",
  },
];

export function ServicesPreview() {
  useReveal();
  return (
    <section id="services" className="relative bg-ivory text-onyx">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.07] bg-fixed"
        style={{ backgroundImage: `url(${bgImg})`, backgroundSize: "cover", backgroundPosition: "center" }}
      />
      <div className="relative">
      {/* Bridal */}
      <div className="container-luxe pt-20 md:pt-28 pb-12">
        <SectionHeader
          kicker="Bridal Makeover"
          title={"Bridal Makeover " + "Professional Services"}
          sub="Luxury bridal artistry crafted to make every bride feel confident, elegant, timeless, and beautifully herself."
        />
        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {bridal.map((p, i) => <PackageCard key={p.title} p={p} i={i} />)}
        </div>
      </div>

      {/* Non-bridal */}
      <div className="container-luxe pt-16 md:pt-24 pb-12">
        <SectionHeader
          kicker="Non-Bridal Glam"
          title="Non-Bridal Makeover Services"
          sub="Elegant glam experiences for receptions, parties, festive events, engagements, and special occasions."
        />
        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {nonBridal.map((p, i) => <PackageCard key={p.title} p={p} i={i} />)}
        </div>
      </div>

      {/* Signature */}
      <div className="relative mt-12 bg-onyx text-ivory">
        <div className="container-luxe py-20 md:py-28">
          <div className="reveal text-center max-w-3xl mx-auto">
            <p className="text-xs tracking-[0.35em] uppercase text-rosegold">Signature Collection</p>
            <h2 className="mt-4 font-serif text-4xl md:text-5xl lg:text-6xl leading-[1.05]">
              Signature <span className="italic gradient-text">Luxury Bridal</span> Services
            </h2>
            <div className="hairline w-20 mt-6 mx-auto" />
            <p className="mt-5 text-ivory/70 leading-relaxed">
              Luxury bridal experiences crafted with premium artistry, world-class products, and timeless elegance.
            </p>
          </div>
          <div className="mt-14 grid gap-8 md:grid-cols-2">
            {signature.map((p, i) => <PackageCard key={p.title} p={p} i={i} />)}
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}
