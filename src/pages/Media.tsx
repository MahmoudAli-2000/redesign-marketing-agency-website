import { useState } from "react";
import { motion } from "motion/react";
import { Play, ZoomIn } from "lucide-react";
import { PageHero, Reveal, InstagramIcon, Tilt } from "../components/ui";
import { Lightbox } from "../components/Lightbox";
import { CTA } from "./Home";
import { DESIGNS, REELS } from "../data";

export function Reels() {
  return (
    <>
      <PageHero
        eyebrow="Instagram"
        title="Instagram Reels"
        text="Discover our latest creative works and campaigns on Instagram."
      />
      <section className="relative z-10 pb-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:grid-cols-2 lg:grid-cols-4">
          {REELS.map((r, k) => (
            <Reveal key={k} delay={k * 0.1} y={60}>
              <Tilt max={8} className="h-full rounded-3xl">
                <div className="glass group flex h-full flex-col overflow-hidden rounded-3xl transition-colors hover:border-brand/50">
                  <a href={r.url} target="_blank" rel="noreferrer" className="relative block aspect-[4/5] overflow-hidden">
                    <img
                      src={r.img}
                      alt={r.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
                    <span className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/20 text-white backdrop-blur-md transition-all duration-500 group-hover:scale-125 group-hover:bg-brand group-hover:text-ink">
                      <Play className="h-6 w-6 fill-current" />
                    </span>
                  </a>
                  <div className="p-5">
                    <h3 className="font-display text-lg font-semibold text-white">{r.title}</h3>
                    <a
                      href={r.url}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/15 py-3 text-sm font-semibold text-white transition-all hover:border-transparent hover:bg-gradient-to-r hover:from-[#feda75] hover:via-[#d62976] hover:to-[#4f5bd5]"
                    >
                      <InstagramIcon className="h-4 w-4" /> Watch on Instagram
                    </a>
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

export function Designs() {
  const [idx, setIdx] = useState<number | null>(null);
  const items = DESIGNS.map((d) => ({ img: d.img, title: `Design ${d.n}` }));
  return (
    <>
      <PageHero
        eyebrow="Creative"
        title="Media Designs"
        text="Discover our latest creative works for media designing"
      />
      <section className="relative z-10 pb-20">
        <div className="masonry mx-auto max-w-7xl columns-2 px-5 md:columns-3 lg:columns-4">
          {DESIGNS.map((d, k) => (
            <motion.button
              key={d.n}
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.7, delay: (k % 4) * 0.07, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => setIdx(k)}
              className="group relative block w-full overflow-hidden rounded-2xl border border-white/10"
            >
              <img src={d.img} alt={`Design ${d.n}`} loading="lazy" className="w-full transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 grid place-items-center bg-ink/60 opacity-0 backdrop-blur-[2px] transition-opacity duration-300 group-hover:opacity-100">
                <span className="grid h-14 w-14 scale-50 place-items-center rounded-full bg-brand text-ink transition-transform duration-300 group-hover:scale-100">
                  <ZoomIn className="h-6 w-6" />
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </section>
      <CTA />
      <Lightbox items={items} index={idx} onChange={setIdx} onClose={() => setIdx(null)} />
    </>
  );
}
