import { useReveal } from "@/hooks/use-reveal";
import studio from "@/assets/studio.jpg";

export function About() {
  useReveal();
  const stats = [
    { n: "500+", l: "Brides Beautified" },
    { n: "12+", l: "Years of Artistry" },
    { n: "30+", l: "Cities & Destinations" },
    { n: "200+", l: "Students Trained" },
  ];

  return (
    <section className="relative bg-ivory text-onyx">
      <div className="container-luxe py-20 md:py-28">
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          <div className="reveal">
            <p className="text-xs tracking-[0.35em] uppercase text-rosegold">The Atelier</p>
            <h2 className="mt-4 font-serif text-4xl md:text-5xl leading-tight">
              Beauty as a quiet art,
              <span className="italic"> told through every brushstroke.</span>
            </h2>
            <div className="hairline w-20 mt-6" />
            <p className="mt-6 text-onyx/75 leading-relaxed">
              Founded by <span className="font-medium">Nikita</span>, Nikksmakeupartist
              is an intimate luxury studio devoted to the modern Indian bride.
              Every look begins with a conversation — your story, your skin, your
              vision — and ends with makeup that feels like you, only more so.
            </p>
            <p className="mt-4 text-onyx/75 leading-relaxed">
              From HD and airbrush bridal couture to a celebrated academy nurturing
              the next generation of artists, we hold one promise close: detail,
              calm, and care, in equal measure.
            </p>

            <div className="mt-10 grid grid-cols-2 gap-6">
              {stats.map((s) => (
                <div key={s.l}>
                  <div className="font-serif text-3xl md:text-4xl text-rosegold">{s.n}</div>
                  <div className="text-xs uppercase tracking-[0.2em] text-onyx/60 mt-1">{s.l}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="reveal relative">
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-luxe">
              <img src={studio} alt="Luxury makeup studio" className="h-full w-full object-cover" loading="lazy" />
            </div>
            <div className="absolute -bottom-6 -left-6 hidden md:block glass-light rounded-2xl p-5 max-w-[220px]">
              <p className="font-serif text-lg leading-snug text-onyx">"Calm, precise, unforgettable."</p>
              <p className="text-xs text-onyx/60 mt-2">— Riya, Mumbai bride</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
