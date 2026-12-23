const g = import.meta.glob("./assets/design/*.webp", { eager: true, import: "default" }) as Record<string, string>;
const c = import.meta.glob("./assets/clients/*.webp", { eager: true, import: "default" }) as Record<string, string>;
const t = import.meta.glob("./assets/team/*.webp", { eager: true, import: "default" }) as Record<string, string>;
const r = import.meta.glob("./assets/testimonials/*.webp", { eager: true, import: "default" }) as Record<string, string>;
const a = import.meta.glob("./assets/*.{webp,png}", { eager: true, import: "default" }) as Record<string, string>;

const pick = (m: Record<string, string>, name: string) => {
  const k = Object.keys(m).find((p) => p.endsWith("/" + name));
  if (!k) throw new Error("missing asset " + name);
  return m[k];
};

export const img = (name: string) => pick(a, name);

export const COMPANY = {
  name: "Next Step Solutions",
  email: "Nextstepsolutions86@gmail.com",
  phones: ["+201507004118", "+966545570538"],
  address: ["El Kother Streat", "Red Sea, Hurghada"],
  facebook: "https://www.facebook.com/61551716384706",
  instagram: "https://www.instagram.com/nextstep.solutions.1/",
  map: "https://maps.app.goo.gl/69oBhUvF48UoqfVt7",
  video: "https://www.facebook.com/61551716384706/videos/3055338107965047/",
  videoEmbed:
    "https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2F61551716384706%2Fvideos%2F3055338107965047%2F&show_text=false&width=500&t=0",
  whatsapp:
    "https://wa.me/201507004118?text=" + encodeURIComponent("مرحبًا، أود الاستفسار عن خدماتكم."),
  formspree: "https://formspree.io/f/mkgvnqjo",
};

export const NAV = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  {
    label: "Services",
    to: "/@services",
    children: [
      { label: "Social Media", to: "/services/social-media" },
      { label: "Paid ADS", to: "/services/paid-ads" },
      { label: "Website", to: "/services/website" },
      { label: "Marketing Plans", to: "/services/marketing-plans" },
      { label: "Media Production", to: "/services/media-production" },
    ],
  },
  { label: "Portfolio", to: "/portfolio" },
  { label: "Team", to: "/@team" },
  { label: "Contact", to: "/contact" },
  { label: "Reviews", to: "/reviews" },
];

export const HERO_SLIDES = [pick(a, "company.webp"), pick(a, "company2.webp"), pick(a, "company3.webp")];

export const SERVICES = [
  { title: "Social Media Page Creation", text: "Professional setup of pages that reflect your brand identity and attract the right audience.", icon: "pages", to: "/services/social-media" },
  { title: "Visual Identity", text: "Logos, colors, and guidelines to build a strong and consistent visual identity.", icon: "palette", to: "/services/social-media" },
  { title: "Social Media Designs", text: "Creative visuals optimized for each platform to increase engagement.", icon: "design", to: "/media/design" },
  { title: "Content Writing", text: "Engaging content for posts, blogs, and campaigns tailored to your audience.", icon: "pen", to: "/services/social-media" },
  { title: "Marketing Plan", text: "A complete roadmap with goals, audience, and strategies for maximum impact.", icon: "map", to: "/services/marketing-plans" },
  { title: "Marketing Strategy", text: "Long-term strategies based on research and positioning to grow your brand.", icon: "chess", to: "/services/marketing-plans" },
  { title: "Paid Ads Management", text: "Effective ad campaigns on Facebook, Instagram, and Google to maximize ROI.", icon: "target", to: "/services/paid-ads" },
  { title: "Product Photography", text: "High-quality photography that showcases products to attract customers.", icon: "camera", to: "/services/media-production" },
  { title: "Review Video Production", text: "Authentic videos that build trust and influence customer decisions.", icon: "video", to: "/media/reels" },
  { title: "E-Commerce Store Design", text: "Custom online shops with secure payment and smooth navigation.", icon: "cart", to: "/services/website" },
  { title: "SME Support", text: "Affordable marketing solutions designed for small and medium businesses.", icon: "rocket", to: "/services/social-media" },
];

export const WHY = [
  { n: "01", title: "Seamless Experience", text: "Our smart systems make working with us easy and hassle-free, anytime and anywhere." },
  { n: "02", title: "Trusted Partner", text: "We work with certified agencies and partners to guarantee safe, reliable, and quality results." },
  { n: "03", title: "Personalized Solutions", text: "From startups to established brands, we customize packages that match every business’s needs." },
];

export const STATS = [
  { value: 2000, suffix: "+", label: "Happy Clients", sub: "Trusted by brands worldwide" },
  { value: 300, suffix: "+", label: "Successful Campaigns", sub: "Memorable results delivered" },
  { value: 24, suffix: "/7", label: "Support Hours", sub: "Always available for your needs" },
  { value: 150, suffix: "+", label: "Partners", sub: "Agencies & businesses" },
  { value: 350, suffix: "+", label: "Websites & Campaigns", sub: "Built and launched successfully" },
];

