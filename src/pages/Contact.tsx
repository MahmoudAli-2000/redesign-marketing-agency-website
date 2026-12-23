import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, Loader2, Mail, MapPin, Phone, Send } from "lucide-react";
import { PageHero, Reveal, FacebookIcon, InstagramIcon, WhatsAppIcon } from "../components/ui";
import { COMPANY, img } from "../data";

export default function Contact() {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setState("sending");
    try {
      const res = await fetch(COMPANY.formspree, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        setState("done");
        form.reset();
      } else setState("error");
    } catch {
      setState("error");
    }
  };

  const field =
    "peer w-full rounded-2xl border border-white/10 bg-white/5 px-5 pb-3 pt-6 text-white outline-none transition-all placeholder-transparent focus:border-brand focus:bg-white/10 focus:ring-4 focus:ring-brand/10";
  const label =
    "pointer-events-none absolute left-5 top-2 text-xs text-slate-400 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-focus:top-2 peer-focus:text-xs peer-focus:text-brand";

  const info = [
    { icon: Phone, t: "Phone", v: COMPANY.phones.join(" · "), h: `tel:${COMPANY.phones[0]}` },
    { icon: Mail, t: "Email", v: COMPANY.email, h: `mailto:${COMPANY.email}` },
    { icon: MapPin, t: "Address", v: COMPANY.address.join(", "), h: COMPANY.map },
  ];

  return (
    <>
      <PageHero
        eyebrow="Get in touch"
        title="Contact Us"
        text="Tell us about your project — we reply fast."
        image={img("contact.webp")}
      />

      <section className="relative z-10 pb-24">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-[1.3fr_1fr]">
          <Reveal x={-40} y={0}>
            <form
              onSubmit={submit}
              className="glass relative overflow-hidden rounded-[2rem] p-6 shadow-2xl sm:p-10"
            >
              <div className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-brand/20 blur-3xl" />
              <h3 className="text-2xl font-bold text-white">Send Message</h3>
              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                <div className="relative">
                  <input className={field} name="name" placeholder="Your Name" id="name" required />
                  <label htmlFor="name" className={label}>Your Name</label>
                </div>
                <div className="relative">
                  <input className={field} type="email" name="email" placeholder="Your Email" id="email" required />
                  <label htmlFor="email" className={label}>Your Email</label>
                </div>
                <div className="relative sm:col-span-2">
                  <input className={field} name="subject" placeholder="Subject" id="subject" required />
                  <label htmlFor="subject" className={label}>Subject</label>
                </div>
                <div className="relative sm:col-span-2">
                  <textarea className={field + " min-h-40 resize-y"} name="message" placeholder="Message" id="message" required />
                  <label htmlFor="message" className={label}>Message</label>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                disabled={state === "sending"}
                className="mt-8 inline-flex items-center gap-3 rounded-full bg-brand px-8 py-4 font-semibold text-ink transition-colors hover:bg-white disabled:opacity-60"
              >
                {state === "sending" ? <Loader2 className="h-5 w-5 animate-spin" /> : <Send className="h-5 w-5" />}
                {state === "sending" ? "Sending…" : "Send Message"}
              </motion.button>

              <AnimatePresence>
                {state === "done" && (
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mt-5 flex items-center gap-2 text-brand"
                  >
                    <CheckCircle2 className="h-5 w-5" /> Thank you! Your message has been sent.
                  </motion.p>
                )}
                {state === "error" && (
                  <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-5 text-brand-3">
                    Something went wrong. Please try again or reach us on WhatsApp.
                  </motion.p>
                )}
              </AnimatePresence>
            </form>
          </Reveal>

          <div className="space-y-5">
            {info.map((c, k) => (
              <Reveal key={c.t} delay={k * 0.1} x={40} y={0}>
                <a
                  href={c.h}
                  target={c.t === "Address" ? "_blank" : undefined}
                  rel="noreferrer"
                  className="glass group flex items-center gap-5 rounded-3xl p-6 transition-all hover:-translate-y-1 hover:border-brand/50"
                >
                  <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-brand/10 text-brand ring-1 ring-brand/30 transition-all group-hover:bg-brand group-hover:text-ink">
                    <c.icon className="h-6 w-6" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs uppercase tracking-widest text-slate-400">{c.t}</p>
                    <p className="break-words font-medium text-white">{c.v}</p>
                  </div>
                </a>
              </Reveal>
            ))}

            <Reveal delay={0.3} x={40} y={0}>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { I: FacebookIcon, l: "Facebook", h: COMPANY.facebook, c: "hover:bg-[#1877f2]" },
                  { I: InstagramIcon, l: "Instagram", h: COMPANY.instagram, c: "hover:bg-gradient-to-br hover:from-[#feda75] hover:via-[#d62976] hover:to-[#4f5bd5]" },
                  { I: WhatsAppIcon, l: "Call Us", h: COMPANY.whatsapp, c: "hover:bg-[#25d366]" },
                ].map(({ I, l, h, c }) => (
                  <a
                    key={l}
                    href={h}
                    target="_blank"
                    rel="noreferrer"
                    className={`glass flex flex-col items-center gap-2 rounded-2xl px-2 py-5 text-sm font-medium text-white transition-all hover:-translate-y-1 hover:text-white ${c}`}
                  >
                    <I className="h-6 w-6" />
                    {l}
                  </a>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
