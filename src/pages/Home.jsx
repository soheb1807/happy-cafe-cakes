import { useState, useRef } from "react";
import { Link } from "react-router-dom";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
} from "framer-motion";
import {
  Star,
  ArrowRight,
  ChevronDown,
  Sparkles,
  Cake,
  Heart,
  MessageCircle,
  ShoppingBag,
} from "lucide-react";

import { BUSINESS_CONFIG } from "../config/business";
import { CAKES_DATA } from "../data/cakesData";
import { CAFE_DATA } from "../data/cafeData";
import { useCart } from "../context/CartContext";

import QuickViewModal from "../components/QuickViewModal";
import Preloader from "../components/Preloader";
import MarqueeStrip from "../components/MarqueeStrip";
import OccasionShowcase from "../components/OccasionShowcase";
import SignatureSplitSection from "../components/SignatureSplitSection";
import DreamCakeCTA from "../components/DreamCakeCTA";

const QUICK_TABS = [
  "All",
  "Birthday Cakes",
  "Chocolate Cakes",
  "Designer Cakes",
  "Eggless Cakes",
];

const heroStagger = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.15 },
  },
};

const heroItem = {
  hidden: { opacity: 0, y: 26, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 130, damping: 18 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

const cardReveal = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: (idx) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 150,
      damping: 18,
      delay: idx * 0.05,
    },
  }),
};

