import { useEffect, useState, type ReactNode } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useMotionTemplate,
} from "motion/react";
import { ChevronDown, Mail, MapPin, Menu, Phone, X, ArrowUp } from "lucide-react";
import { Link } from "../router";
import { COMPANY, NAV, img } from "../data";
import { cn } from "../utils/cn";
import { intro } from "../intro";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "./ui";

const logoLight = img("logo-light.png");

/* ---------- Preloader ---------- */
export function Preloader() {
  const [done, setDone] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setDone(true), 1700);
    return () => clearTimeout(t);
  }, []);
  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="pre"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          initial={{ clipPath: "inset(0 0 0% 0)" }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink"
        >
          <motion.img
            src={logoLight}
            alt="Next Step Solutions"
            initial={{ scale: 0.6, opacity: 0, rotate: -8 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="w-56"
          />
          <div className="mt-8 h-[3px] w-56 overflow-hidden rounded-full bg-white/10">
            <motion.div
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 1.4, ease: "easeInOut" }}
              className="h-full bg-gradient-to-r from-brand via-brand-2 to-brand-3"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ---------- Scroll progress + cursor glow ---------- */
export function Effects() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  const x = useMotionValue(-500);
  const y = useMotionValue(-500);
  const bg = useMotionTemplate`radial-gradient(520px circle at ${x}px ${y}px, rgba(54,209,216,0.10), transparent 70%)`;
  useEffect(() => {
    const m = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    window.addEventListener("mousemove", m);
    return () => window.removeEventListener("mousemove", m);
  }, [x, y]);
  return (
    <>
      <motion.div
        style={{ scaleX }}
        className="fixed inset-x-0 top-0 z-[90] h-[3px] origin-left bg-gradient-to-r from-brand via-brand-2 to-brand-3"
      />
      <motion.div style={{ background: bg }} className="pointer-events-none fixed inset-0 z-[1]" />
    </>
  );
}

