import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Coffee,
  ShoppingBag,
  MessageCircle,
  Eye,
  X,
  Flame,
} from "lucide-react";

import { CAFE_CATEGORIES, CAFE_DATA } from "../data/cafeData";
import { BUSINESS_CONFIG } from "../config/business";
import { useCart } from "../context/CartContext";
import QuickViewModal from "../components/QuickViewModal";

const cardVariants = {
  hidden: { opacity: 0, y: 26, scale: 0.94 },
  visible: (idx) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 160,
      damping: 18,
      delay: idx * 0.05,
    },
  }),
  exit: { opacity: 0, scale: 0.92, transition: { duration: 0.2 } },
};

export default function CafePage() {
  const [activeCat, setActiveCat] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [bestsellerOnly, setBestsellerOnly] = useState(false);
  const [selected, setSelected] = useState(null);
  const { addToCart } = useCart();

  const filtered = useMemo(() => {
    return CAFE_DATA.filter((item) => {
      const matchesCat = activeCat === "All" || item.category === activeCat;
      const matchesBest = bestsellerOnly ? item.bestseller : true;
      const matchesSearch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description?.toLowerCase().includes(searchQuery.toLowerCase());

      return matchesCat && matchesBest && matchesSearch;
    });
  }, [activeCat, bestsellerOnly, searchQuery]);

  return (
    <section className="relative min-h-screen overflow-x-hidden bg-brand-cream pb-20">
      {/* Ambient Pastel Glow Blobs */}
      <div className="absolute top-12 -right-24 w-80 h-80 bg-brand-pink/20 rounded-full blur-[110px] pointer-events-none" />
      <div className="absolute top-80 -left-24 w-96 h-96 bg-brand-pastel/70 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 pt-8 sm:pt-12">
        {/* Glassy Cafe Hero Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="relative overflow-hidden text-center mb-8 sm:mb-10 bg-gradient-to-br from-brand-light/90 via-white/70 to-brand-pastel/60 backdrop-blur-xl rounded-[2rem] py-10 sm:py-14 px-5 border border-white/90 shadow-[0_12px_40px_rgb(244,115,146,0.14)]"
        >
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-brand-pastel text-brand-deep text-[10px] sm:text-xs font-semibold uppercase tracking-[0.2em] shadow-sm">
            <Coffee size={13} /> Sample Presentation Menu
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-brand-dark mt-4 leading-tight">
            Cafe <span className="italic text-brand-deep">Experience</span>
          </h1>
          <p className="text-brand-dark/70 text-xs sm:text-base mt-3 max-w-xl mx-auto leading-relaxed">
            Pizzas, snacks, cold frappés &amp; cafe specials — shares the exact
            same shopping cart with cakes.
          </p>
        </motion.div>

        {/* Glassy Search + Popular Toggle Bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-col sm:flex-row gap-3 max-w-2xl mx-auto mb-6"
        >
          <div className="relative flex-1">
            <Search
              size={17}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-dark/45"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search pizza, fries, frappé, pasta..."
              className="w-full pl-11 pr-10 py-3 rounded-2xl bg-white/75 backdrop-blur-xl border border-white/90 shadow-sm text-sm text-brand-dark placeholder:text-brand-dark/45 focus:outline-none focus:ring-2 focus:ring-brand-pink/50"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-dark/45 hover:text-brand-deep"
                aria-label="Clear search"
              >
                <X size={16} />
              </button>
            )}
          </div>

          <button
            onClick={() => setBestsellerOnly((prev) => !prev)}
            className={`px-5 py-3 rounded-2xl text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-all backdrop-blur-xl border shadow-sm active:scale-95 shrink-0 ${
              bestsellerOnly
                ? "bg-brand-deep text-white border-brand-deep shadow-brand-deep/20"
                : "bg-white/75 text-brand-dark border-white/90 hover:bg-white"
            }`}
          >
            <Flame
              size={15}
              fill={bestsellerOnly ? "currentColor" : "none"}
              className={bestsellerOnly ? "text-white" : "text-brand-deep"}
            />
            Popular Only
          </button>
        </motion.div>

        {/* Swipeable Glassy Category Filter Pills */}
        <div className="flex gap-2 overflow-x-auto pb-4 mb-6 justify-start md:justify-center no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0">
          {CAFE_CATEGORIES.map((cat) => {
            const isActive = activeCat === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCat(cat)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-all backdrop-blur-md active:scale-95 ${
                  isActive
                    ? "bg-brand-deep text-white shadow-lg shadow-brand-deep/25 border border-white/25"
                    : "bg-white/65 border border-white/90 text-brand-dark/80 hover:bg-white shadow-sm"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Result Count & Reset */}
        <div className="flex items-center justify-between mb-5 px-1">
          <p className="text-xs sm:text-sm text-brand-dark/65">
            Showing{" "}
            <span className="font-bold text-brand-dark">{filtered.length}</span>{" "}
            {filtered.length === 1 ? "item" : "items"}
          </p>
          {(activeCat !== "All" || searchQuery || bestsellerOnly) && (
            <button
              onClick={() => {
                setActiveCat("All");
                setSearchQuery("");
                setBestsellerOnly(false);
              }}
              className="text-xs font-semibold text-brand-deep hover:underline"
            >
              Reset Filters
            </button>
          )}
        </div>

        {/* 3D Glassy Food Grid (2-Col Mobile / 2-Col Tablet / 3-Col Desktop) */}
        {filtered.length === 0 ? (
          <div className="text-center py-16 bg-white/60 backdrop-blur-xl rounded-3xl border border-white/80">
            <p className="font-serif text-2xl text-brand-dark">
              No items found
            </p>
            <p className="text-xs sm:text-sm text-brand-dark/60 mt-1">
              Try a different category or search term.
            </p>
          </div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-6 [perspective:1200px]"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((item, idx) => {
                const waText = encodeURIComponent(
                  `Hello ${BUSINESS_CONFIG.name}! I want to order from Cafe: *${item.name}* (₹${item.price}).`,
                );

                return (
                  <motion.div
                    layout
                    key={item.id}
                    custom={idx}
                    variants={cardVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    whileHover={{ y: -8, scale: 1.02 }}
                    transition={{ type: "spring", stiffness: 260, damping: 18 }}
                    className="group relative bg-white/65 backdrop-blur-xl rounded-2xl sm:rounded-3xl p-2 sm:p-3 border border-white/85 shadow-[0_8px_30px_rgb(244,115,146,0.12)] hover:shadow-[0_18px_40px_rgb(212,67,101,0.22)] transition-shadow flex flex-col overflow-hidden"
                  >
                    {/* Glass Shine Sweep on Hover */}
                    <div className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/40 to-transparent" />

                    {/* Food Image */}
                    <div
                      onClick={() => setSelected(item)}
                      className="relative aspect-[4/3] rounded-xl sm:rounded-2xl overflow-hidden bg-brand-light/70 cursor-pointer"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />

                      {item.bestseller && (
                        <span className="absolute top-2 left-2 bg-brand-deep/90 backdrop-blur-md text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow border border-white/25">
                          Popular
                        </span>
                      )}

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelected(item);
                        }}
                        className="hidden sm:flex absolute bottom-2.5 right-2.5 bg-white/90 hover:bg-brand-pink hover:text-white text-brand-dark p-2 rounded-full shadow transition opacity-0 group-hover:opacity-100"
                        title="Quick View"
                      >
                        <Eye size={16} />
                      </button>
                    </div>

                    {/* Details */}
                    <div className="pt-2.5 sm:pt-3.5 px-1 flex-1 flex flex-col">
                      <span className="text-[10px] uppercase tracking-wider text-brand-dark/50 line-clamp-1">
                        {item.category}
                      </span>
                      <h3 className="font-serif text-sm sm:text-lg font-bold text-brand-dark line-clamp-1 mt-0.5">
                        {item.name}
                      </h3>
                      <p className="hidden sm:block text-xs text-brand-dark/65 mt-1 line-clamp-2">
                        {item.description}
                      </p>
                      <p className="text-brand-deep font-bold text-sm sm:text-lg mt-1">
                        ₹{item.price}
                      </p>

                      {/* Action Buttons */}
                      <div className="flex gap-1.5 sm:gap-2 mt-auto pt-2.5">
                        <motion.button
                          whileTap={{ scale: 0.92 }}
                          onClick={() => addToCart(item)}
                          className="flex-1 bg-brand-pink/90 hover:bg-brand-deep text-white text-[11px] sm:text-xs font-semibold py-2 sm:py-2.5 rounded-xl flex items-center justify-center gap-1 transition shadow-sm"
                        >
                          <ShoppingBag size={13} /> Add
                        </motion.button>
                        <motion.a
                          whileTap={{ scale: 0.92 }}
                          href={`${BUSINESS_CONFIG.whatsappLink}?text=${waText}`}
                          target="_blank"
                          rel="noreferrer"
                          className="p-2 sm:p-2.5 bg-green-500/90 hover:bg-green-600 text-white rounded-xl transition shrink-0 shadow-sm"
                          title="Order on WhatsApp"
                        >
                          <MessageCircle size={15} />
                        </motion.a>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      <QuickViewModal
        product={selected}
        onClose={() => setSelected(null)}
        onAddToCart={addToCart}
      />
    </section>
  );
}
