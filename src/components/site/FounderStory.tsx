import { useReveal } from "@/hooks/use-reveal";
import { Sparkles, Instagram } from "lucide-react";
import portrait from "@/assets/nikita-portrait.jpg";

export function FounderStory() {
  useReveal();

  const stats = [
    { n: "8+", l: "Years Experience" },
    { n: "1000+", l: "Brides Styled" },
    { n: "200+", l: "Students Trained" },
    { n: "★", l: "Celebrity Makeup Artist" },
  ];

  const celebs = [
    "Urvashi Rautela",
    "Sonali Sehgal",
    "Tridha Choudhury",
    "Isha Malviya",
    "Debina Bonnerjee",
  ];

  return (
    <section id="story" className="relative bg-ivory text-onyx overflow-hidden">
      <div className="pointer-events-none absolute -top-32 -right-32 size-[480px] rounded-full opacity-30 blur-3xl"
           style={{ background: "var(--gradient-rosegold)" }} />

      <div className="container-luxe py-20 md:py-28 relative">
        <div className="grid md:grid-cols-12 gap-12 md:gap-16 items-start">
          {/* Portrait */}
          <div className="reveal md:col-span-5 md:sticky md:top-28 relative">
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-luxe">
              <img
                src={portrait}
                alt="Nikita Jain — Founder, Nikksmakeupartist"
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-onyx/70 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-ivory">
                <div className="text-[10px] uppercase tracking-[0.35em] text-rosegold">Founder · Lead Artist</div>
                <div className="font-serif text-3xl mt-1">Nikita Jain</div>
                <div className="text-xs text-ivory/80 mt-1">MUA · Thane · Mumbai</div>
              </div>
            </div>

            <div className="absolute -bottom-6 -right-4 md:-right-8 glass-light rounded-2xl p-4 max-w-[210px] hidden sm:block">
              <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] text-rosegold">
                <Instagram size={12} /> @nikksmakeupartist
              </div>
              <p className="font-serif italic text-base mt-2 leading-snug text-onyx">
                "Makeup is not about changing you — it's about revealing you."
              </p>
            </div>
          </div>

          {/* Story */}
          <div className="reveal md:col-span-7">
            <p className="text-xs tracking-[0.35em] uppercase text-rosegold">Meet The Artist</p>
            <h2 className="mt-4 font-serif text-4xl md:text-5xl lg:text-6xl leading-[1.05]">
              The Story Behind <span className="italic gradient-text">Nikksmakeupartist</span>
              <Sparkles className="inline-block ml-2 text-rosegold" size={28} />
            </h2>
            <div className="hairline w-20 mt-6" />

            <div className="mt-6 space-y-5 text-onyx/80 leading-relaxed">
              <p>
                Every dream begins with a small moment of inspiration — and mine
                began during my sister's wedding. Watching her bridal
                transformation come to life fascinated me deeply. The beauty,
                confidence, and happiness a makeover could create sparked my
                curiosity and passion for makeup artistry.
              </p>
              <p>
                That one experience inspired me to learn makeup professionally
                and build my expertise in creating soft, classy, elegant, and
                natural makeovers — beauty that feels timeless and graceful.
                What started as curiosity soon turned into a beautiful journey
                filled with passion, creativity, and dedication.
              </p>
              <p>
                Over the past <span className="text-rosegold font-medium">8+ years</span>, I have
                proudly dolled up <span className="text-rosegold font-medium">1000+ brides</span>,
                helping them feel confident, radiant, and beautiful on the most
                special day of their lives.
              </p>

              <div className="glass-light rounded-2xl p-5 not-italic">
                <p className="text-xs uppercase tracking-[0.3em] text-rosegold">Celebrity Clientele</p>
                <p className="mt-3 text-sm text-onyx/75">
                  My artistry has opened doors to working with renowned Bollywood
                  celebrities for professional shoots, including:
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {celebs.map((c) => (
                    <span key={c} className="text-xs px-3 py-1 rounded-full bg-onyx text-ivory">
                      {c}
                    </span>
                  ))}
                  <span className="text-xs px-3 py-1 rounded-full border border-onyx/20 text-onyx/70">
                    & many more
                  </span>
                </div>
              </div>

              <p>
                With years of experience and love from my clients, I established
                my own space — <em className="font-serif text-onyx">Nikksmakeupartist Studio
                & Nikksmakeupacademy</em> at Solus, Hiranandani Estate, Thane West.
              </p>
              <p>
                Through <em className="font-serif text-onyx">Nikksmakeupacademy</em>, I have
                trained and mentored <span className="text-rosegold font-medium">200+ aspiring
                students</span> to build successful careers as professional makeup
                artists, hairstylists, and drape artists. Alongside this, I've
                conducted <span className="text-rosegold font-medium">1000+ personal grooming
                sessions</span>, helping women discover confidence, elegance, and
                the power of self-presentation.
              </p>
              <p className="font-serif italic text-onyx text-lg">
                Today, Nikksmakeupartist is not just a brand — it is a journey of
                passion, empowerment, beauty, and dreams turned into reality.
              </p>
            </div>

            {/* Stats */}
            <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4">
              {stats.map((s) => (
                <div key={s.l} className="glass-light rounded-2xl p-5 text-center">
                  <div className="font-serif text-3xl md:text-4xl text-rosegold">{s.n}</div>
                  <div className="text-[10px] uppercase tracking-[0.2em] text-onyx/60 mt-2">{s.l}</div>
                </div>
              ))}
            </div>

            <div className="mt-10 flex items-center gap-4">
              <div className="font-serif italic text-3xl text-rosegold">Nikita</div>
              <div className="text-xs uppercase tracking-[0.3em] text-onyx/60">
                Founder & Lead Artist
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
