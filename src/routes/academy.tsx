import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { MobileCta, FloatingWhatsapp } from "@/components/site/MobileCta";
import { AcademyPreview } from "@/components/site/AcademyPreview";
import { useReveal } from "@/hooks/use-reveal";
import { Award, Users, Sparkles, GraduationCap } from "lucide-react";
import studio from "@/assets/studio.jpg";

const ACADEMY_WA_NUM = "919773226503";
const ACADEMY_PHONE = "+919773226503";
const consultMsg = "Hi Nikks Makeover Academy Team, I'd like to book an Academy Consultation.";
const consultHref = `https://wa.me/${ACADEMY_WA_NUM}?text=${encodeURIComponent(consultMsg)}`;

export const Route = createFileRoute("/academy")({
  head: () => ({
    meta: [
      { title: "Best Makeup Academy in Thane · Nikks Makeover Academy" },
      {
        name: "description",
        content:
          "Best Makeup Academy in Thane offering Professional Makeup Course, Bridal Makeup Training, Hairstyling Classes & Makeup Artist Certification Course by Nikita Jain.",
      },
      {
        name: "keywords",
        content:
          "Best Makeup Academy in Thane, Professional Makeup Course, Bridal Makeup Training, Hairstyling Classes, Makeup Artist Certification Course",
      },
      { property: "og:title", content: "Nikks Makeover Academy · Thane" },
      {
        property: "og:description",
        content:
          "Luxury makeup, hairstyling, saree draping & beauty business courses by Nikita Jain. Hands-on training, certification, small batches.",
      },
    ],
  }),
  component: AcademyPage,
});

function AcademyPage() {
  useReveal();

  return (
    <div className="min-h-screen bg-onyx text-foreground">
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative pt-36 pb-20 md:pt-44 md:pb-24 overflow-hidden">
          <img src={studio} alt="" className="absolute inset-0 h-full w-full object-cover opacity-25" />
          <div className="absolute inset-0 bg-gradient-to-b from-onyx/80 via-onyx/90 to-onyx" />
          <div className="container-luxe relative text-center">
            <p className="text-xs tracking-[0.35em] uppercase text-rosegold">Nikks Makeover Academy</p>
            <h1 className="mt-4 font-serif text-5xl md:text-7xl leading-[1.05]">
              Build a career in <span className="italic gradient-text">luxury beauty.</span>
            </h1>
            <p className="mt-5 max-w-xl mx-auto text-foreground/80">
              Best makeup academy in Thane — professional makeup, bridal training, hairstyling
              classes & artist certification by Nikita Jain.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3">
              <a
                href={consultHref}
                target="_blank"
                rel="noreferrer"
                className="px-7 py-4 rounded-full gradient-rosegold text-onyx font-medium hover-lift shadow-glow"
              >
                Book Academy Consultation
              </a>
              <a href="#academy" className="px-7 py-4 rounded-full glass">
                View Courses
              </a>
            </div>

            <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
              {[
                { i: <Users size={18} />, n: "200+", l: "Students" },
                { i: <Award size={18} />, n: "100%", l: "Certified" },
                { i: <Sparkles size={18} />, n: "Hands-on", l: "Training" },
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

        {/* Full Academy section with all courses, guidelines, FAQ */}
        <AcademyPreview />
      </main>
      <Footer />
      <MobileCta phone={ACADEMY_PHONE} waNumber={ACADEMY_WA_NUM} message={consultMsg} />
      <FloatingWhatsapp waNumber={ACADEMY_WA_NUM} message={consultMsg} />
    </div>
  );
}
