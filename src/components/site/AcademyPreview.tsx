import { Check, GraduationCap, Sparkles, Crown, Scissors, TrendingUp, Award, Users, Star, ChevronDown, Info, ShieldAlert } from "lucide-react";
import { useReveal } from "@/hooks/use-reveal";
import { useState } from "react";
import academyBg from "@/assets/bride-team.jpg";

const WHATSAPP = "https://wa.me/917710002234";

type Course = {
  tag: string;
  duration: string;
  title: string;
  price: string;
  description: string;
  learn: string[];
  cta: string;
  icon: React.ReactNode;
  highlight?: boolean;
};

const courses: Course[] = [
  {
    tag: "Pro",
    duration: "30 Days",
    title: "Professional Makeup, Hairstyle & Saree Draping Course",
    price: "₹50,000",
    icon: <Crown size={14} className="text-rosegold" />,
    highlight: true,
    description:
      "Master the art of professional beauty styling with our intensive 30-day certification program designed for aspiring makeup artists and beauty professionals.",
    learn: [
      "Complete professional makeup techniques",
      "Bridal makeup modules",
      "Industry-focused beauty training",
      "Hairstyling essentials",
      "Saree draping techniques",
      "Signature looks & trend-based styling",
    ],
    cta: "Enroll Now",
  },
  {
    tag: "Masterclass",
    duration: "5 Days",
    title: "Bridal Makeup Masterclass",
    price: "₹20,000",
    icon: <Sparkles size={14} className="text-rosegold" />,
    description:
      "An advanced hands-on masterclass focused on bridal artistry and working with different skin types and tones.",
    learn: [
      "Makeup for fair, medium & dark skin tones",
      "Techniques for pigmentation, acne-prone, dry & oily skin",
      "HD Makeup & Airbrush Makeup",
      "Live bridal demonstration",
      "Professional product understanding",
      "Certification upon completion",
    ],
    cta: "Join Masterclass",
  },
  {
    tag: "Beginner",
    duration: "2 Days",
    title: "Self Makeup Course",
    price: "₹10,000",
    icon: <GraduationCap size={14} className="text-rosegold" />,
    description:
      "Perfect for beginners who want to learn easy, everyday and occasion-ready makeup techniques for personal use.",
    learn: [
      "Personal everyday makeup looks",
      "Party makeup look",
      "Indian festive makeup look",
      "Skin analysis & product recommendations",
      "Hands-on practice session",
      "Practice materials provided",
    ],
    cta: "Start Learning",
  },
  {
    tag: "Skill",
    duration: "5 Days",
    title: "Hairstyling Masterclass",
    price: "₹15,000",
    icon: <Scissors size={14} className="text-rosegold" />,
    description:
      "Learn trending bridal and fashion hairstyling techniques with practical mannequin training.",
    learn: [
      "Bridal updos",
      "Open hairstyles",
      "Different curl techniques",
      "Ponytails & sleek hairstyles",
      "Braiding styles",
      "Trending hairdos",
      "Practice on mannequins",
    ],
    cta: "Master Hairstyling",
  },
  {
    tag: "Career",
    duration: "2 Days",
    title: "Beauty Business & Social Media",
    price: "₹10,000",
    icon: <TrendingUp size={14} className="text-rosegold" />,
    description:
      "Build your beauty brand and learn how to grow your business online professionally.",
    learn: [
      "Personal branding",
      "Social media growth strategies",
      "Reels & content creation",
      "Pricing your services professionally",
      "Beauty business development",
    ],
    cta: "Grow Your Brand",
  },
];

const stats = [
  { icon: <Users size={18} />, n: "200+", l: "Students Trained" },
  { icon: <Award size={18} />, n: "100%", l: "Certified" },
  { icon: <Star size={18} />, n: "5.0", l: "Student Rating" },
  { icon: <GraduationCap size={18} />, n: "Online", l: "& Offline" },
];

const faqs = [
  { q: "Do I need prior makeup experience?", a: "No prior experience is required for our Beginner and Self Makeup courses. Advanced courses welcome students of all levels — we adapt to your pace." },
  { q: "Do you provide certification?", a: "Yes — every student receives a Nikks Makeup Academy certificate on successful completion, recognised by industry studios and salons." },
  { q: "Are batches small and personalised?", a: "Absolutely. Batches are kept intentionally small so every student gets one-on-one mentorship and live practice with real models." },
  { q: "Do you offer placement assistance?", a: "Top students receive internship and freelancing assistance with the Nikks team and our partner studios across Mumbai." },
  { q: "Can I pay in installments?", a: "Yes, flexible payment plans are available for the 30-day Professional Course. Reach out on WhatsApp to discuss." },
];

