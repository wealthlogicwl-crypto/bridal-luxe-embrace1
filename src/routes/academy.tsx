import { createFileRoute, Link } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { MobileCta, FloatingWhatsapp } from "@/components/site/MobileCta";
import { useReveal } from "@/hooks/use-reveal";
import { Check, ChevronDown, Award, Users, Sparkles, GraduationCap } from "lucide-react";
import { useState } from "react";
import studio from "@/assets/studio.jpg";
import products from "@/assets/products.jpg";

export const Route = createFileRoute("/academy")({
  head: () => ({
    meta: [
      { title: "Nikks Makeup Academy · Best Makeup Courses in Mumbai" },
      { name: "description", content: "Join Nikks Makeup Academy in Mumbai — professional bridal, airbrush, hairstyling and self-makeup courses with certification, kits and placement assistance." },
      { property: "og:title", content: "Nikks Makeup Academy · Mumbai" },
      { property: "og:description", content: "Premium makeup courses for aspiring artists & brides. Online and offline. Certification included." },
    ],
  }),
  component: AcademyPage,
});

const courses = [
  { name: "Professional Makeup Course", duration: "60 days", level: "Pro", price: "₹1,75,000", highlights: ["All looks", "Bridal modules", "Kit included"] },
  { name: "Bridal Masterclass", duration: "21 days", level: "Advanced", price: "₹95,000", highlights: ["HD + Airbrush", "Live brides", "Certification"] },
  { name: "Self Makeup Course", duration: "3 days", level: "Beginner", price: "₹18,000", highlights: ["Personal looks", "Skin & products", "Mini kit"] },
  { name: "Airbrush Training", duration: "7 days", level: "Specialised", price: "₹55,000", highlights: ["Machine training", "Practice heads", "Real models"] },
  { name: "Hairstyling Course", duration: "10 days", level: "Skill", price: "₹45,000", highlights: ["Bridal updos", "Open hair", "Practice mannequins"] },
  { name: "Beauty Business & Social Media", duration: "5 days", level: "Career", price: "₹25,000", highlights: ["Branding", "Reels & content", "Pricing your art"] },
];

const faqs = [
  { q: "Do you provide certification?", a: "Yes. All courses include a Nikks Makeup Academy certificate. Select courses also offer government-recognised certification." },
  { q: "Are batches small?", a: "Absolutely. We cap batches at 6 students to ensure personal attention and real bridal practice." },
  { q: "Do you help with placements?", a: "Yes — top students receive internship and freelancing assistance with the Nikks team and partner studios." },
  { q: "Are online classes available?", a: "Yes, our Self Makeup, Bridal Masterclass and Business courses are available online with lifetime access." },
];

function AcademyPage() {
  useReveal();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="min-h-screen bg-onyx text-foreground">
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative pt-36 pb-20 md:pt-48 md:pb-28 overflow-hidden">
          <img src={studio} alt="" className="absolute inset-0 h-full w-full object-cover opacity-25" />
          <div className="absolute inset-0 bg-gradient-to-b from-onyx/70 via-onyx/80 to-onyx" />
          <div className="container-luxe relative text-center">
            <p className="text-xs tracking-[0.35em] uppercase text-rosegold">Nikks Makeup Academy</p>
            <h1 className="mt-4 font-serif text-5xl md:text-7xl leading-[1.05]">
              Build a career in <span className="italic gradient-text">luxury beauty.</span>
            </h1>
            <p className="mt-5 max-w-xl mx-auto text-foreground/80">
              Online and at our Mumbai studio. Learn the craft, the business and the
              confidence — from one of India's most-loved bridal artists.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3">
              <Link to="/contact" className="px-7 py-4 rounded-full gradient-rosegold text-onyx font-medium hover-lift shadow-glow">
                Enroll Now
              </Link>
              <a href="#courses" className="px-7 py-4 rounded-full glass">View Courses</a>
            </div>

            <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
              {[
                { i: <Users size={18} />, n: "200+", l: "Students" },
                { i: <Award size={18} />, n: "100%", l: "Certified" },
                { i: <Sparkles size={18} />, n: "Pro Kit", l: "Included" },
                { i: <GraduationCap size={18} />, n: "Online", l: "& Offline" },
              ].map((s) => (
                <div key={s.l} className="glass rounded-2xl p-4">
                  <div className="text-rosegold flex justify-center">{s.i}</div>
                  <div className="font-serif text-2xl mt-1">{s.n}</div>
                  <div className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Courses */}
        <section id="courses" className="py-20 md:py-24 bg-ivory text-onyx">
          <div className="container-luxe">
            <div className="reveal text-center max-w-xl mx-auto">
              <p className="text-xs tracking-[0.35em] uppercase text-rosegold">Courses</p>
              <h2 className="mt-3 font-serif text-4xl md:text-5xl">Programs designed to launch you.</h2>
            </div>
            <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {courses.map((c, i) => (
                <article key={c.name} className="reveal hover-lift bg-white rounded-3xl p-7 border border-onyx/10" style={{ transitionDelay: `${i * 60}ms` }}>
                  <div className="flex items-center justify-between text-xs">
                    <span className="px-3 py-1 rounded-full bg-onyx text-ivory tracking-[0.2em] uppercase">{c.level}</span>
                    <span className="text-onyx/60">{c.duration}</span>
                  </div>
                  <h3 className="mt-5 font-serif text-2xl">{c.name}</h3>
                  <ul className="mt-4 space-y-2">
                    {c.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2 text-sm text-onyx/75">
                        <Check size={16} className="text-rosegold mt-0.5 shrink-0" />{h}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 pt-5 border-t border-onyx/10 flex items-center justify-between">
                    <div>
                      <div className="text-[10px] uppercase tracking-[0.25em] text-onyx/50">Investment</div>
                      <div className="font-serif text-2xl text-rosegold">{c.price}</div>
                    </div>
                    <Link to="/contact" className="px-5 py-2.5 rounded-full bg-onyx text-ivory text-sm">Enroll</Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Kit & FAQ */}
        <section className="py-20 md:py-28">
          <div className="container-luxe grid md:grid-cols-2 gap-12 md:gap-20 items-start">
            <div className="reveal">
              <div className="rounded-3xl overflow-hidden shadow-luxe">
                <img src={products} alt="Academy kit" className="w-full" loading="lazy" />
              </div>
              <p className="mt-5 text-sm text-muted-foreground italic font-serif">
                Every full-time student receives a curated luxury starter kit.
              </p>
            </div>
            <div>
              <p className="text-xs tracking-[0.35em] uppercase text-rosegold">Frequently Asked</p>
              <h2 className="mt-3 font-serif text-3xl md:text-4xl">Everything you'd like to know.</h2>
              <div className="mt-8 divide-y divide-border border-y border-border">
                {faqs.map((f, i) => (
                  <button
                    key={f.q}
                    onClick={() => setOpen(open === i ? null : i)}
                    className="w-full text-left py-5 flex items-start gap-4"
                  >
                    <ChevronDown size={18} className={`text-rosegold mt-1 transition-transform ${open === i ? "rotate-180" : ""}`} />
                    <div className="flex-1">
                      <div className="font-serif text-lg">{f.q}</div>
                      {open === i && <p className="mt-2 text-sm text-foreground/70 leading-relaxed">{f.a}</p>}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <MobileCta />
      <FloatingWhatsapp />
    </div>
  );
}
