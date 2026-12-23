import { useEffect, type ComponentType } from "react";
import { AnimatePresence } from "motion/react";
import { useRoute } from "./router";
import { Effects, Footer, FloatingActions, Navbar, PageTransition, Preloader } from "./components/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Portfolio from "./pages/Portfolio";
import Reviews from "./pages/Reviews";
import { SocialMedia, PaidAds, Website, MarketingPlans, MediaProduction } from "./pages/Services";
import { Reels, Designs } from "./pages/Media";

const ROUTES: Record<string, ComponentType> = {
  "/": Home,
  "/about": About,
  "/contact": Contact,
  "/portfolio": Portfolio,
  "/reviews": Reviews,
  "/services/social-media": SocialMedia,
  "/services/paid-ads": PaidAds,
  "/services/website": Website,
  "/services/marketing-plans": MarketingPlans,
  "/services/media-production": MediaProduction,
  "/media/reels": Reels,
  "/media/design": Designs,
};

export default function App() {
  const { path, section } = useRoute();
  const Page = ROUTES[path] ?? Home;
  const key = ROUTES[path] ? path : "/";

  useEffect(() => {
    if (section) {
      const t = setTimeout(() => {
        document.getElementById(section)?.scrollIntoView({ behavior: "smooth" });
      }, 700);
      return () => clearTimeout(t);
    }
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [path, section]);

  return (
    <div className="relative min-h-screen bg-ink">
      <Preloader />
      <Effects />
      <Navbar path={path} />
      <AnimatePresence mode="wait" initial={false}>
        <PageTransition id={key} key={key}>
          <Page />
        </PageTransition>
      </AnimatePresence>
      <Footer />
      <FloatingActions />
    </div>
  );
}
