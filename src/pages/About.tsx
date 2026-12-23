import { motion } from "motion/react";
import { Eye, Heart, Lightbulb, Rocket, ShieldCheck, Handshake, Sparkles, Trophy, Users } from "lucide-react";
import { PageHero, Reveal, SectionTitle, Tilt, Counter, Marquee } from "../components/ui";
import { CTA } from "./Home";
import { img } from "../data";

const VALUES = [
  { icon: Lightbulb, title: "Innovation", text: "Embracing new ideas and transforming them into solutions." },
  { icon: Trophy, title: "Excellence", text: "Always aiming for top-quality results." },
  { icon: Handshake, title: "Partnership", text: "Growing together with our clients." },
  { icon: ShieldCheck, title: "Trust", text: "Building relationships on transparency and credibility." },
];

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="About Us"
        text="Discover who we are, what we stand for, and how we help brands grow and thrive."
        image={img("about.webp")}
      />

      <section className="relative z-10 py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 lg:grid-cols-2">
          <Reveal x={-50} y={0}>
            <Tilt max={6} className="rounded-[2rem]">
              <div className="relative">
                <div className="absolute -inset-3 -z-10 rounded-[2.3rem] bg-gradient-to-br from-brand/40 to-brand-2/40 blur-2xl" />
                <img src={img("about.webp")} alt="Next Step Solutions" className="w-full rounded-[2rem] border border-white/15 shadow-2xl" />
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="glass absolute -bottom-6 -right-4 rounded-2xl p-5 sm:-right-8"
                >
                  <p className="font-display text-4xl font-extrabold text-gradient">2012</p>
                  <p className="text-xs text-slate-400">Since day one</p>
                </motion.div>
              </div>
            </Tilt>
          </Reveal>

          <Reveal x={50} y={0}>
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-brand">Our Story</span>
            <h2 className="mt-4 text-4xl font-bold leading-tight text-white sm:text-5xl">
              Every brand deserves its <span className="text-gradient">next step</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-slate-300">
              At <strong className="text-brand">Next Step Solutions</strong>, we believe that every brand deserves to
              take its next step towards growth, innovation, and success.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-slate-300">
              Founded in <strong className="text-white">2012</strong>, we are an Egyptian–Saudi partnership with
              headquarters in <strong className="text-white">Hurghada, Egypt</strong>, and a second branch in{" "}
              <strong className="text-white">Taif, Saudi Arabia</strong>.
            </p>
            <div className="glass mt-8 flex items-start gap-4 rounded-2xl p-5">
              <Users className="mt-1 h-6 w-6 shrink-0 text-brand" />
              <div>
                <h4 className="font-semibold text-white">Who We Are</h4>
                <p className="mt-1 text-slate-400">
                  A passionate team of marketers, designers, developers, and creators crafting impactful solutions.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="relative z-10 py-20">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 md:grid-cols-2">
          {[
            { icon: Rocket, title: "Our Mission", text: "To empower businesses with innovative marketing and technology solutions that drive growth and long-term success.", c: "from-brand/30" },
            { icon: Eye, title: "Our Vision", text: "To be one of the leading digital partners in the Middle East, recognized for creativity and results.", c: "from-brand-2/30" },
          ].map((m, k) => (
            <Reveal key={m.title} delay={k * 0.12}>
              <Tilt max={5} className="h-full rounded-[2rem]">
                <div className={`glass relative h-full overflow-hidden rounded-[2rem] bg-gradient-to-br ${m.c} to-transparent p-10`}>
                  <m.icon className="h-12 w-12 text-brand" />
                  <h3 className="mt-6 text-3xl font-bold text-white">{m.title}</h3>
                  <p className="mt-4 text-lg leading-relaxed text-slate-300">{m.text}</p>
                  <Sparkles className="absolute -bottom-6 -right-6 h-40 w-40 text-white/[0.04]" />
                </div>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="relative z-10 py-20">
        <div className="mx-auto max-w-7xl px-5">
          <SectionTitle eyebrow="What drives us" title="Our Values" gradientFrom={1} />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v, k) => (
              <Reveal key={v.title} delay={k * 0.1}>
                <motion.div
                  whileHover={{ y: -10 }}
                  className="glass group h-full rounded-3xl p-8 text-center transition-colors hover:border-brand/50"
                >
                  <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-brand/10 text-brand ring-1 ring-brand/30 transition-all group-hover:rotate-12 group-hover:bg-brand group-hover:text-ink">
                    <v.icon className="h-7 w-7" />
                  </span>
                  <h4 className="mt-6 text-xl font-semibold text-white">{v.title}</h4>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">{v.text}</p>
                </motion.div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.2}>
            <p className="mx-auto mt-14 max-w-3xl text-center text-xl leading-relaxed text-slate-300">
              <Heart className="mx-auto mb-4 h-8 w-8 text-brand-3" />
              At <strong className="text-brand">Next Step Solutions</strong>, we don’t just offer services – we
              deliver experiences that shape the future of your brand.
            </p>
          </Reveal>
        </div>
      </section>

      <div className="relative z-10 overflow-hidden py-10">
        <Marquee>
          {["Innovation", "Excellence", "Partnership", "Trust", "Creativity", "Growth"].map((w) => (
            <span key={w} className="outline-text font-display text-6xl font-extrabold uppercase sm:text-8xl">
              {w} <span className="mx-4 text-brand">✦</span>
            </span>
          ))}
        </Marquee>
      </div>

      <section className="relative z-10 py-10">
        <div className="mx-auto flex max-w-5xl flex-wrap justify-center gap-12 px-5 text-center">
          {[
            { v: 2012, l: "Founded", s: "" },
            { v: 2000, l: "Happy Clients", s: "+" },
            { v: 350, l: "Websites & Campaigns", s: "+" },
          ].map((s) => (
            <div key={s.l}>
              <p className="font-display text-5xl font-extrabold text-white">
                {s.v === 2012 ? s.v : <Counter to={s.v} suffix={s.s} />}
              </p>
              <p className="mt-1 text-sm text-slate-400">{s.l}</p>
            </div>
          ))}
        </div>
      </section>

      <CTA />
    </>
  );
}
