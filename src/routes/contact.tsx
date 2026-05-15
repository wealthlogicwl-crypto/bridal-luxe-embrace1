import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { MobileCta, FloatingWhatsapp } from "@/components/site/MobileCta";
import { Phone, Mail, MapPin, MessageCircle, Instagram, Youtube, Clock } from "lucide-react";
import { useState } from "react";
import { z } from "zod";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Book a Bridal Consultation · Nikksmakeupartist Mumbai" },
      { name: "description", content: "Reserve your bridal date or enquire about our makeup academy. WhatsApp, call or send us your inquiry — we respond within hours." },
      { property: "og:title", content: "Contact & Book · Nikksmakeupartist" },
      { property: "og:description", content: "Mumbai's luxury bridal makeup studio — bookings open for brides and academy students." },
    ],
  }),
  component: ContactPage,
});

const schema = z.object({
  name: z.string().trim().min(2, "Please share your name").max(80),
  phone: z.string().trim().min(7, "Add a contact number").max(20),
  email: z.string().trim().email("Enter a valid email").max(120).or(z.literal("")),
  type: z.enum(["bridal", "academy", "other"]),
  date: z.string().max(40).optional(),
  message: z.string().trim().max(800).optional(),
});

function ContactPage() {
  const [status, setStatus] = useState<null | "ok" | "err">(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = Object.fromEntries(fd.entries());
    const parsed = schema.safeParse(data);
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      parsed.error.issues.forEach((i) => (errs[String(i.path[0])] = i.message));
      setErrors(errs);
      setStatus("err");
      return;
    }
    setErrors({});
    const text = `Hi Team Nikksmakeupartist, I'd like to enquire.%0A%0AName: ${encodeURIComponent(parsed.data.name)}%0APhone: ${encodeURIComponent(parsed.data.phone)}%0AInterest: ${parsed.data.type}%0AEvent date: ${encodeURIComponent(parsed.data.date ?? "")}%0AMessage: ${encodeURIComponent(parsed.data.message ?? "")}`;
    window.open(`https://wa.me/917710002234?text=${text}`, "_blank");
    setStatus("ok");
    e.currentTarget.reset();
  }

  return (
    <div className="min-h-screen bg-onyx text-foreground">
      <Navbar />
      <main>
        <section className="pt-36 pb-12 md:pt-44 md:pb-16">
          <div className="container-luxe text-center max-w-2xl mx-auto">
            <p className="text-xs tracking-[0.35em] uppercase text-rosegold">Get In Touch</p>
            <h1 className="mt-4 font-serif text-5xl md:text-7xl leading-[1.05]">
              Let's plan your <span className="italic gradient-text">moment.</span>
            </h1>
            <p className="mt-5 text-foreground/75">
              Share a few details and we'll respond within hours — usually faster on WhatsApp.
            </p>
          </div>
        </section>

        <section className="pb-24">
          <div className="container-luxe grid gap-10 lg:grid-cols-[1.4fr_1fr]">
            {/* Form */}
            <form onSubmit={onSubmit} className="glass rounded-3xl p-6 md:p-10 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Your Name" name="name" error={errors.name} placeholder="Aanya Kapoor" />
                <Field label="Phone / WhatsApp" name="phone" error={errors.phone} placeholder="+91 99999 99999" />
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Email (optional)" name="email" type="email" error={errors.email} placeholder="you@example.com" />
                <div>
                  <label className="block text-xs uppercase tracking-[0.25em] text-muted-foreground mb-2">I'm interested in</label>
                  <select name="type" defaultValue="bridal" className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-rosegold/60">
                    <option value="bridal">Bridal Booking</option>
                    <option value="academy">Academy Course</option>
                    <option value="other">Other / Editorial</option>
                  </select>
                </div>
              </div>
              <Field label="Event / Start Date" name="date" placeholder="e.g. 14 Feb 2026" />
              <div>
                <label className="block text-xs uppercase tracking-[0.25em] text-muted-foreground mb-2">Tell us a little more</label>
                <textarea name="message" rows={4} placeholder="Events, location, look inspiration…" className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-rosegold/60" />
              </div>
              <button type="submit" className="w-full px-7 py-4 rounded-full gradient-rosegold text-onyx font-medium hover-lift shadow-glow">
                Send Inquiry via WhatsApp
              </button>
              {status === "ok" && <p className="text-sm text-rosegold">Opening WhatsApp — see you there!</p>}
              {status === "err" && <p className="text-sm text-destructive">Please fix the highlighted fields.</p>}
            </form>

            {/* Info */}
            <aside className="space-y-5">
              <a href="https://wa.me/917710002234" target="_blank" rel="noreferrer" className="glass rounded-2xl p-5 flex items-center gap-4 hover-lift">
                <span className="size-12 rounded-full bg-[#25D366]/20 text-[#25D366] flex items-center justify-center"><MessageCircle /></span>
                <div>
                  <div className="text-xs uppercase tracking-[0.25em] text-muted-foreground">Fastest reply</div>
                  <div className="font-serif text-xl">WhatsApp Us</div>
                </div>
              </a>
              <a href="tel:+917710002234" className="glass rounded-2xl p-5 flex items-center gap-4 hover-lift">
                <span className="size-12 rounded-full bg-rosegold/15 text-rosegold flex items-center justify-center"><Phone /></span>
                <div>
                  <div className="text-xs uppercase tracking-[0.25em] text-muted-foreground">Call studio</div>
                  <div className="font-serif text-xl">+91 77100 02234</div>
                </div>
              </a>
              <a href="mailto:nikitajain1397@gmail.com" className="glass rounded-2xl p-5 flex items-center gap-4 hover-lift">
                <span className="size-12 rounded-full bg-rosegold/15 text-rosegold flex items-center justify-center"><Mail /></span>
                <div>
                  <div className="text-xs uppercase tracking-[0.25em] text-muted-foreground">Email</div>
                  <div className="text-sm break-all">nikitajain1397@gmail.com</div>
                </div>
              </a>
              <div className="glass rounded-2xl p-5">
                <div className="flex items-start gap-3 text-sm"><MapPin size={18} className="text-rosegold mt-0.5 shrink-0" /> Solus Building, 512, Hiranandani Estate, Thane West, Thane, Maharashtra 400607, India</div>
                <div className="flex items-center gap-3 text-sm mt-3"><Clock size={18} className="text-rosegold" /> Mon – Sat · 10am to 8pm</div>
                <div className="flex items-center gap-3 mt-4">
                  <a href="https://instagram.com/nikksmakeupartist" target="_blank" rel="noreferrer" className="p-2 rounded-full bg-card hover:text-rosegold"><Instagram size={16} /></a>
                  <a href="https://instagram.com/nikksmakeupacademy" target="_blank" rel="noreferrer" className="p-2 rounded-full bg-card hover:text-rosegold"><Instagram size={16} /></a>
                  <a href="https://youtube.com/@Nikksmakeupartist" target="_blank" rel="noreferrer" className="p-2 rounded-full bg-card hover:text-rosegold"><Youtube size={16} /></a>
                </div>
              </div>
            </aside>
          </div>
        </section>
      </main>
      <Footer />
      <MobileCta />
      <FloatingWhatsapp />
    </div>
  );
}

function Field({ label, name, type = "text", placeholder, error }: { label: string; name: string; type?: string; placeholder?: string; error?: string }) {
  return (
    <div>
      <label className="block text-xs uppercase tracking-[0.25em] text-muted-foreground mb-2">{label}</label>
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        className={`w-full bg-background border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-rosegold/60 ${error ? "border-destructive" : "border-border"}`}
      />
      {error && <p className="mt-1 text-xs text-destructive">{error}</p>}
    </div>
  );
}
