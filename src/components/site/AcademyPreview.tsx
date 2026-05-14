import { Check, GraduationCap, Sparkles, Crown, Scissors, TrendingUp, Award, Users, Star, ChevronDown, Info, ShieldAlert, Phone, MessageCircle, Heart, Flame, Camera, Briefcase } from "lucide-react";
import { useReveal } from "@/hooks/use-reveal";
import { useState } from "react";
import academyBg from "@/assets/bride-team.jpg";
import showcase1 from "@/assets/bride-pink.jpg";
import showcase2 from "@/assets/bride-rosegold.jpg";
import showcase3 from "@/assets/bride-ivory.jpg";
import showcase4 from "@/assets/bride-red-couture.jpg";
import showcase5 from "@/assets/bride-orange.jpg";
import showcase6 from "@/assets/bride-red-traditional.jpg";

const WHATSAPP = "https://wa.me/919773226503";
const PHONE = "+919773226503";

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
  seats?: "limited";
};

const courses: Course[] = [
  {
    tag: "Pro",
    duration: "30 Days",
    title: "Professional Makeup, Hairstyle & Saree Draping Course",
    price: "₹50,000",
    icon: <Crown size={14} className="text-rosegold" />,
    highlight: true,
    seats: "limited",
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
    seats: "limited",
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

const microCopy = [
  { icon: <Heart size={16} />, t: "Build Your Dream Beauty Career" },
  { icon: <Crown size={16} />, t: "Learn From Industry Professionals" },
  { icon: <Sparkles size={16} />, t: "Hands-On Professional Training" },
  { icon: <Star size={16} />, t: "Trusted by 200+ Students" },
];

const transformations = [
  { src: showcase1, label: "Pink Couture" },
  { src: showcase2, label: "Rose Gold" },
  { src: showcase3, label: "Ivory Romance" },
  { src: showcase4, label: "Crimson Editorial" },
  { src: showcase5, label: "Saffron Glow" },
  { src: showcase6, label: "Royal Red" },
];

const trustPillars = [
  { icon: <Award size={20} />, t: "Student Certificates", d: "Industry-recognised certification handed to every graduate." },
  { icon: <Camera size={20} />, t: "Behind-the-Scenes Training", d: "Live demos, real models and editorial-grade studio sessions." },
  { icon: <Heart size={20} />, t: "Student Success Stories", d: "Alumni now working with brides, studios and editorial shoots." },
  { icon: <Briefcase size={20} />, t: "Career & Freelance Guidance", d: "Placement support, freelancing playbook & artist community." },
];

const faqs = [
  { q: "Do I need prior makeup experience?", a: "No prior experience is required for our Beginner and Self Makeup courses. Advanced courses welcome students of all levels — we adapt to your pace." },
  { q: "Do you provide certification?", a: "Yes — every student receives a Nikks Makeup Academy certificate on successful completion, recognised by industry studios and salons." },
  { q: "Are batches small and personalised?", a: "Absolutely. Batches are kept intentionally small so every student gets one-on-one mentorship and live practice with real models." },
  { q: "Do you offer placement assistance?", a: "Top students receive internship and freelancing assistance with the Nikks team and our partner studios across Mumbai." },
  { q: "Can I pay in installments?", a: "Yes, flexible payment plans are available for the 30-day Professional Course. Reach out on WhatsApp to discuss." },
];

const guidelines = [
  "Professional Makeup Kits are NOT included in any course.",
  "Students are required to bring their own makeup products, brushes, tools, and practice materials for training sessions.",
  "Product recommendations and guidance will be provided by the academy faculty.",
  "Practice mannequins and demonstration support will be available during selected sessions only.",
  "Certification will be provided upon successful course completion where applicable.",
  "Course fees are non-refundable once enrollment is confirmed.",
  "Limited seats available for each batch to ensure personalized learning experience.",
];

function CourseCard({ c, i }: { c: Course; i: number }) {
  const enrolHref = `${WHATSAPP}?text=${encodeURIComponent(`Hi Nikita, I'd like to enroll in: ${c.title} (${c.price})`)}`;
  return (
    <article
      className="reveal group relative overflow-hidden rounded-3xl glass-light border border-rosegold/20 transition-all duration-500 hover:-translate-y-2 hover:border-rosegold/60 hover:shadow-[0_30px_60px_-20px_color-mix(in_oklab,var(--rosegold)_45%,transparent)] flex flex-col p-7 md:p-8"
      style={{ transitionDelay: `${i * 70}ms` }}
    >
      {/* Soft gold glow on hover */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
        style={{
          background:
            "radial-gradient(circle at 30% 0%, color-mix(in oklab, var(--rosegold) 18%, transparent), transparent 60%)",
        }}
      />
      {/* Floating gold accents */}
      <span aria-hidden className="absolute -top-2 -right-2 size-3 rounded-full bg-rosegold/70 blur-[2px] animate-float" />
      <span aria-hidden className="absolute bottom-6 -left-1 size-2 rounded-full bg-rosegold/50 blur-[1px] animate-float" style={{ animationDelay: "1.6s" }} />

      {c.highlight && (
        <div className="absolute top-0 right-0 bg-rosegold text-onyx text-[10px] tracking-[0.25em] uppercase px-4 py-1.5 rounded-bl-2xl font-medium z-10">
          Most Loved
        </div>
      )}

      <div className="relative flex items-center gap-3 flex-wrap">
        <span className="inline-flex items-center gap-1.5 text-[10px] tracking-[0.25em] uppercase bg-onyx text-ivory px-3 py-1.5 rounded-full">
          {c.icon} {c.tag}
        </span>
        <span className="text-[10px] tracking-[0.25em] uppercase text-onyx/60">{c.duration}</span>
        {c.seats === "limited" && (
          <span className="inline-flex items-center gap-1 text-[10px] tracking-[0.2em] uppercase px-2.5 py-1 rounded-full border border-rosegold/60 text-rosegold bg-rosegold/10">
            <Flame size={11} /> Limited Seats
          </span>
        )}
      </div>

      <h3 className="relative mt-5 font-serif text-2xl md:text-[1.65rem] leading-tight text-onyx">{c.title}</h3>

      <div className="relative mt-4 flex items-end justify-between border-b border-onyx/10 pb-4">
        <div>
          <div className="text-[10px] uppercase tracking-[0.3em] text-onyx/50">Investment</div>
          <div className="font-serif text-3xl text-rosegold mt-1">{c.price}</div>
        </div>
      </div>

      <p className="relative mt-5 text-sm text-onyx/70 leading-relaxed italic">{c.description}</p>

      <div className="relative mt-5">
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
        className="relative mt-7 inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full gradient-rosegold text-onyx font-medium hover-lift shadow-glow"
      >
        {c.cta}
      </a>

      {/* Per-course disclaimer */}
      <div className="relative mt-5 pt-4 border-t border-rosegold/25">
        <p className="flex gap-2 text-[11px] leading-relaxed text-rosegold/90 italic">
          <Info size={13} className="shrink-0 mt-0.5 text-rosegold" />
          Professional makeup kit, brushes, and products are not included in the course fees. Students are required to bring their own products and practice materials.
        </p>
      </div>
    </article>
  );
}

function ConsultationForm() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", course: "", message: "" });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hi Nikita, I'd like to book a Free Career Consultation.%0A%0AName: ${form.name}%0APhone: ${form.phone}%0ACourse: ${form.course}%0AMessage: ${form.message}`;
    window.open(`${WHATSAPP}?text=${text}`, "_blank");
    setSubmitted(true);
  };

  return (
    <form onSubmit={onSubmit} className="grid gap-3">
      <input
        required
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        placeholder="Your name"
        className="w-full rounded-2xl border border-rosegold/30 bg-white/80 px-4 py-3 text-sm text-onyx placeholder:text-onyx/40 focus:outline-none focus:border-rosegold focus:ring-2 focus:ring-rosegold/20"
      />
      <input
        required
        type="tel"
        value={form.phone}
        onChange={(e) => setForm({ ...form, phone: e.target.value })}
        placeholder="Phone / WhatsApp"
        className="w-full rounded-2xl border border-rosegold/30 bg-white/80 px-4 py-3 text-sm text-onyx placeholder:text-onyx/40 focus:outline-none focus:border-rosegold focus:ring-2 focus:ring-rosegold/20"
      />
      <select
        value={form.course}
        onChange={(e) => setForm({ ...form, course: e.target.value })}
        className="w-full rounded-2xl border border-rosegold/30 bg-white/80 px-4 py-3 text-sm text-onyx focus:outline-none focus:border-rosegold focus:ring-2 focus:ring-rosegold/20"
      >
        <option value="">Course of interest (optional)</option>
        {courses.map((c) => (
          <option key={c.title} value={c.title}>{c.title}</option>
        ))}
      </select>
      <textarea
        rows={3}
        value={form.message}
        onChange={(e) => setForm({ ...form, message: e.target.value })}
        placeholder="Tell us about your goals…"
        className="w-full rounded-2xl border border-rosegold/30 bg-white/80 px-4 py-3 text-sm text-onyx placeholder:text-onyx/40 focus:outline-none focus:border-rosegold focus:ring-2 focus:ring-rosegold/20"
      />
      <button
        type="submit"
        className="mt-1 inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full gradient-rosegold text-onyx font-medium hover-lift shadow-glow"
      >
        {submitted ? "Sent — opening WhatsApp" : "Request Free Consultation"}
      </button>
    </form>
  );
}

export function AcademyPreview() {
  useReveal();
  const [open, setOpen] = useState<number | null>(0);

  const consultHref = `${WHATSAPP}?text=${encodeURIComponent("Hi Nikita, I'd like to book a Free Career Consultation for the Academy.")}`;

  return (
    <section id="academy" className="relative bg-ivory text-onyx overflow-hidden">
      {/* Soft background image */}
      <div className="absolute inset-0 opacity-[0.06] pointer-events-none">
        <img src={academyBg} alt="" className="h-full w-full object-cover" />
      </div>
      {/* Floating gold accent dots */}
      <span aria-hidden className="absolute top-32 left-8 size-2.5 rounded-full bg-rosegold/50 blur-[2px] animate-float pointer-events-none" />
      <span aria-hidden className="absolute top-1/3 right-10 size-2 rounded-full bg-rosegold/40 blur-[1.5px] animate-float pointer-events-none" style={{ animationDelay: "2s" }} />
      <span aria-hidden className="absolute bottom-40 left-1/4 size-3 rounded-full bg-rosegold/40 blur-[2px] animate-float pointer-events-none" style={{ animationDelay: "3.5s" }} />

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

        {/* Luxury micro-copy strip */}
        <div className="reveal mt-8 flex flex-wrap items-center justify-center gap-2 md:gap-3">
          {microCopy.map((m) => (
            <span
              key={m.t}
              className="inline-flex items-center gap-2 rounded-full border border-rosegold/30 bg-white/60 backdrop-blur px-4 py-2 text-[11px] md:text-xs tracking-[0.15em] uppercase text-onyx/75"
            >
              <span className="text-rosegold">{m.icon}</span>
              {m.t}
            </span>
          ))}
        </div>

        {/* Course cards */}
        <div className="mt-14 grid gap-6 md:gap-8 md:grid-cols-2 lg:grid-cols-3">
          {courses.map((c, i) => <CourseCard key={c.title} c={c} i={i} />)}
        </div>

        {/* Cinematic transformation showcase */}
        <div className="reveal mt-20 md:mt-24">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs tracking-[0.35em] uppercase text-rosegold">Student Transformations</p>
            <h3 className="mt-3 font-serif text-3xl md:text-4xl">
              Cinematic <span className="italic gradient-text">before & after</span> bridal artistry.
            </h3>
            <p className="mt-3 text-onyx/65 text-sm md:text-base">
              Real student work — soft lighting, editorial finish, hand-crafted under live mentorship.
            </p>
          </div>
          <div className="mt-10 -mx-4 md:mx-0 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-4">
            <div className="flex gap-4 md:gap-5 px-4 md:px-0 md:grid md:grid-cols-3 md:gap-6">
              {transformations.map((t, i) => (
                <figure
                  key={t.label}
                  className="reveal snap-center shrink-0 w-[78%] sm:w-[55%] md:w-auto relative aspect-[3/4] overflow-hidden rounded-3xl group shadow-luxe"
                  style={{ transitionDelay: `${i * 80}ms` }}
                >
                  <img
                    src={t.src}
                    alt={`Student transformation — ${t.label}`}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-[1.6s] group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-onyx/80 via-onyx/10 to-transparent" />
                  <figcaption className="absolute left-4 right-4 bottom-4 text-ivory">
                    <div className="text-[10px] tracking-[0.3em] uppercase text-rosegold">By Student</div>
                    <div className="font-serif text-xl mt-0.5">{t.label}</div>
                  </figcaption>
                  <span aria-hidden className="absolute top-3 right-3 text-[10px] tracking-[0.25em] uppercase glass px-3 py-1 rounded-full text-ivory">After</span>
                </figure>
              ))}
            </div>
          </div>
        </div>

        {/* Trust pillars */}
        <div className="reveal mt-20 grid gap-4 md:gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {trustPillars.map((p, i) => (
            <div
              key={p.t}
              className="group rounded-3xl border border-rosegold/25 bg-white/70 backdrop-blur p-6 transition-all hover:-translate-y-1 hover:border-rosegold/60 hover:shadow-glow"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <div className="inline-flex items-center justify-center size-11 rounded-full bg-rosegold/15 text-rosegold">{p.icon}</div>
              <div className="mt-4 font-serif text-lg text-onyx">{p.t}</div>
              <p className="mt-1.5 text-sm text-onyx/65 leading-relaxed">{p.d}</p>
            </div>
          ))}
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

        {/* Free Career Consultation */}
        <div className="reveal mt-16 rounded-[2rem] overflow-hidden bg-onyx text-ivory shadow-luxe">
          <div className="grid md:grid-cols-2">
            <div className="relative p-8 md:p-12">
              <span aria-hidden className="absolute top-6 right-6 size-2.5 rounded-full bg-rosegold/70 blur-[2px] animate-float" />
              <div className="inline-flex items-center gap-2 text-[10px] tracking-[0.3em] uppercase text-rosegold">
                <Sparkles size={14} /> Free Consultation
              </div>
              <h3 className="mt-3 font-serif text-3xl md:text-4xl leading-[1.1]">
                Book Your Free
                <br />
                <span className="italic gradient-text">Career Consultation.</span>
              </h3>
              <p className="mt-4 text-ivory/70 leading-relaxed max-w-md">
                Speak directly with our academy team about the right course for your goals,
                batch availability, payment plans and placement support.
              </p>

              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <a
                  href={consultHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#25D366] text-white font-medium hover-lift"
                >
                  <MessageCircle size={18} /> WhatsApp Now
                </a>
                <a
                  href={`tel:${PHONE}`}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full gradient-rosegold text-onyx font-medium hover-lift shadow-glow"
                >
                  <Phone size={18} /> Call {PHONE}
                </a>
              </div>

              <p className="mt-6 text-[11px] tracking-[0.2em] uppercase text-rosegold/80">
                No obligation · Personalised guidance · Limited slots weekly
              </p>
            </div>

            <div className="bg-ivory text-onyx p-8 md:p-12">
              <div className="text-[10px] tracking-[0.3em] uppercase text-rosegold">Inquiry Form</div>
              <h4 className="mt-2 font-serif text-2xl md:text-3xl">Tell us about your beauty journey.</h4>
              <div className="mt-5">
                <ConsultationForm />
              </div>
            </div>
          </div>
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