/* ---------- Navbar ---------- */
export function Navbar({ path }: { path: string }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [drop, setDrop] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    setOpen(false);
    setDrop(false);
  }, [path]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const isActive = (to: string, children?: { to: string }[]) =>
    to === path || (children?.some((c) => c.to === path) ?? false);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ delay: intro.offset - 0.1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 sm:px-5"
      >
        <div
          className={cn(
            "flex w-full max-w-7xl items-center justify-between rounded-full px-5 transition-all duration-500",
            scrolled
              ? "glass h-16 bg-ink/70 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.6)]"
              : "h-20 border border-transparent"
          )}
        >
          <Link to="/" className="shrink-0">
            <img src={logoLight} alt="Next Step Solutions" className="h-11 w-auto" />
          </Link>

          <nav className="hidden items-center gap-1 xl:flex">
            {NAV.map((n) =>
              n.children ? (
                <div
                  key={n.label}
                  className="relative"
                  onMouseEnter={() => setDrop(true)}
                  onMouseLeave={() => setDrop(false)}
                >
                  <button
                    className={cn(
                      "flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium transition-colors",
                      isActive(n.to, n.children) ? "text-brand" : "text-slate-300 hover:text-white"
                    )}
                  >
                    {n.label}
                    <ChevronDown className={cn("h-4 w-4 transition-transform", drop && "rotate-180")} />
                  </button>
                  <AnimatePresence>
                    {drop && (
                      <motion.div
                        initial={{ opacity: 0, y: 12, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.97 }}
                        transition={{ duration: 0.2 }}
                        className="absolute left-1/2 top-full w-60 -translate-x-1/2 pt-3"
                      >
                        <div className="glass rounded-2xl bg-ink-2/95 p-2 shadow-2xl">
                          {n.children.map((c) => (
                            <Link
                              key={c.to}
                              to={c.to}
                              className={cn(
                                "block rounded-xl px-4 py-2.5 text-sm transition-colors hover:bg-brand/10 hover:text-brand",
                                c.to === path ? "text-brand" : "text-slate-300"
                              )}
                            >
                              {c.label}
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link
                  key={n.label}
                  to={n.to}
                  className={cn(
                    "relative rounded-full px-4 py-2 text-sm font-medium transition-colors",
                    isActive(n.to) ? "text-brand" : "text-slate-300 hover:text-white"
                  )}
                >
                  {isActive(n.to) && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-brand/10 ring-1 ring-brand/30"
                    />
                  )}
                  {n.label}
                </Link>
              )
            )}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={COMPANY.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-white sm:inline-flex"
            >
              <WhatsAppIcon className="h-4 w-4" /> Let’s Talk
            </a>
            <button
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className="grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/5 text-white xl:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: "circle(0% at 92% 6%)" }}
            animate={{ clipPath: "circle(150% at 92% 6%)" }}
            exit={{ clipPath: "circle(0% at 92% 6%)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[60] overflow-y-auto bg-ink-2 px-6 pb-10 pt-6 xl:hidden"
          >
            <div className="flex items-center justify-between">
              <img src={logoLight} alt="" className="h-11" />
              <button
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-10 flex flex-col gap-1">
              {NAV.map((n, i) => (
                <motion.div
                  key={n.label}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.25 + i * 0.05 }}
                >
                  <Link
                    to={n.to}
                    className="block py-2 font-display text-3xl font-bold text-white hover:text-brand"
                  >
                    {n.label}
                  </Link>
                  {n.children && (
                    <div className="mb-2 flex flex-wrap gap-2 pb-2">
                      {n.children.map((c) => (
                        <Link
                          key={c.to}
                          to={c.to}
                          className="rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm text-slate-300 hover:border-brand hover:text-brand"
                        >
                          {c.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* ---------- Floating buttons ---------- */
export function FloatingActions() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 600);
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-center gap-3">
      <AnimatePresence>
        {show && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Back to top"
            className="glass grid h-11 w-11 place-items-center rounded-full text-white hover:text-brand"
          >
            <ArrowUp className="h-5 w-5" />
          </motion.button>
        )}
      </AnimatePresence>
      <a
        href={COMPANY.whatsapp}
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp"
        className="relative grid h-14 w-14 place-items-center rounded-full bg-[#25d366] text-white shadow-lg shadow-[#25d366]/30"
      >
        <span className="absolute inset-0 animate-pulse-ring rounded-full bg-[#25d366]" />
        <WhatsAppIcon className="relative h-7 w-7" />
      </a>
    </div>
  );
}

/* ---------- Footer ---------- */
export function Footer() {
  return (
    <footer className="relative z-10 mt-10 overflow-hidden border-t border-white/10 bg-ink-2">
      <div className="pointer-events-none absolute -bottom-40 left-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-brand/10 blur-[120px]" />
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link to="/">
            <img src={logoLight} alt="Next Step Solutions" className="h-14" />
          </Link>
          <p className="mt-5 text-sm leading-relaxed text-slate-400">
            Every brand deserves to take its next step towards growth, innovation, and success.
          </p>
          <div className="mt-6 flex gap-3">
            {[
              { i: FacebookIcon, h: COMPANY.facebook, l: "Facebook" },
              { i: InstagramIcon, h: COMPANY.instagram, l: "Instagram" },
              { i: WhatsAppIcon, h: COMPANY.whatsapp, l: "WhatsApp" },
            ].map(({ i: I, h, l }) => (
              <a
                key={l}
                href={h}
                target="_blank"
                rel="noreferrer"
                aria-label={l}
                className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-slate-300 transition-all hover:-translate-y-1 hover:border-brand hover:bg-brand hover:text-ink"
              >
                <I className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="mb-5 text-sm font-bold uppercase tracking-widest text-white">Contact</h4>
          <ul className="space-y-4 text-sm text-slate-400">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
              <a href={COMPANY.map} target="_blank" rel="noreferrer" className="hover:text-brand">
                {COMPANY.address[0]}
                <br />
                {COMPANY.address[1]}
              </a>
            </li>
            {COMPANY.phones.map((p) => (
              <li key={p} className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                <a href={`tel:${p}`} className="hover:text-brand">
                  {p}
                </a>
              </li>
            ))}
            <li className="flex gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
              <a href={`mailto:${COMPANY.email}`} className="break-all hover:text-brand">
                {COMPANY.email}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="mb-5 text-sm font-bold uppercase tracking-widest text-white">Useful Links</h4>
          <ul className="space-y-3 text-sm text-slate-400">
            {[
              ["Home", "/"],
              ["About us", "/about"],
              ["Services", "/@services"],
              ["Portfolio", "/portfolio"],
              ["Reviews", "/reviews"],
              ["Contact", "/contact"],
            ].map(([l, t]) => (
              <li key={l}>
                <Link to={t} className="inline-block transition-all hover:translate-x-1 hover:text-brand">
                  {l}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-5 text-sm font-bold uppercase tracking-widest text-white">Our Services</h4>
          <ul className="space-y-3 text-sm text-slate-400">
            {[
              ["Social Media Management", "/services/social-media"],
              ["Paid Ads", "/services/paid-ads"],
              ["Web Design & Development", "/services/website"],
              ["Marketing Plans", "/services/marketing-plans"],
              ["Promo Video Production", "/services/media-production"],
            ].map(([l, t]) => (
              <li key={l}>
                <Link to={t} className="inline-block transition-all hover:translate-x-1 hover:text-brand">
                  {l}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-5 py-6 text-xs text-slate-500 sm:flex-row">
          <p>
            © 2025 <strong className="text-slate-300">Next Step Solutions</strong>. All Rights Reserved
          </p>
          <p>
            Designed & Developed by{" "}
            <a href={COMPANY.facebook} target="_blank" rel="noreferrer" className="text-brand hover:underline">
              Next Step Solutions Team
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

/* ---------- Page transition wrapper ---------- */
export function PageTransition({ children, id }: { children: ReactNode; id: string }) {
  return (
    <motion.main
      key={id}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-10 min-h-screen"
    >
      {children}
    </motion.main>
  );
}