function CourseCard({ c, i }: { c: Course; i: number }) {
  const enrolHref = `${WHATSAPP}?text=${encodeURIComponent(`Hi Nikita, I'd like to enroll in: ${c.title} (${c.price})`)}`;
  return (
    <article
      className="reveal group relative overflow-hidden rounded-3xl glass-light border border-rosegold/20 hover-lift flex flex-col p-7 md:p-8"
      style={{ transitionDelay: `${i * 70}ms` }}
    >
      {c.highlight && (
        <div className="absolute top-0 right-0 bg-rosegold text-onyx text-[10px] tracking-[0.25em] uppercase px-4 py-1.5 rounded-bl-2xl font-medium">
          Most Loved
        </div>
      )}

      <div className="flex items-center gap-3">
        <span className="inline-flex items-center gap-1.5 text-[10px] tracking-[0.25em] uppercase bg-onyx text-ivory px-3 py-1.5 rounded-full">
          {c.icon} {c.tag}
        </span>
        <span className="text-[10px] tracking-[0.25em] uppercase text-onyx/60">{c.duration}</span>
      </div>

      <h3 className="mt-5 font-serif text-2xl md:text-[1.65rem] leading-tight text-onyx">{c.title}</h3>

      <div className="mt-4 flex items-end justify-between border-b border-onyx/10 pb-4">
        <div>
          <div className="text-[10px] uppercase tracking-[0.3em] text-onyx/50">Investment</div>
          <div className="font-serif text-3xl text-rosegold mt-1">{c.price}</div>
        </div>
      </div>

      <p className="mt-5 text-sm text-onyx/70 leading-relaxed italic">{c.description}</p>

      <div className="mt-5">
        <div className="text-[10px] uppercase tracking-[0.3em] text-rosegold">What You'll Learn</div>
        <ul className="mt-3 space-y-2">
          {c.learn.map((s) => (
            <li key={s} className="flex gap-2 text-sm text-onyx/85">
              <Check size={16} className="text-rosegold shrink-0 mt-0.5" /> {s}
            </li>
          ))}
        </ul>
      </div>

      <a
        href={enrolHref}
        target="_blank"
        rel="noreferrer"
        className="mt-7 inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full gradient-rosegold text-onyx font-medium hover-lift shadow-glow"
      >
        {c.cta}
      </a>

      {/* Per-course disclaimer */}
      <div className="mt-5 pt-4 border-t border-rosegold/25">
        <p className="flex gap-2 text-[11px] leading-relaxed text-rosegold/90 italic">
          <Info size={13} className="shrink-0 mt-0.5 text-rosegold" />
          Professional makeup kit, brushes, and products are not included in the course fees. Students are required to bring their own products and practice materials.
        </p>
      </div>
    </article>
  );
}

const guidelines = [
  "Professional Makeup Kits are NOT included in any course.",
  "Students are required to bring their own makeup products, brushes, tools, and practice materials for training sessions.",
  "Product recommendations and guidance will be provided by the academy faculty.",
  "Practice mannequins and demonstration support will be available during selected sessions only.",
  "Certification will be provided upon successful course completion where applicable.",
  "Course fees are non-refundable once enrollment is confirmed.",
  "Limited seats available for each batch to ensure personalized learning experience.",
];

