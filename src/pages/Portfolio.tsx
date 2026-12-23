import { useState } from "react";
import { motion } from "motion/react";
import { ZoomIn } from "lucide-react";
import { Link } from "../router";
import { PageHero, Reveal } from "../components/ui";
import { Lightbox } from "../components/Lightbox";
import { CTA } from "./Home";
import { CLIENTS } from "../data";

export default function Portfolio() {
  const [idx, setIdx] = useState<number | null>(null);
  const items = CLIENTS.map((c) => ({ img: c.img, title: c.name }));

  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title="Our Portfolio"
        text="A showcase of our latest projects in web development, marketing, branding, and technology solutions."
      />

      <section className="relative z-10 pb-20">
        <div className="mx-auto max-w-7xl px-5">
          <Reveal className="mb-12 flex flex-wrap justify-center gap-3">
            <span className="rounded-full bg-brand px-6 py-2.5 text-sm font-semibold text-ink">All Clients</span>
            <Link
              to="/services/website"
              className="rounded-full border border-white/15 bg-white/5 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:border-brand hover:text-brand"
            >
              Websites
            </Link>
            <Link
              to="/services/social-media"
              className="rounded-full border border-white/15 bg-white/5 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:border-brand hover:text-brand"
            >
              Social Media
            </Link>
          </Reveal>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {CLIENTS.map((c, k) => (
              <Reveal key={k} delay={(k % 3) * 0.08} y={50}>
                <motion.button
                  whileHover={{ y: -8 }}
                  onClick={() => setIdx(k)}
                  className="group relative block w-full overflow-hidden rounded-3xl border border-white/10 bg-white text-left shadow-lg"
                >
                  <img
                    src={c.img}
                    alt={c.name}
                    loading="lazy"
                    className="aspect-square w-full object-contain p-3 transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-ink via-ink/70 to-transparent p-6 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                    <p className="text-xs font-semibold uppercase tracking-widest text-brand">Our clients</p>
                    <p className="mt-1 translate-y-3 font-display text-lg font-semibold text-white transition-transform duration-500 group-hover:translate-y-0">
                      {c.name}
                    </p>
                    <span className="absolute right-5 top-5 grid h-11 w-11 scale-50 place-items-center rounded-full bg-brand text-ink transition-transform duration-500 group-hover:scale-100">
                      <ZoomIn className="h-5 w-5" />
                    </span>
                  </div>
                </motion.button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTA />
      <Lightbox items={items} index={idx} onChange={setIdx} onClose={() => setIdx(null)} />
    </>
  );
}
