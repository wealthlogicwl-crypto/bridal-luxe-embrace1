import { Star, Quote } from "lucide-react";
import { useReveal } from "@/hooks/use-reveal";

const reviews = [
  {
    name: "Aanya S.",
    role: "Mumbai Bride",
    text: "The makeup lasted from morning haldi to midnight reception — flawless. Nikita made me feel like the most beautiful version of myself.",
  },
  {
    name: "Priya R.",
    role: "NRI Bride · London",
    text: "Customised perfectly for every event of my destination wedding in Udaipur. Calm, professional and absolutely luxurious experience.",
  },
  {
    name: "Sneha K.",
    role: "Academy Student",
    text: "The course gave me real bridal confidence and a freelance career. The mentorship is what truly sets Nikks Academy apart.",
  },
  {
    name: "Meera D.",
    role: "Reception Bride",
    text: "Everyone complimented the look. Premium products, soft brushes, and a calming room — every detail felt thought through.",
  },
];

export function Testimonials() {
  useReveal();
  return (
    <section className="bg-charcoal">
      <div className="container-luxe py-20 md:py-28">
        <div className="reveal text-center max-w-xl mx-auto">
          <p className="text-xs tracking-[0.35em] uppercase text-rosegold">Loved By Brides</p>
          <h2 className="mt-3 font-serif text-4xl md:text-5xl">Five star, every single time.</h2>
          <div className="mt-4 flex justify-center gap-1 text-rosegold">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={18} className="fill-rosegold" />
            ))}
          </div>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {reviews.map((r, i) => (
            <figure
              key={r.name}
              className="reveal glass rounded-3xl p-7 flex flex-col gap-4 hover-lift"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <Quote size={24} className="text-rosegold/70" />
              <blockquote className="text-foreground/85 leading-relaxed text-[15px] font-serif italic">
                "{r.text}"
              </blockquote>
              <figcaption className="mt-auto pt-4 border-t border-border">
                <div className="font-medium">{r.name}</div>
                <div className="text-xs text-muted-foreground">{r.role}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
