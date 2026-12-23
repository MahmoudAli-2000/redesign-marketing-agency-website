import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Quote, Star } from "lucide-react";
import { PageHero, Reveal, Tilt } from "../components/ui";
import { CTA } from "./Home";
import { TESTIMONIALS } from "../data";

const Stars = () => (
  <div className="flex gap-1 text-amber-400">
    {Array.from({ length: 5 }).map((_, i) => (
      <motion.span
        key={i}
        initial={{ opacity: 0, scale: 0, rotate: -90 }}
        whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ delay: 0.3 + i * 0.08, type: "spring" }}
        viewport={{ once: true }}
      >
        <Star className="h-5 w-5 fill-current" />
      </motion.span>
    ))}
  </div>
);

export default function Reviews() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % TESTIMONIALS.length), 6000);
    return () => clearInterval(t);
  }, []);
  const cur = TESTIMONIALS[i];

  return (
    <>
      <PageHero
        eyebrow="Reviews"
        title="Testimonials"
        text="What our clients say about our services and how we helped them achieve success"
      />

      <section className="relative z-10 pb-20">
        <div className="mx-auto max-w-4xl px-5">
          <Reveal>
            <div className="glass relative overflow-hidden rounded-[2.5rem] p-8 sm:p-14">
              <Quote className="absolute right-8 top-8 h-24 w-24 text-brand/10" />
              <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-brand/20 blur-3xl" />
              <AnimatePresence mode="wait">
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 60 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -60 }}
                  transition={{ duration: 0.5 }}
                  className="relative"
                >
                  <Stars />
                  <p className="mt-6 font-display text-2xl font-medium leading-snug text-white sm:text-4xl">
                    “{cur.text}”
                  </p>
                  <div className="mt-10 flex items-center gap-4">
                    <img src={cur.img} alt={cur.name} className="h-16 w-16 rounded-full object-cover ring-2 ring-brand" />
                    <div>
                      <h4 className="text-lg font-semibold text-white">{cur.name}</h4>
                      <p className="text-sm text-brand">{cur.role}</p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
              <div className="relative mt-10 flex gap-2">
                {TESTIMONIALS.map((_, k) => (
                  <button
                    key={k}
                    onClick={() => setI(k)}
                    aria-label={`Review ${k + 1}`}
                    className={`h-2 rounded-full transition-all ${k === i ? "w-10 bg-brand" : "w-2 bg-white/25"}`}
                  />
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="relative z-10 py-16">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 md:grid-cols-3">
          {TESTIMONIALS.map((t, k) => (
            <Reveal key={t.name} delay={k * 0.12}>
              <Tilt max={8} className="h-full rounded-3xl">
                <div className="glass flex h-full flex-col rounded-3xl p-8 transition-colors hover:border-brand/40">
                  <Stars />
                  <p className="mt-5 flex-1 leading-relaxed text-slate-300">“{t.text}”</p>
                  <div className="mt-8 flex items-center gap-4 border-t border-white/10 pt-6">
                    <img src={t.img} alt={t.name} className="h-14 w-14 rounded-full object-cover ring-2 ring-brand/60" />
                    <div>
                      <h4 className="font-semibold text-white">{t.name}</h4>
                      <p className="text-sm text-slate-400">{t.role}</p>
                    </div>
                  </div>
                </div>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </section>
      <CTA />
    </>
  );
}
