import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import {
  Camera,
  Check,
  Clapperboard,
  Compass,
  LayoutTemplate,
  Map as MapIcon,
  MousePointer2,
  Palette,
  PenLine,
  PenTool,
  Play,
  Rocket,
  ShoppingCart,
  Target,
} from "lucide-react";
import { Link } from "../router";
import {
  Button,
  Counter,
  FacebookIcon,
  InstagramIcon,
  Marquee,
  Reveal,
  SectionTitle,
  SplitText,
  TikTokIcon,
  Tilt,
} from "../components/ui";
import { intro } from "../intro";
import { CLIENTS, COMPANY, HERO_SLIDES, SERVICES, STATS, TEAM, WHY, img } from "../data";

const ICONS = {
  pages: LayoutTemplate,
  palette: Palette,
  design: PenTool,
  pen: PenLine,
  map: MapIcon,
  chess: Compass,
  target: Target,
  camera: Camera,
  video: Clapperboard,
  cart: ShoppingCart,
  rocket: Rocket,
} as const;

/* ===================== HERO ===================== */
function Hero() {
  const o = intro.offset;
  const [i, setI] = useState(0);
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % HERO_SLIDES.length), 5500);
    return () => clearInterval(t);
  }, []);

  return (
    <section ref={ref} className="relative isolate flex min-h-screen items-center overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0 -z-30">
        <AnimatePresence mode="sync">
          <motion.img
            key={i}
            src={HERO_SLIDES[i]}
            alt=""
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.55 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.6 }}
            className="absolute inset-0 h-full w-full animate-kenburns object-cover"
          />
        </AnimatePresence>
      </motion.div>
      <div className="absolute inset-0 -z-20 bg-gradient-to-b from-ink/70 via-ink/60 to-ink" />
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_30%_40%,rgba(124,92,255,0.25),transparent_60%)]" />
      <div className="grid-bg absolute inset-0 -z-10" />

      <motion.div
        aria-hidden
        animate={{ x: [0, 60, 0], y: [0, -40, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-[8%] top-[18%] -z-10 h-72 w-72 rounded-full bg-brand/30 blur-[110px]"
      />
      <motion.div
        aria-hidden
        animate={{ x: [0, -70, 0], y: [0, 50, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[10%] right-[8%] -z-10 h-80 w-80 rounded-full bg-brand-3/25 blur-[120px]"
      />

      <motion.div style={{ opacity: fade }} className="mx-auto w-full max-w-7xl px-5 pb-24 pt-40">
        <div className="grid items-center gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: o + 0.1 }}
              className="glass inline-flex items-center gap-3 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-brand"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inset-0 animate-pulse-ring rounded-full bg-brand" />
                <span className="h-2 w-2 rounded-full bg-brand" />
              </span>
              Egyptian–Saudi Marketing Partnership
            </motion.span>

            <h1 className="mt-8 text-5xl font-extrabold leading-[1.02] text-white sm:text-6xl lg:text-7xl xl:text-[5.5rem]">
              <SplitText text="We provide solutions for your business!" delay={o + 0.2} gradientFrom={3} />
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: o + 1.0, duration: 0.8 }}
              className="mt-8 max-w-xl text-lg leading-relaxed text-slate-300"
            >
              We combine creativity, technology, and strategy to deliver websites and marketing solutions
              that help businesses grow, stand out, and connect with their audience.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: o + 1.2, duration: 0.8 }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <Button to="/contact">Start Your Project</Button>
              <Button to="/portfolio" variant="ghost" icon={false}>
                <span className="flex items-center gap-2">
                  <Play className="h-4 w-4 fill-current" /> See Our Work
                </span>
              </Button>
            </motion.div>
          </div>

          {/* floating cards */}
          <div className="relative hidden h-[460px] lg:block">
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: -6 }}
              animate={{ opacity: 1, scale: 1, rotate: -4 }}
              transition={{ delay: o + 0.6, duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="animate-float absolute left-4 top-0 w-72 overflow-hidden rounded-3xl border border-white/15 shadow-2xl shadow-brand/20"
            >
              <img src={img("features.webp")} alt="Your guide to success" className="h-56 w-full object-cover" />
              <div className="bg-ink-2/90 p-4">
                <p className="text-xs uppercase tracking-widest text-brand">Digital Success</p>
                <p className="mt-1 font-display font-semibold text-white">Your guide to success</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: o + 1.0, duration: 0.9 }}
              className="glass absolute bottom-6 left-0 rounded-2xl p-5"
            >
              <p className="font-display text-4xl font-bold text-white">
                <Counter to={350} suffix="+" />
              </p>
              <p className="text-xs text-slate-400">Websites & Campaigns launched</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: o + 1.3, duration: 0.9 }}
              className="glass absolute right-0 top-40 flex items-center gap-3 rounded-2xl p-4"
            >
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand/20 text-brand">
                <Target className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-semibold text-white">Maximum ROI</p>
                <p className="text-xs text-slate-400">Facebook · Instagram · Google</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: o + 1.5, duration: 0.9 }}
              className="glass absolute bottom-0 right-6 rounded-2xl px-5 py-3"
            >
              <p className="text-xs text-slate-400">Support</p>
              <p className="font-display text-2xl font-bold text-brand">24/7</p>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* slide dots + scroll cue */}
      <div className="absolute inset-x-0 bottom-8 mx-auto flex max-w-7xl items-center justify-between px-5">
        <div className="flex gap-2">
          {HERO_SLIDES.map((_, k) => (
            <button
              key={k}
              onClick={() => setI(k)}
              aria-label={`Slide ${k + 1}`}
              className="relative h-1.5 w-12 overflow-hidden rounded-full bg-white/20"
            >
              {k === i && (
                <motion.span
                  key={i}
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 5.5, ease: "linear" }}
                  className="absolute inset-y-0 left-0 bg-brand"
                />
              )}
            </button>
          ))}
        </div>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity }}
          className="hidden items-center gap-2 text-xs uppercase tracking-[0.25em] text-slate-400 sm:flex"
        >
          <MousePointer2 className="h-4 w-4 text-brand" /> Scroll
        </motion.div>
      </div>
    </section>
  );
}

