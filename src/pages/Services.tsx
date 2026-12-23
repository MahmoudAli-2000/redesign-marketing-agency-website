import { motion } from "motion/react";
import {
  ArrowUpRight,
  BarChart3,
  Check,
  Globe,
  Megaphone,
  PenTool,
  Radar,
  Rocket,
  Sparkles,
  Store,
  Wallet,
} from "lucide-react";
import { Link } from "../router";
import { Button, Counter, PageHero, Reveal, SectionTitle, Tilt } from "../components/ui";
import { CTA } from "./Home";
import { COMPANY, MEDIA, PLANS, WEBSITES, img } from "../data";

const Bullet = ({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) => (
  <Reveal delay={delay} x={30} y={0}>
    <div className="glass flex items-start gap-4 rounded-2xl p-4">
      <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand text-ink">
        <Check className="h-4 w-4" strokeWidth={3} />
      </span>
      <span className="text-slate-200">{children}</span>
    </div>
  </Reveal>
);

/* ===================== SOCIAL MEDIA ===================== */
export function SocialMedia() {
  const chips = ["Page Creation", "Visual Identity", "Branding", "Content Marketing"];
  return (
    <>
      <PageHero eyebrow="Service" title="Social Media Management" image={img("media_marketing.webp")} />

      <section className="relative z-10 -mt-10 pb-16">
        <div className="mx-auto flex max-w-4xl flex-wrap justify-center gap-3 px-5">
          {chips.map((c, k) => (
            <motion.span
              key={c}
              initial={{ opacity: 0, y: 20, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.6 + k * 0.1, type: "spring" }}
              whileHover={{ y: -4, scale: 1.05 }}
              className="glass rounded-full px-6 py-3 text-sm font-semibold text-white hover:border-brand hover:text-brand"
            >
              {c}
            </motion.span>
          ))}
        </div>
      </section>

      <section className="relative z-10 py-16">
        <div className="mx-auto max-w-7xl px-5">
          <SectionTitle
            eyebrow="Why Choose Us?"
            title="Why Choose Us?"
            text="We combine creativity with technology to deliver marketing strategies that actually grow your business. From social media to e-commerce solutions, we’ve got you covered."
            gradientFrom={2}
          />
          <div className="grid items-center gap-14 lg:grid-cols-2">
            <Reveal x={-50} y={0}>
              <Tilt max={5} className="rounded-[2rem]">
                <div className="relative">
                  <div className="absolute -inset-3 -z-10 rounded-[2.3rem] bg-gradient-to-br from-brand/40 to-brand-3/30 blur-2xl" />
                  <img
                    src={img("media_marketing.webp")}
                    alt="Digital solutions"
                    className="w-full rounded-[2rem] border border-white/15 shadow-2xl"
                  />
                </div>
              </Tilt>
            </Reveal>
            <div>
              <Reveal>
                <h3 className="text-3xl font-bold leading-tight text-white sm:text-4xl">
                  Grow Your Brand with Our <span className="text-gradient">Complete Digital Solutions</span>
                </h3>
                <p className="mt-5 leading-relaxed text-slate-300">
                  Our mission is to help businesses like yours stand out in the digital world. From professional
                  page creation and engaging content to paid ads and e-commerce stores, we provide end-to-end
                  solutions tailored for you.
                </p>
              </Reveal>
              <div className="mt-8 space-y-4">
                <Bullet delay={0.1}>Professional setup of social media pages that reflect your brand identity.</Bullet>
                <Bullet delay={0.2}>Creative visuals and designs optimized for engagement.</Bullet>
                <Bullet delay={0.3}>Custom marketing strategies & paid campaigns that maximize ROI.</Bullet>
                <Bullet delay={0.4}>Affordable solutions tailored for SMEs and startups.</Bullet>
              </div>
              <Reveal delay={0.3}>
                <p className="mt-8 leading-relaxed text-slate-400">
                  Whether you’re launching your first campaign or scaling your brand, our team ensures you have the
                  right tools, creative assets, and strategies to succeed online.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}

/* ===================== PAID ADS ===================== */
export function PaidAds() {
  return (
    <>
      <PageHero eyebrow="Service" title="Paid Ads" image={img("ads.webp")} />
      <section className="relative z-10 py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2">
          <Reveal x={-50} y={0}>
            <div className="relative">
              <div className="absolute -inset-3 -z-10 rounded-[2.3rem] bg-gradient-to-br from-brand-2/40 to-brand/30 blur-2xl" />
              <img src={img("ads.webp")} alt="Paid ads" className="w-full rounded-[2rem] border border-white/15 shadow-2xl" />
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="glass absolute -right-3 -top-6 flex items-center gap-3 rounded-2xl p-4 sm:-right-8"
              >
                <BarChart3 className="h-8 w-8 text-brand" />
                <div>
                  <p className="font-display text-xl font-bold text-white">ROI ↑</p>
                  <p className="text-xs text-slate-400">Measurable results</p>
                </div>
              </motion.div>
            </div>
          </Reveal>
          <div>
            <Reveal>
              <h2 className="text-4xl font-bold leading-tight text-white sm:text-5xl">
                Paid Ads <span className="text-gradient">Management</span>
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-slate-300">
                Accelerate your business growth with{" "}
                <strong className="text-brand">strategically managed paid advertising campaigns</strong>. From Google
                Ads to Facebook & Instagram Ads, we design and optimize campaigns that{" "}
                <strong className="text-brand">maximize ROI</strong>, increase visibility, and connect your brand with
                the audiences that matter most.
              </p>
            </Reveal>
            <div className="mt-8 space-y-4">
              <Bullet delay={0.1}>Data-driven strategies tailored to your business goals</Bullet>
              <Bullet delay={0.2}>Full campaign setup, optimization, and budget management</Bullet>
              <Bullet delay={0.3}>Real-time monitoring with transparent performance reports</Bullet>
            </div>
            <Reveal delay={0.3}>
              <p className="mt-8 leading-relaxed text-slate-400">
                With our expertise, your ads won’t just generate clicks — they’ll{" "}
                <strong className="text-white">deliver measurable results</strong>, driving qualified leads and
                long-term growth for your business.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="relative z-10 py-12">
        <div className="mx-auto grid max-w-5xl gap-5 px-5 sm:grid-cols-3">
          {[
            { I: Megaphone, t: "Facebook & Instagram" },
            { I: Radar, t: "Google Ads" },
            { I: Wallet, t: "Budget Management" },
          ].map(({ I, t }, k) => (
            <Reveal key={t} delay={k * 0.1}>
              <motion.div
                whileHover={{ y: -8 }}
                className="glass flex items-center gap-4 rounded-2xl p-6 hover:border-brand/40"
              >
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand/10 text-brand ring-1 ring-brand/30">
                  <I className="h-6 w-6" />
                </span>
                <span className="font-semibold text-white">{t}</span>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </section>
      <CTA />
    </>
  );
}

/* ===================== WEBSITE ===================== */
export function Website() {
  return (
    <>
      <PageHero
        eyebrow="Service"
        title="Web Projects"
        text="A selection of websites we’ve designed & developed for our clients."
      />
      <section className="relative z-10 pb-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 md:grid-cols-2 lg:grid-cols-3">
          {WEBSITES.map((w, k) => (
            <Reveal key={w.name} delay={(k % 3) * 0.1}>
              <Tilt max={6} className="group h-full rounded-3xl">
                <div className="glass flex h-full flex-col overflow-hidden rounded-3xl transition-colors group-hover:border-brand/50">
                  <div className="relative overflow-hidden border-b border-white/10">
                    <div className="flex items-center gap-1.5 bg-ink-3 px-4 py-2.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                      <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                      <span className="ml-3 flex-1 truncate rounded-full bg-white/5 px-3 py-0.5 text-[10px] text-slate-400">
                        {w.url.replace(/^https?:\/\//, "")}
                      </span>
                    </div>
                    <img
                      src={w.img}
                      alt={w.name}
                      loading="lazy"
                      className="aspect-[16/10] w-full object-cover object-top transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-xl font-bold text-white">{w.name}</h3>
                    <p className="mt-2 flex-1 text-sm text-slate-400">{w.text}</p>
                    <a
                      href={w.url}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-6 inline-flex items-center gap-2 self-start rounded-full border border-brand/40 px-5 py-2.5 text-sm font-semibold text-brand transition-all hover:bg-brand hover:text-ink"
                    >
                      Visit Website <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="relative z-10 py-10">
        <div className="mx-auto grid max-w-5xl gap-5 px-5 sm:grid-cols-3">
          {[
            { I: Globe, t: "Responsive & modern websites" },
            { I: Store, t: "E-Commerce store design" },
            { I: Rocket, t: "Ongoing support & optimization" },
          ].map(({ I, t }, k) => (
            <Reveal key={t} delay={k * 0.1}>
              <div className="glass flex items-center gap-4 rounded-2xl p-6">
                <I className="h-8 w-8 text-brand" />
                <span className="font-semibold text-white">{t}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <CTA />
    </>
  );
}

/* ===================== MARKETING PLANS ===================== */
export function MarketingPlans() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title="Marketing Plans"
        text="Choose the plan that fits your business goals and budget."
      />
      <section className="relative z-10 pb-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 md:grid-cols-3">
          {PLANS.map((p, k) => (
            <Reveal key={p.name} delay={k * 0.12} y={60}>
              <Tilt max={7} className="h-full rounded-[2rem]">
                <div
                  className={`relative flex h-full flex-col overflow-hidden rounded-[2rem] border p-5 ${
                    p.popular
                      ? "border-brand/60 bg-gradient-to-b from-brand/15 to-ink-2 shadow-[0_0_80px_-20px] shadow-brand/50"
                      : "glass"
                  }`}
                >
                  {p.popular && (
                    <span className="absolute right-5 top-5 z-10 inline-flex items-center gap-1 rounded-full bg-brand px-3 py-1 text-xs font-bold text-ink">
                      <Sparkles className="h-3 w-3" /> Popular
                    </span>
                  )}
                  <div className="overflow-hidden rounded-2xl">
                    <img
                      src={p.img}
                      alt={p.name}
                      loading="lazy"
                      className="aspect-square w-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col px-3 pb-3 pt-6 text-center">
                    <h3 className="text-xl font-semibold text-white">{p.name}</h3>
                    <p className="mt-3">
                      <span className="font-display text-5xl font-extrabold text-gradient">{p.price}</span>
                      <span className="ml-2 text-sm text-slate-400">L.E / Month</span>
                    </p>
                    <div className="mt-6 flex-1" />
                    <a
                      href={COMPANY.whatsapp}
                      target="_blank"
                      rel="noreferrer"
                      className={`group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-6 py-3.5 font-semibold transition-colors ${
                        p.popular
                          ? "bg-brand text-ink hover:bg-white"
                          : "border border-white/20 text-white hover:border-brand hover:text-brand"
                      }`}
                    >
                      Choose Plan <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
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

/* ===================== MEDIA PRODUCTION ===================== */
export function MediaProduction() {
  return (
    <>
      <PageHero
        eyebrow="Service"
        title="Media Production"
        text="Creative media solutions that bring your brand to life."
      />
      <section className="relative z-10 pb-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 md:grid-cols-3">
          {MEDIA.map((m, k) => {
            const body = (
              <div className="group relative h-[28rem] overflow-hidden rounded-[2rem] border border-white/10">
                <img
                  src={m.img}
                  alt={m.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-transparent transition-colors group-hover:from-brand/40" />
                <div className="absolute inset-x-0 bottom-0 p-8">
                  <span className="font-display text-sm text-brand">0{k + 1}</span>
                  <h3 className="mt-1 text-2xl font-bold text-white">{m.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300 transition-all duration-500 md:max-h-0 md:overflow-hidden md:opacity-0 md:group-hover:max-h-40 md:group-hover:opacity-100">
                    {m.text}
                  </p>
                  {m.to && (
                    <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand">
                      View work <ArrowUpRight className="h-4 w-4" />
                    </span>
                  )}
                </div>
              </div>
            );
            return (
              <Reveal key={m.title} delay={k * 0.12} y={60}>
                {m.to ? <Link to={m.to}>{body}</Link> : body}
              </Reveal>
            );
          })}
        </div>
      </section>
      <section className="relative z-10 py-10">
        <div className="mx-auto flex max-w-4xl flex-wrap justify-center gap-4 px-5">
          <Button to="/media/reels">Instagram Reels</Button>
          <Button to="/media/design" variant="ghost">
            <span className="flex items-center gap-2">
              <PenTool className="h-4 w-4" /> Media Designs
            </span>
          </Button>
        </div>
        <p className="mt-10 text-center text-sm text-slate-500">
          <Counter to={350} suffix="+" /> projects delivered
        </p>
      </section>
      <CTA />
    </>
  );
}
