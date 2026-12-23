import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type MouseEvent,
  type ElementType,
} from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
  useScroll,
  animate,
} from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "../router";
import { cn } from "../utils/cn";

/* ---------- Reveal on scroll ---------- */
export function Reveal({
  children,
  delay = 0,
  y = 40,
  x = 0,
  className,
  scale = 1,
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  x?: number;
  scale?: number;
  className?: string;
  as?: "div" | "li" | "section";
}) {
  const M = motion[as] as ElementType;
  return (
    <M
      initial={{ opacity: 0, y, x, scale }}
      whileInView={{ opacity: 1, y: 0, x: 0, scale: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </M>
  );
}

/* ---------- Split text (word by word) ---------- */
export function SplitText({
  text,
  className,
  delay = 0,
  gradientFrom,
}: {
  text: string;
  className?: string;
  delay?: number;
  gradientFrom?: number;
}) {
  const words = text.split(" ");
  return (
    <span className={className} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden align-bottom pb-[0.12em] -mb-[0.12em]">
          <motion.span
            className={cn(
              "inline-block",
              gradientFrom !== undefined && i >= gradientFrom && "text-gradient"
            )}
            initial={{ y: "110%", rotate: 6 }}
            animate={{ y: 0, rotate: 0 }}
            transition={{ duration: 0.9, delay: delay + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
          >
            {w}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/* ---------- Animated counter ---------- */
export function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, {
      duration: 2.2,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setVal(Math.round(v)),
    });
    return () => c.stop();
  }, [inView, to]);
  return (
    <span ref={ref}>
      {val.toLocaleString("en-US")}
      {suffix}
    </span>
  );
}

/* ---------- Magnetic wrapper ---------- */
export function Magnetic({ children, strength = 0.3 }: { children: ReactNode; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useSpring(0, { stiffness: 220, damping: 16 });
  const y = useSpring(0, { stiffness: 220, damping: 16 });
  const onMove = (e: MouseEvent) => {
    const r = ref.current!.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };
  return (
    <motion.div
      ref={ref}
      style={{ x, y }}
      onMouseMove={onMove}
      onMouseLeave={reset}
      className="inline-block"
    >
      {children}
    </motion.div>
  );
}

/* ---------- 3D tilt card with glare ---------- */
export function Tilt({
  children,
  className,
  max = 10,
}: {
  children: ReactNode;
  className?: string;
  max?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], [max, -max]), { stiffness: 200, damping: 20 });
  const ry = useSpring(useTransform(mx, [0, 1], [-max, max]), { stiffness: 200, damping: 20 });
  const glare = useTransform(
    [mx, my] as never,
    ([a, b]: number[]) =>
      `radial-gradient(500px circle at ${a * 100}% ${b * 100}%, rgba(54,209,216,0.18), transparent 45%)`
  );
  const onMove = (e: MouseEvent) => {
    const r = ref.current!.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  };
  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={() => {
        mx.set(0.5);
        my.set(0.5);
      }}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      className={cn("relative", className)}
    >
      {children}
      <motion.div
        aria-hidden
        style={{ background: glare }}
        className="pointer-events-none absolute inset-0 rounded-[inherit]"
      />
    </motion.div>
  );
}

