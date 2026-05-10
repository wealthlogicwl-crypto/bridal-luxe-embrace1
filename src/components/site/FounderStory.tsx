import { useReveal } from "@/hooks/use-reveal";
import { Sparkles, Heart, Award, Instagram } from "lucide-react";
import portrait from "@/assets/nikita-portrait.jpg";

export function FounderStory() {
  useReveal();

  const values = [
    { icon: <Heart size={16} />, title: "Personal", text: "Every look begins with your story, never a template." },
    { icon: <Sparkles size={16} />, title: "Precise", text: "Couture-level detail — every lash, every contour, intentional." },
    { icon: <Award size={16} />, title: "Trusted", text: "12+ years and 500+ brides who say it felt like family." },
  ];

  return (
    <section id="story" className="relative bg-onyx overflow-hidden">
      {/* Decorative gradient halo */}
      <div className="pointer-events-none absolute -top-32 -right-32 size-[480px] rounded-full opacity-20 blur-3xl"
           style={{ background: "var(--gradient-rosegold)" }} />

      <div className="container-luxe py-20 md:py-28 relative">
        <div className="grid md:grid-cols-12 gap-12 md:gap-16 items-center">
          {/* Portrait */}
          <div className="reveal md:col-span-5 relative">
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-luxe">
              <img
                src={portrait}
                alt="Nikita Jain — Founder & Lead Makeup Artist"
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-onyx/70 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5">
                <div className="text-[10px] uppercase tracking-[0.35em] text-rosegold">Founder · Lead Artist</div>
                <div className="font-serif text-3xl mt-1">Nikita Jain</div>
                <div className="text-xs text-foreground/70 mt-1">MUA · Mumbai</div>
              </div>
            </div>

            {/* Floating signature card */}
            <div className="absolute -bottom-6 -right-4 md:-right-8 glass rounded-2xl p-4 max-w-[200px] hidden sm:block">
              <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] text-rosegold">
                <Instagram size={12} /> @nikksmakeupartist
              </div>
              <p className="font-serif italic text-base mt-2 leading-snug">
                "Beauty, gently — never louder than the bride wearing it."
              </p>
            </div>
          </div>

          {/* Story */}
          <div className="reveal md:col-span-7">
            <p className="text-xs tracking-[0.35em] uppercase text-rosegold">Meet The Artist</p>
            <h2 className="mt-4 font-serif text-4xl md:text-5xl lg:text-6xl leading-[1.05]">
              The story behind <span className="italic gradient-text">Nikks.</span>
            </h2>
            <div className="hairline w-20 mt-6" />

            <div className="mt-6 space-y-5 text-foreground/80 leading-relaxed">
              <p>
                I'm <span className="text-rosegold font-medium">Nikita Jain</span> —
                a Mumbai-based bridal makeup artist with a quiet obsession for
                detail and a lifelong love affair with Indian bridal beauty.
                What started as a teenage curiosity with my mother's vanity
                grew, over a decade, into <em className="font-serif text-foreground">Nikks Makeup Artist</em> —
                an intimate luxury studio devoted to one belief: that every
                bride deserves to feel unmistakably herself on her biggest day.
              </p>
              <p>
                I trained across HD, airbrush and editorial techniques in India
                and abroad, then spent years assisting on weddings, fashion
                shoots and celebrity sets — quietly building the calm,
                precise, deeply personal approach that defines my work today.
              </p>
              <p>
                Beyond the chair, I founded the <em className="font-serif text-foreground">Nikks Makeup
                Academy</em> to mentor the next generation of artists — because
                the craft I love deserves to be passed on with the same care it
                was taught to me.
              </p>
            </div>

            {/* Values */}
            <div className="mt-10 grid sm:grid-cols-3 gap-4">
              {values.map((v) => (
                <div key={v.title} className="glass rounded-2xl p-5">
                  <div className="size-9 rounded-full bg-rosegold/15 text-rosegold flex items-center justify-center">
                    {v.icon}
                  </div>
                  <div className="mt-3 font-serif text-lg">{v.title}</div>
                  <p className="text-xs text-foreground/70 leading-relaxed mt-1">{v.text}</p>
                </div>
              ))}
            </div>

            {/* Signature */}
            <div className="mt-10 flex items-center gap-4">
              <div className="font-serif italic text-3xl text-rosegold" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                Nikita
              </div>
              <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
                Founder & Lead Artist
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