export const TEAM = [
  { name: "Mahmoud Ali", role: "Software Developer", img: pick(t, "team2.webp"), links: { tiktok: "https://www.tiktok.com/@mohamedhassany29", facebook: "https://www.facebook.com/mahmoud.ali.762594/", instagram: "https://www.instagram.com/mahmoud.ali._.2000/" } },
  { name: "Mohamed Hassany", role: "CEO & Founder", bio: "With strong leadership, Mohamed drives the company’s vision and growth.", img: pick(t, "founder11.webp"), links: { tiktok: "https://www.tiktok.com/@mohamedhassany29", facebook: "https://www.facebook.com/share/1CBqyAD8e5/", instagram: "https://www.instagram.com/mohamed7assany" } },
  { name: "Hajer Ezz", role: "Social Media Specialist", img: pick(t, "team3.webp") },
  { name: "Sara Wael", role: "Media Byer", img: pick(t, "team-4.webp") },
  { name: "Jhon Yoen", role: "Content Creator", img: pick(t, "team-3.webp") },
  { name: "Aleic Trave", role: "Graphic Designer", img: pick(t, "team-6.webp") },
] as { name: string; role: string; bio?: string; img: string; links?: { tiktok: string; facebook: string; instagram: string } }[];

const clientNames: Record<number, string> = {
  1: "Hurghada Expert Real Estate", 2: "Tito Travel", 3: "SOLIMANI COFFEE", 4: "Plaza Real Estate & Marketing",
  5: "TAJAWAL TRAVEL", 6: "Selina Egypt Tour", 7: "El Askary Real Estate", 8: "Windoor Home", 9: "Golden Sands Egypt",
  10: "Eetal Tours", 11: "Women World Spa & Beauty", 12: "Plaza Real Estate & Marketing", 13: "HST Real Estate",
  14: "VICTORIA TRAVEL", 15: "THE BRITISH CENTER TRAINING AND COURSES", 16: "MEDICAL Care",
  17: "DR USAMA MOHAMED OBSTETRICS AND GYNECOLOGIST", 18: "HURGHADA SKY TOUR", 19: "الأوروبي للتلمذة الثانوية",
  20: "SER ALJAMAL COSMETIC TRADING", 21: "AQEL LEGAL TECH SOLUTIONS", 22: "YALLA TRAVEL", 23: "Cardamon Cafe",
  24: "Faris Girgis Architectural", 25: "Thanaya dental care", 26: "Dr Abanoub Malki", 27: "Hadaf Academy",
  28: "BeBo Tours", 29: "Our Client", 30: "M.T المتحدة", 31: "EGHOLIDAY",
};

export const CLIENTS = Array.from({ length: 31 }, (_, i) => i + 1).map((n) => ({
  name: clientNames[n],
  img: pick(c, `client${n}.webp`),
}));

export const DESIGNS = Array.from({ length: 39 }, (_, i) => ({ img: pick(g, `d${i + 1}.webp`), n: i + 1 }));

export const WEBSITES = [
  { name: "egyptsoultravel", text: "A modern travel and tour systems", url: "https://en.egyptsoultravel.com/cairo", img: img("web1.webp") },
  { name: "EAGLETRAVELEGYPT", text: "An innovative travel and tour booking platform", url: "https://eagletravelegypt.net/", img: img("web2.webp") },
  { name: "egyptiansuntours", text: "Smart solution for organizing trips and tours", url: "https://egyptiansuntours.com/", img: img("web3.webp") },
  { name: "aegyptustours", text: "A complete system for travel planning and management", url: "https://www.aegyptustours.com/", img: img("web4.webp") },
  { name: "egyptsharmtravel", text: "Modern digital platform for tourism and travel services", url: "https://egyptsharmtravel.com/", img: img("web5.webp") },
  { name: "ana-tours", text: "Digital tourism system designed for modern travelers", url: "https://www.ana-tours.com/", img: img("web6.webp") },
];

export const REELS = [
  { title: "Video Ad", url: "https://www.instagram.com/reel/DOBuqygDOrk/", img: img("reel1.webp") },
  { title: "Video Marketing", url: "https://www.instagram.com/p/DOCHFumjLJs/", img: img("reel2.webp") },
  { title: "Video Ad", url: "https://www.instagram.com/p/DOBuqygDOrk/", img: img("reel3.webp") },
  { title: "Video Ad", url: "https://www.instagram.com/p/DGt_ZbxM0-9/", img: img("reel4.webp") },
];

export const PLANS = [
  { name: "Marketing Package 1", price: "6,000", img: img("port4.webp"), tone: "from-rose-500/30" },
  { name: "Marketing Package 2", price: "10,000", img: img("port2.webp"), tone: "from-amber-400/30", popular: true },
  { name: "Marketing Package 3", price: "15,000", img: img("port3.webp"), tone: "from-teal-400/30" },
];

export const MEDIA = [
  { title: "Video Production", text: "Professional ad & promotional videos tailored to engage your audience and showcase your brand story.", img: img("media1.webp"), to: "/media/reels" },
  { title: "Social Media Design", text: "High-quality product, lifestyle, and event photography designed to capture moments and tell stories.", img: img("media2.webp"), to: "/media/design" },
  { title: "Podcast Production", text: "From recording to editing, we help you produce professional podcasts that connect with your audience.", img: img("media5.webp") },
];

export const TESTIMONIALS = [
  { name: "Ahmed Khaled", role: "Business Owner", text: "Next Step Solutions helped us grow our online presence with smart strategies and excellent execution.", img: pick(r, "t1.webp") },
  { name: "Sara Wilson", role: "Designer", text: "Professional team, excellent support, and innovative ideas! Highly recommended.", img: pick(r, "t2.webp") },
  { name: "Neveen Mina", role: "Entrepreneur", text: "Their creative solutions took our brand to the next level. Truly outstanding work.", img: pick(r, "t3.webp") },
];