/* ===================== CLIENTS MARQUEE ===================== */
function Clients() {
  const half = Math.ceil(CLIENTS.length / 2);
  const row = (list: typeof CLIENTS) =>
    list.map((c, k) => (
      <div
        key={k}
        className="grid h-28 w-44 shrink-0 place-items-center overflow-hidden rounded-2xl bg-white p-2 opacity-90 transition-all duration-300 hover:-translate-y-1 hover:opacity-100 hover:shadow-xl hover:shadow-brand/20"
      >
        <img src={c.img} alt={c.name} loading="lazy" className="max-h-full max-w-full object-contain" />
      </div>
    ));
  return (
    <section className="relative z-10 border-y border-white/10 bg-ink-2/60 py-14">
      <Reveal>
        <p className="mb-8 text-center text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">
          Brands that took their next step with us
        </p>
      </Reveal>
      <div className="space-y-5">
        <Marquee>{row(CLIENTS.slice(0, half))}</Marquee>
        <Marquee reverse>{row(CLIENTS.slice(half))}</Marquee>
      </div>
    </section>
  );
}

/* ===================== WHO WE ARE / VIDEO ===================== */
function WhoWeAre() {
  return (
    <section className="relative z-10 py-28">
      <div className="mx-auto max-w-7xl px-5">
        <SectionTitle
          eyebrow="Our Works"
          title="Take a look at some of our creative projects"
          text="Take a look at some of our creative projects and success stories"
          gradientFrom={5}
        />
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal x={-50} y={0} scale={0.95}>
            <Tilt max={4} className="rounded-[2rem]">
              <div className="relative">
                <div className="absolute -inset-3 -z-10 rounded-[2.2rem] bg-gradient-to-br from-brand via-brand-2 to-brand-3 opacity-40 blur-2xl" />
                <div className="aspect-video overflow-hidden rounded-[2rem] border border-white/15 bg-ink-3 shadow-2xl">
                  <iframe
                    src={COMPANY.videoEmbed}
                    title="Our Works Video"
                    className="h-full w-full border-0"
                    allowFullScreen
                    loading="lazy"
                    allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                  />
                </div>
              </div>
            </Tilt>
          </Reveal>

          <Reveal x={50} y={0}>
            <h3 className="text-3xl font-bold text-white sm:text-4xl">Who We Are</h3>
            <p className="mt-6 text-lg leading-relaxed text-slate-300">
              <strong className="text-brand">Next Step Solutions</strong>, we believe that every brand deserves to
              take its next step towards growth, innovation, and success. Founded in{" "}
              <strong className="text-white">2012</strong>, we are an Egyptian–Saudi partnership with headquarters in{" "}
              <strong className="text-white">Hurghada, Egypt</strong>, and a second branch in{" "}
              <strong className="text-white">Taif, Saudi Arabia</strong>.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="glass rounded-2xl p-5">
                <p className="font-display text-4xl font-bold text-gradient">2012</p>
                <p className="mt-1 text-sm text-slate-400">Founded</p>
              </div>
              <div className="glass rounded-2xl p-5">
                <p className="font-display text-4xl font-bold text-gradient">2</p>
                <p className="mt-1 text-sm text-slate-400">Hurghada · Taif</p>
              </div>
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button href={COMPANY.video}>
                <span className="flex items-center gap-2">
                  <FacebookIcon className="h-4 w-4" /> Watch on Facebook
                </span>
              </Button>
              <Button to="/about" variant="ghost">
                More About Us
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ===================== INNOVATIVE SOLUTIONS ===================== */
function Innovative() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-40, 60]);
  const points = [
    "Responsive and modern websites tailored to your business needs.",
    "Effective digital marketing strategies that boost visibility and sales.",
    "Ongoing support and optimization for long-term growth.",
  ];
  return (
    <section ref={ref} className="relative z-10 overflow-hidden py-28">
      <div className="absolute left-0 top-1/2 -z-10 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-2/20 blur-[130px]" />
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 lg:grid-cols-2">
        <div className="relative mx-auto w-full max-w-lg">
          <motion.div style={{ y }} className="relative">
            <div className="absolute -inset-4 rounded-[2.5rem] border border-brand/30" />
            <img
              src={img("features.webp")}
              alt="Our features"
              className="relative w-full rounded-[2rem] object-cover shadow-2xl"
            />
          </motion.div>
          <motion.div
            style={{ y: y2 }}
            className="glass absolute -bottom-8 -right-4 flex items-center gap-4 rounded-2xl p-5 sm:-right-10"
          >
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand text-ink">
              <Rocket className="h-6 w-6" />
            </span>
            <div>
              <p className="font-display text-2xl font-bold text-white">
                <Counter to={300} suffix="+" />
              </p>
              <p className="text-xs text-slate-400">Successful campaigns</p>
            </div>
          </motion.div>
        </div>

        <div>
          <Reveal>
            <h2 className="text-4xl font-bold leading-tight text-white sm:text-5xl">
              Innovative Solutions That Drive <span className="text-gradient">Digital Success</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 text-lg leading-relaxed text-slate-300">
              We combine creativity, technology, and strategy to deliver websites and marketing solutions that help
              businesses grow, stand out, and connect with their audience.
            </p>
          </Reveal>
          <ul className="mt-8 space-y-4">
            {points.map((p, k) => (
              <Reveal as="li" key={k} delay={0.15 + k * 0.1} x={30} y={0}>
                <div className="glass flex items-start gap-4 rounded-2xl p-4">
                  <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand text-ink">
                    <Check className="h-4 w-4" strokeWidth={3} />
                  </span>
                  <span className="text-slate-200">{p}</span>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ===================== SERVICES ===================== */
function Services() {
  return (
    <section id="services" className="relative z-10 scroll-mt-24 py-28">
      <div className="mx-auto max-w-7xl px-5">
        <SectionTitle
          eyebrow="What We Do"
          title="Our Services"
          text="We provide professional marketing and development solutions to help your business grow, stand out, and succeed online."
          gradientFrom={1}
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, k) => {
            const Icon = ICONS[s.icon as keyof typeof ICONS];
            return (
              <Reveal key={s.title} delay={(k % 3) * 0.08}>
                <Link to={s.to} className="block h-full">
                  <Tilt max={6} className="group h-full overflow-hidden rounded-3xl">
                    <div className="glass relative h-full rounded-3xl p-7 transition-colors duration-500 group-hover:border-brand/50">
                      <span className="absolute right-5 top-4 font-display text-6xl font-extrabold text-white/[0.04] transition-colors group-hover:text-brand/15">
                        {String(k + 1).padStart(2, "0")}
                      </span>
                      <span className="relative grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-brand/25 to-brand-2/25 text-brand ring-1 ring-brand/30 transition-all duration-500 group-hover:rotate-6 group-hover:scale-110 group-hover:bg-brand group-hover:text-ink">
                        <Icon className="h-6 w-6" />
                      </span>
                      <h3 className="mt-6 text-xl font-semibold text-white">{s.title}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-slate-400">{s.text}</p>
                      <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100">
                        Explore →
                      </span>
                      <span className="absolute bottom-0 left-0 h-[3px] w-0 bg-gradient-to-r from-brand to-brand-2 transition-all duration-500 group-hover:w-full" />
                    </div>
                  </Tilt>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ===================== WHY US ===================== */
function WhyUs() {
  return (
    <section className="relative z-10 py-28">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-[1fr_1.2fr]">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionTitle
            center={false}
            eyebrow="Why Us"
            title="Why Us"
            text="We stand out by combining technology, experience, and trust to deliver the best marketing solutions."
          />
          <Reveal delay={0.2}>
            <p className="font-display text-[9rem] font-extrabold leading-none outline-text sm:text-[12rem]">03</p>
          </Reveal>
        </div>
        <div className="space-y-6">
          {WHY.map((w, k) => (
            <Reveal key={w.n} delay={k * 0.1} x={40} y={0}>
              <motion.div
                whileHover={{ x: 10 }}
                className="glass group relative flex gap-6 overflow-hidden rounded-3xl p-8 transition-colors hover:border-brand/40"
              >
                <span className="font-display text-5xl font-extrabold text-gradient">{w.n}</span>
                <div>
                  <h4 className="text-2xl font-semibold text-white">{w.title}</h4>
                  <p className="mt-3 leading-relaxed text-slate-400">{w.text}</p>
                </div>
                <span className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-brand/10 blur-2xl transition-all group-hover:bg-brand/30" />
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ===================== STATS ===================== */
function Stats() {
  return (
    <section className="relative z-10 overflow-hidden py-24">
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-brand/15 via-brand-2/15 to-brand-3/15" />
      <div className="grid-bg absolute inset-0 -z-10" />
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-10 px-5 md:grid-cols-3 lg:grid-cols-5">
        {STATS.map((s, k) => (
          <Reveal key={s.label} delay={k * 0.08} className="text-center">
            <p className="font-display text-5xl font-extrabold text-white sm:text-6xl">
              <Counter to={s.value} suffix={s.suffix} />
            </p>
            <div className="mx-auto my-3 h-[2px] w-10 bg-brand" />
            <p className="font-semibold text-white">{s.label}</p>
            <p className="mt-1 text-xs text-slate-400">{s.sub}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ===================== TEAM ===================== */
function Team() {
  return (
    <section id="team" className="relative z-10 scroll-mt-24 py-28">
      <div className="mx-auto max-w-7xl px-5">
        <SectionTitle
          eyebrow="The People"
          title="Our Team"
          text="Meet our professional and creative team who work passionately to deliver the best results"
          gradientFrom={1}
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TEAM.map((m, k) => (
            <Reveal key={m.name} delay={(k % 3) * 0.1}>
              <Tilt max={7} className="group overflow-hidden rounded-3xl">
                <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-white/10 bg-ink-3">
                  <img
                    src={m.img}
                    alt={m.name}
                    loading="lazy"
                    className="h-full w-full object-cover grayscale transition-all duration-700 group-hover:scale-110 group-hover:grayscale-0"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <h5 className="font-display text-2xl font-bold text-white">{m.name}</h5>
                    <p className="text-sm font-medium text-brand">{m.role}</p>
                    {m.bio && (
                      <p className="mt-2 max-h-0 overflow-hidden text-sm text-slate-300 opacity-0 transition-all duration-500 group-hover:max-h-24 group-hover:opacity-100">
                        {m.bio}
                      </p>
                    )}
                    {m.links && (
                      <div className="mt-4 flex translate-y-4 gap-2 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                        {[
                          { I: TikTokIcon, h: m.links.tiktok, l: "TikTok" },
                          { I: FacebookIcon, h: m.links.facebook, l: "Facebook" },
                          { I: InstagramIcon, h: m.links.instagram, l: "Instagram" },
                        ].map(({ I, h, l }) => (
                          <a
                            key={l}
                            href={h}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={l}
                            className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-white backdrop-blur hover:bg-brand hover:text-ink"
                          >
                            <I className="h-4 w-4" />
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ===================== CTA ===================== */
export function CTA() {
  return (
    <section className="relative z-10 px-5 py-24">
      <Reveal scale={0.94}>
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] border border-white/15 bg-gradient-to-br from-brand/30 via-brand-2/30 to-brand-3/30 p-10 text-center sm:p-20">
          <div className="grid-bg absolute inset-0" />
          <motion.div
            aria-hidden
            animate={{ rotate: 360 }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            className="absolute -right-24 -top-24 h-72 w-72 rounded-full border border-dashed border-white/30"
          />
          <motion.div
            aria-hidden
            animate={{ rotate: -360 }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            className="absolute -bottom-32 -left-20 h-96 w-96 rounded-full border border-dashed border-white/20"
          />
          <h2 className="relative text-4xl font-extrabold leading-tight text-white sm:text-6xl">
            Ready to take your <span className="text-gradient">next step?</span>
          </h2>
          <p className="relative mx-auto mt-6 max-w-xl text-lg text-slate-200">
            Every brand deserves to grow. Tell us about your business and we’ll build the roadmap.
          </p>
          <div className="relative mt-10 flex flex-wrap justify-center gap-4">
            <Button to="/contact">Send Message</Button>
            <Button href={COMPANY.whatsapp} variant="ghost">
              Chat on WhatsApp
            </Button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Clients />
      <WhoWeAre />
      <Innovative />
      <Services />
      <WhyUs />
      <Stats />
      <Team />
      <CTA />
    </>
  );
}