export function AcademyPreview() {
  useReveal();
  const [open, setOpen] = useState<number | null>(0);

  const consultHref = `${WHATSAPP}?text=${encodeURIComponent("Hi Nikita, I'd like to book an Academy Consultation.")}`;

  return (
    <section id="academy" className="relative bg-ivory text-onyx overflow-hidden">
      {/* Soft background image */}
      <div className="absolute inset-0 opacity-[0.06] pointer-events-none">
        <img src={academyBg} alt="" className="h-full w-full object-cover" />
      </div>

      <div className="container-luxe relative py-20 md:py-28">
        {/* Header */}
        <div className="reveal text-center max-w-3xl mx-auto">
          <p className="text-xs tracking-[0.35em] uppercase text-rosegold">The Academy</p>
          <h2 className="mt-4 font-serif text-4xl md:text-5xl lg:text-6xl leading-[1.05]">
            Nikks Makeup Academy
            <br />
            <span className="italic gradient-text">Professional Courses</span>
          </h2>
          <div className="hairline w-20 mt-6 mx-auto" />
          <p className="mt-5 text-onyx/70 leading-relaxed">
            Learn luxury makeup artistry, bridal beauty, hairstyling, saree draping, and beauty
            business skills through professional hands-on training designed for aspiring beauty artists.
          </p>
        </div>

        {/* Stats banner */}
        <div className="reveal mt-12 grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 max-w-4xl mx-auto">
          {stats.map((s) => (
            <div key={s.l} className="rounded-2xl bg-white/70 backdrop-blur border border-rosegold/20 p-4 text-center">
              <div className="text-rosegold flex justify-center">{s.icon}</div>
              <div className="font-serif text-2xl mt-1 text-onyx">{s.n}</div>
              <div className="text-[10px] uppercase tracking-[0.25em] text-onyx/60 mt-0.5">{s.l}</div>
            </div>
          ))}
        </div>

        {/* Course cards */}
        <div className="mt-14 grid gap-6 md:gap-8 md:grid-cols-2 lg:grid-cols-3">
          {courses.map((c, i) => <CourseCard key={c.title} c={c} i={i} />)}
        </div>

        {/* Important Academy Guidelines */}
        <div className="reveal mt-16 rounded-3xl border-2 border-rosegold/40 bg-gradient-to-br from-ivory to-rosegold/5 p-8 md:p-10 shadow-luxe">
          <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-6 border-b border-rosegold/30 pb-5">
            <span className="inline-flex items-center gap-2 self-start px-4 py-2 rounded-full bg-rosegold text-onyx text-[10px] tracking-[0.3em] uppercase font-medium">
              <ShieldAlert size={14} /> Important Notice
            </span>
            <h3 className="font-serif text-2xl md:text-3xl text-onyx">
              Important <span className="italic gradient-text">Academy Guidelines</span>
            </h3>
          </div>
          <ul className="mt-6 grid gap-3 md:grid-cols-2">
            {guidelines.map((g) => (
              <li
                key={g}
                className="group flex gap-3 rounded-2xl border border-rosegold/25 bg-white/60 backdrop-blur p-4 transition-all hover:border-rosegold/60 hover:shadow-glow hover:bg-white/80"
              >
                <Info size={16} className="text-rosegold shrink-0 mt-0.5" />
                <p className="text-sm text-onyx/80 leading-relaxed">{g}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* Certification banner */}
        <div className="reveal mt-16 rounded-3xl bg-onyx text-ivory p-8 md:p-12 grid md:grid-cols-[1fr_auto] gap-6 items-center">
          <div>
            <div className="inline-flex items-center gap-2 text-[10px] tracking-[0.3em] uppercase text-rosegold">
              <Award size={14} /> Certification
            </div>
            <h3 className="mt-3 font-serif text-3xl md:text-4xl">
              Industry-recognised certification
              <span className="italic gradient-text"> with every course.</span>
            </h3>
            <p className="mt-3 text-ivory/75 max-w-2xl leading-relaxed">
              Every graduate receives a Nikks Makeup Academy certificate, internship guidance,
              and lifelong access to our artist community.
            </p>
          </div>
          <a
            href={consultHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full gradient-rosegold text-onyx font-medium hover-lift shadow-glow whitespace-nowrap"
          >
            Book Academy Consultation
          </a>
        </div>

        {/* FAQ */}
        <div className="reveal mt-16 max-w-3xl mx-auto">
          <div className="text-center">
            <p className="text-xs tracking-[0.35em] uppercase text-rosegold">Admissions FAQ</p>
            <h3 className="mt-3 font-serif text-3xl md:text-4xl">Everything you'd like to know.</h3>
          </div>
          <div className="mt-8 divide-y divide-onyx/10 border-y border-onyx/10">
            {faqs.map((f, i) => (
              <button
                key={f.q}
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full text-left py-5 flex items-start gap-4"
              >
                <ChevronDown
                  size={18}
                  className={`text-rosegold mt-1 transition-transform ${open === i ? "rotate-180" : ""}`}
                />
                <div className="flex-1">
                  <div className="font-serif text-lg text-onyx">{f.q}</div>
                  {open === i && <p className="mt-2 text-sm text-onyx/70 leading-relaxed">{f.a}</p>}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