/* ---------- Buttons ---------- */
export function Button({
  to,
  href,
  children,
  variant = "primary",
  className,
  icon = true,
}: {
  to?: string;
  href?: string;
  children: ReactNode;
  variant?: "primary" | "ghost";
  className?: string;
  icon?: boolean;
}) {
  const cls = cn(
    "group relative inline-flex items-center gap-2 overflow-hidden rounded-full px-7 py-3.5 text-sm font-semibold transition-colors",
    variant === "primary"
      ? "bg-brand text-ink hover:bg-white"
      : "border border-white/20 bg-white/5 text-white hover:border-brand hover:text-brand",
    className
  );
  const inner = (
    <>
      {variant === "primary" && (
        <span className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 animate-shine bg-white/60 blur-md" />
      )}
      <span className="relative">{children}</span>
      {icon && (
        <ArrowUpRight className="relative h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      )}
    </>
  );
  return (
    <Magnetic strength={0.2}>
      {to ? (
        <Link to={to} className={cls}>
          {inner}
        </Link>
      ) : (
        <a href={href} target="_blank" rel="noreferrer" className={cls}>
          {inner}
        </a>
      )}
    </Magnetic>
  );
}

/* ---------- Section heading ---------- */
export function SectionTitle({
  eyebrow,
  title,
  text,
  center = true,
  gradientFrom,
}: {
  eyebrow: string;
  title: string;
  text?: string;
  center?: boolean;
  gradientFrom?: number;
}) {
  return (
    <div className={cn("mb-14 max-w-3xl", center && "mx-auto text-center")}>
      <Reveal>
        <span className="inline-flex items-center gap-2 rounded-full border border-brand/30 bg-brand/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-brand">
          <span className="relative flex h-2 w-2">
            <span className="absolute inset-0 animate-pulse-ring rounded-full bg-brand" />
            <span className="relative h-2 w-2 rounded-full bg-brand" />
          </span>
          {eyebrow}
        </span>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className="mt-5 text-4xl font-bold leading-[1.1] text-white sm:text-5xl">
          {gradientFrom !== undefined ? (
            <>
              {title.split(" ").slice(0, gradientFrom).join(" ")}{" "}
              <span className="text-gradient">{title.split(" ").slice(gradientFrom).join(" ")}</span>
            </>
          ) : (
            title
          )}
        </h2>
      </Reveal>
      {text && (
        <Reveal delay={0.16}>
          <p className="mt-5 text-base leading-relaxed text-slate-400 sm:text-lg">{text}</p>
        </Reveal>
      )}
    </div>
  );
}

/* ---------- Page hero ---------- */
export function PageHero({
  eyebrow,
  title,
  text,
  image,
}: {
  eyebrow: string;
  title: string;
  text?: string;
  image?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);
  const o = useTransform(scrollYProgress, [0, 1], [1, 0]);
  return (
    <section ref={ref} className="relative isolate overflow-hidden pt-40 pb-24 sm:pt-48 sm:pb-28">
      {image && (
        <motion.img
          src={image}
          alt=""
          style={{ y }}
          className="absolute inset-0 -z-20 h-full w-full object-cover opacity-30"
        />
      )}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/60 via-ink/80 to-ink" />
      <div className="grid-bg absolute inset-0 -z-10" />
      <motion.div
        aria-hidden
        animate={{ scale: [1, 1.25, 1], x: [0, 40, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-32 left-1/4 -z-10 h-96 w-96 rounded-full bg-brand/25 blur-[120px]"
      />
      <motion.div
        aria-hidden
        animate={{ scale: [1.2, 1, 1.2], x: [0, -40, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-20 right-1/4 -z-10 h-96 w-96 rounded-full bg-brand-2/25 blur-[120px]"
      />
      <motion.div style={{ opacity: o }} className="mx-auto max-w-5xl px-5 text-center">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 rounded-full border border-brand/30 bg-brand/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-brand"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-brand" />
          {eyebrow}
        </motion.span>
        <h1 className="mt-6 text-5xl font-extrabold leading-[1.05] text-white sm:text-7xl">
          <SplitText text={title} delay={0.1} gradientFrom={Math.max(title.split(" ").length - 1, 0)} />
        </h1>
        {text && (
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-300"
          >
            {text}
          </motion.p>
        )}
      </motion.div>
    </section>
  );
}

/* ---------- Marquee ---------- */
export function Marquee({
  children,
  reverse,
  className,
}: {
  children: ReactNode;
  reverse?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "group flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]",
        className
      )}
    >
      <div
        className={cn(
          "flex min-w-max shrink-0 items-center gap-6 pr-6 group-hover:[animation-play-state:paused]",
          reverse ? "animate-marquee-rev" : "animate-marquee"
        )}
      >
        {children}
        {children}
      </div>
    </div>
  );
}

/* ---------- Social SVG icons ---------- */
type P = { className?: string };
export const FacebookIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M13.5 22v-8.2h2.8l.5-3.3h-3.3V8.4c0-.9.4-1.7 1.8-1.7h1.6V3.8s-1.4-.3-2.8-.3c-2.8 0-4.6 1.7-4.6 4.7v2.3H6.6v3.3h2.9V22h4z" />
  </svg>
);
export const InstagramIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4.2" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </svg>
);
export const TikTokIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M16.6 3c.3 2.4 1.7 3.9 4 4.1v3.1c-1.4.1-2.7-.3-4-1.1v6.2c0 3.9-3.4 6.1-6.6 5.2-3.2-.9-4.7-4.4-3.2-7.3 1-2 3.1-3 5.2-2.7v3.2c-.4-.1-.9-.1-1.3.1-1.2.5-1.6 2-.9 3 .8 1.1 2.4 1.2 3.2.2.3-.4.4-.8.4-1.3V3h3.2z" />
  </svg>
);
export const WhatsAppIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M20.5 3.5A11 11 0 0 0 3.2 17.3L2 22l4.8-1.2A11 11 0 0 0 20.5 3.5zM12 20a9 9 0 0 1-4.6-1.3l-.3-.2-2.8.7.8-2.7-.2-.3A9 9 0 1 1 12 20zm5-6.7c-.3-.1-1.6-.8-1.8-.9-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.6.1a7.3 7.3 0 0 1-3.6-3.1c-.3-.5.3-.5.8-1.5.1-.2 0-.3 0-.5l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.200s.9 2.500 1.100 2.700c.1.200 1.800 2.800 4.400 3.900 1.600.7 2.200.7 3 .6.500-.1 1.600-.7 1.800-1.300.2-.6.2-1.100.2-1.200-.1-.1-.3-.2-.6-.3z" />
  </svg>
);