export default function Home() {
  const { addToCart } = useCart();
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [activeTab, setActiveTab] = useState("All");
  const [videoReady, setVideoReady] = useState(false);

  // Top Scroll Progress Bar
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 26 });

  // Hero Parallax Scroll (smooth GPU transform)
  const heroRef = useRef(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const videoY = useTransform(heroScroll, [0, 1], ["0%", "15%"]);
  const textY = useTransform(heroScroll, [0, 1], ["0%", "22%"]);

  // Subtle 3D tilt (Desktop mouse only)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [5, -5]), {
    stiffness: 140,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-5, 5]), {
    stiffness: 140,
    damping: 20,
  });

  const handleMouseMove = (e) => {
    if (window.innerWidth < 1024) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const filteredCakes =
    activeTab === "All"
      ? CAKES_DATA.slice(0, 6)
      : activeTab === "Eggless Cakes"
        ? CAKES_DATA.filter((c) => c.eggless).slice(0, 6)
        : CAKES_DATA.filter((c) => c.category === activeTab).slice(0, 6);

  return (
    <div className="w-full max-w-full overflow-x-hidden bg-brand-cream relative">
      {/* Top Scroll Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-brand-pink via-brand-deep to-brand-gold origin-left z-50"
      />

      {/* 1. Curved Pastel Preloader */}
      <Preloader />

      {/* 2. Smooth Pastel Video Hero (Edge-to-Edge Mobile & Desktop) */}
      <section
        ref={heroRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative w-full h-[84svh] sm:h-[90vh] min-h-[520px] max-h-[860px] flex items-center justify-center overflow-hidden bg-brand-light [perspective:1200px]"
      >
        {/* Smooth Fade-In Strawberry Cake Video */}
        <motion.video
          style={{ y: videoY }}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          onCanPlayThrough={() => setVideoReady(true)}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: videoReady ? 1 : 0, scale: 1.03 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          poster="https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=1600&q=80"
          className="absolute inset-0 w-full min-w-full h-full min-h-full object-cover object-center will-change-transform"
        >
          <source src="/videos/hero.mp4" type="video/mp4" />
        </motion.video>

        {/* Warm Rose-Navy Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/75 via-brand-dark/28 to-brand-dark/20 pointer-events-none" />

        {/* Soft Pink Ambient Bottom Glow */}
        <motion.div
          animate={{ opacity: [0.3, 0.5, 0.3], scale: [1, 1.08, 1] }}
          transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
          className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-[280px] sm:w-[580px] h-[160px] sm:h-[240px] bg-brand-pink/40 blur-[90px] pointer-events-none"
        />

        {/* Floating Glassy Desktop Badges */}
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut" }}
          className="hidden lg:flex items-center gap-2 absolute top-28 left-12 z-20 bg-white/25 backdrop-blur-xl text-white px-4 py-2.5 rounded-2xl shadow-2xl border border-white/40"
        >
          <Cake size={18} className="text-brand-pastel" />
          <span className="text-xs font-bold">Freshly Baked Daily</span>
        </motion.div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
          className="hidden lg:flex items-center gap-2 absolute bottom-28 right-12 z-20 bg-white/25 backdrop-blur-xl text-white px-4 py-2.5 rounded-2xl shadow-2xl border border-white/40"
        >
          <Star size={18} fill="#C89B3C" className="text-brand-gold" />
          <span className="text-xs font-bold">
            {BUSINESS_CONFIG.rating}/5 ({BUSINESS_CONFIG.reviewCount} Reviews)
          </span>
        </motion.div>

        {/* Center Hero Content */}
        <motion.div
          style={{ y: textY, rotateX, rotateY, transformStyle: "preserve-3d" }}
          variants={heroStagger}
          initial="hidden"
          animate="visible"
          className="relative z-10 w-full text-center text-white px-5 max-w-4xl mx-auto"
        >
          <motion.div
            variants={heroItem}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-xl border border-white/30 text-[10px] sm:text-xs uppercase tracking-[0.2em] text-brand-pastel mb-4 shadow-lg"
          >
            <Sparkles size={12} /> Nipani's Cake Boutique & Cafe
          </motion.div>

          <motion.h1
            variants={heroItem}
            className="font-serif text-[2.15rem] sm:text-6xl md:text-7xl font-bold tracking-wide drop-shadow-2xl leading-[1.08]"
          >
            {BUSINESS_CONFIG.name}
          </motion.h1>

          <motion.p
            variants={heroItem}
            className="font-serif italic text-lg sm:text-2xl md:text-3xl text-brand-pastel mt-3 drop-shadow"
          >
            "{BUSINESS_CONFIG.tagline}"
          </motion.p>

          <motion.p
            variants={heroItem}
            className="text-xs sm:text-base text-white/90 mt-3 max-w-lg mx-auto leading-relaxed drop-shadow"
          >
            {BUSINESS_CONFIG.subTagline}
          </motion.p>

          {/* Compact Mobile Glassy Trust Pills */}
          <motion.div
            variants={heroItem}
            className="flex lg:hidden justify-center gap-2 mt-4"
          >
            <span className="inline-flex items-center gap-1 bg-white/15 backdrop-blur-lg border border-white/25 px-3 py-1 rounded-full text-[11px] font-medium">
              <Star size={12} fill="#C89B3C" className="text-brand-gold" />{" "}
              {BUSINESS_CONFIG.rating}/5
            </span>
            <span className="inline-flex items-center gap-1 bg-white/15 backdrop-blur-lg border border-white/25 px-3 py-1 rounded-full text-[11px] font-medium">
              <Heart
                size={12}
                fill="currentColor"
                className="text-brand-pink"
              />{" "}
              Eggless Options
            </span>
          </motion.div>

          {/* Responsive CTAs */}
          <motion.div
            variants={heroItem}
            className="flex flex-col sm:flex-row justify-center gap-3 mt-7 max-w-[260px] sm:max-w-none mx-auto"
          >
            <Link
              to="/cakes"
              className="group bg-brand-pink hover:bg-brand-deep text-white font-bold px-7 py-3.5 rounded-full transition shadow-xl shadow-brand-pink/35 inline-flex items-center justify-center gap-2 text-sm active:scale-95 border border-white/20"
            >
              Explore Cakes
              <ArrowRight
                size={16}
                className="group-hover:translate-x-1 transition-transform"
              />
            </Link>
            <Link
              to="/cafe"
              className="bg-white/20 hover:bg-white/30 backdrop-blur-xl text-white border border-white/40 font-semibold px-7 py-3.5 rounded-full transition shadow-xl text-sm inline-flex items-center justify-center active:scale-95"
            >
              Discover Our Cafe
            </Link>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.6 }}
          className="absolute bottom-5 left-1/2 -translate-x-1/2 z-10 text-white/80 flex flex-col items-center gap-0.5 pointer-events-none"
        >
          <span className="text-[9px] uppercase tracking-[0.25em]">Scroll</span>
          <ChevronDown size={16} />
        </motion.div>
      </section>

      {/* 3. Light Marquee Ticker */}
      <MarqueeStrip />

      {/* 4. Glassy Interactive Cake Boutique Grid */}
      <section className="relative w-full overflow-hidden py-14 sm:py-20">
        <div className="absolute top-24 left-0 w-72 h-72 bg-brand-pink/20 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-10 right-0 w-80 h-80 bg-brand-pastel/60 rounded-full blur-[100px] pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            variants={fadeUp}
            className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6"
          >
            <div>
              <span className="text-brand-deep text-[11px] font-semibold uppercase tracking-[0.2em]">
                Freshly Baked Daily
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl text-brand-dark mt-1.5 leading-tight">
                Cakes loved{" "}
                <span className="italic text-brand-deep">by many</span>
              </h2>
            </div>
            <Link
              to="/cakes"
              className="inline-flex items-center gap-1.5 text-brand-deep font-semibold text-xs sm:text-sm hover:gap-2.5 transition-all"
            >
              See All Cakes <ArrowRight size={15} />
            </Link>
          </motion.div>

          {/* Glassy Swipeable Category Filter Pills (No negative margin overflow) */}
          <div className="flex gap-2 overflow-x-auto pb-3 mb-6 no-scrollbar">
            {QUICK_TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all shrink-0 backdrop-blur-md active:scale-95 ${
                  activeTab === tab
                    ? "bg-brand-deep text-white shadow-lg shadow-brand-deep/25 border border-white/30"
                    : "bg-white/65 text-brand-dark/80 border border-white/90 hover:bg-white shadow-sm"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Glassy Animated Cake Cards (2-Col Mobile / 3-Col Desktop) */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3.5 sm:gap-6">
            {filteredCakes.map((cake, idx) => {
              const waText = encodeURIComponent(
                `Hello ${BUSINESS_CONFIG.name}! I want to order *${cake.name}* (₹${cake.price}).`,
              );
              return (
                <motion.div
                  key={cake.id}
                  custom={idx}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.12 }}
                  variants={cardReveal}
                  whileHover={{ y: -8, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 260, damping: 18 }}
                  className="group relative bg-white/65 backdrop-blur-xl rounded-2xl sm:rounded-3xl p-2 sm:p-3 border border-white/85 shadow-[0_8px_30px_rgb(244,115,146,0.12)] hover:shadow-[0_18px_40px_rgb(212,67,101,0.22)] transition-shadow flex flex-col overflow-hidden"
                >
                  <div className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/35 to-transparent" />

                  <div
                    onClick={() => setSelectedProduct(cake)}
                    className="relative aspect-square rounded-xl sm:rounded-2xl overflow-hidden bg-brand-light/70 cursor-pointer"
                  >
                    <img
                      src={cake.image}
                      alt={cake.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    {cake.bestseller && (
                      <span className="absolute top-2 left-2 bg-brand-deep/90 backdrop-blur-md text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full shadow border border-white/25">
                        Bestseller
                      </span>
                    )}
                  </div>

                  <div className="pt-2.5 sm:pt-3.5 px-1 flex-1 flex flex-col">
                    <h3 className="font-serif text-sm sm:text-lg font-bold text-brand-dark line-clamp-1">
                      {cake.name}
                    </h3>
                    <p className="text-brand-deep font-bold text-sm sm:text-lg mt-0.5">
                      ₹{cake.price}
                    </p>

                    <div className="flex gap-1.5 sm:gap-2 mt-auto pt-2.5">
                      <motion.button
                        whileTap={{ scale: 0.92 }}
                        onClick={() => addToCart(cake)}
                        className="flex-1 bg-brand-pink hover:bg-brand-deep text-white text-[11px] sm:text-xs font-semibold py-2 sm:py-2.5 rounded-xl flex items-center justify-center gap-1 transition shadow-sm"
                      >
                        <ShoppingBag size={13} /> Add
                      </motion.button>
                      <motion.a
                        whileTap={{ scale: 0.92 }}
                        href={`${BUSINESS_CONFIG.whatsappLink}?text=${waText}`}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2 sm:p-2.5 bg-green-500 hover:bg-green-600 text-white rounded-xl transition shrink-0 shadow-sm"
                        title="Order on WhatsApp"
                      >
                        <MessageCircle size={15} />
                      </motion.a>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Dark Marquee Divider */}
      <MarqueeStrip
        dark
        items={[
          "Fresh Pizzas & Snacks",
          "Signature Cold Frappés",
          "Cozy Cafe Experience",
          "Same Cart Checkout",
          "Order Direct on WhatsApp",
        ]}
      />

      {/* 6. Cakes for Every Occasion Switcher */}
      <OccasionShowcase />

      {/* 7. Signature Split View ("The cakes we're known for") */}
      <SignatureSplitSection />

      {/* 8. Glassy Cafe Specials (Mobile Swipe / Desktop Grid) */}
      <section className="relative w-full bg-gradient-to-br from-brand-light/80 via-white/50 to-brand-pastel/40 py-14 sm:py-20 border-y border-white/80 overflow-hidden">
        <div className="absolute -top-20 right-10 w-72 h-72 bg-brand-pink/20 rounded-full blur-[100px] pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            variants={fadeUp}
            className="flex items-end justify-between gap-4 mb-6"
          >
            <div>
              <span className="text-brand-deep text-[11px] font-semibold uppercase tracking-[0.2em]">
                Sample Menu
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl text-brand-dark mt-1 leading-tight">
                Cafe <span className="italic text-brand-deep">Specials</span>
              </h2>
            </div>
            <Link
              to="/cafe"
              className="inline-flex items-center gap-1 text-brand-deep font-semibold text-xs sm:text-sm hover:underline shrink-0"
            >
              Full Menu <ArrowRight size={14} />
            </Link>
          </motion.div>

          <div className="flex overflow-x-auto sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 pb-4 sm:pb-0 snap-x snap-mandatory no-scrollbar">
            {CAFE_DATA.slice(0, 3).map((item, idx) => (
              <motion.div
                key={item.id}
                custom={idx}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                variants={cardReveal}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group relative min-w-[78vw] sm:min-w-0 snap-start bg-white/65 backdrop-blur-xl rounded-3xl p-3 border border-white/85 shadow-[0_8px_30px_rgb(244,115,146,0.12)] hover:shadow-[0_18px_40px_rgb(212,67,101,0.2)] transition-shadow flex flex-col overflow-hidden"
              >
                <div className="aspect-[16/11] rounded-2xl overflow-hidden bg-brand-light">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <div className="pt-3 px-1 flex-1 flex flex-col">
                  <h3 className="font-serif text-lg font-bold text-brand-dark">
                    {item.name}
                  </h3>
                  <p className="text-xs text-brand-dark/65 mt-1 line-clamp-2">
                    {item.description}
                  </p>
                  <div className="flex items-center justify-between mt-auto pt-3">
                    <span className="text-brand-deep font-bold text-lg">
                      ₹{item.price}
                    </span>
                    <motion.button
                      whileTap={{ scale: 0.92 }}
                      onClick={() => addToCart(item)}
                      className="bg-brand-pink hover:bg-brand-deep text-white text-xs font-semibold px-4 py-2 rounded-full transition shadow-sm"
                    >
                      + Add to Cart
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Glassy Google Rating Banner */}
      <section className="relative w-full overflow-hidden py-14 sm:py-20 text-center">
        <div className="absolute inset-x-10 top-1/2 -translate-y-1/2 h-32 bg-brand-pink/25 blur-[90px] rounded-full pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            whileHover={{ y: -6, scale: 1.01 }}
            className="bg-white/65 backdrop-blur-xl rounded-[2rem] p-7 sm:p-10 border border-white/85 shadow-[0_12px_40px_rgb(244,115,146,0.16)]"
          >
            <div className="flex justify-center gap-1.5 text-brand-gold mb-3">
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0, rotate: -15 }}
                  whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: i * 0.08,
                    type: "spring",
                    stiffness: 220,
                  }}
                >
                  <Star fill="currentColor" size={24} />
                </motion.div>
              ))}
            </div>
            <h3 className="font-serif text-2xl sm:text-4xl font-bold text-brand-dark">
              {BUSINESS_CONFIG.rating}/5 Google Rating
            </h3>
            <p className="text-brand-dark/70 mt-2 text-xs sm:text-base">
              Based on {BUSINESS_CONFIG.reviewCount} Google Reviews in Nipani
            </p>
          </motion.div>
        </div>
      </section>

      {/* 10. Create Your Dream Cake CTA */}
      <DreamCakeCTA />

      {/* Product Quick View Modal */}
      <QuickViewModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={addToCart}
      />
    </div>
  );
}
