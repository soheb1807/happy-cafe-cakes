import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Plus } from "lucide-react";
import { CAKES_DATA } from "../data/cakesData";
import { useCart } from "../context/CartContext";

export default function SignatureSplitSection() {
  const featured = CAKES_DATA.slice(0, 5);
  const [activeIdx, setActiveIdx] = useState(0);
  const { addToCart } = useCart();
  const activeCake = featured[activeIdx];

  return (
    <section className="max-w-7xl mx-auto px-4 py-14 sm:py-20">
      {/* Heading */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-2 mb-6 sm:mb-12">
        <h2 className="font-serif text-3xl sm:text-5xl text-brand-dark leading-tight">
          The cakes we're{" "}
          <span className="italic text-brand-deep">known for.</span>
        </h2>
        <p className="text-xs sm:text-sm text-brand-dark/70 max-w-sm">
          Our five most-requested creations, baked fresh daily in Nipani.
        </p>
      </div>

      {/* MOBILE VIEW: Sleek Tabbed Single Card (Fits cleanly on 1 screen) */}
      <div className="lg:hidden">
        {/* Pill Number Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-3 mb-3 no-scrollbar">
          {featured.map((cake, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={cake.id}
                onClick={() => setActiveIdx(idx)}
                className={`px-3.5 py-2 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 transition-all ${
                  isActive
                    ? "bg-brand-deep text-white shadow-md shadow-brand-deep/25"
                    : "bg-white text-brand-dark/70 border border-brand-pastel"
                }`}
              >
                0{idx + 1} · {cake.name.split(" ")[0]}
              </button>
            );
          })}
        </div>

        {/* Animated Single Luxury Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCake.id}
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            className="bg-white rounded-3xl p-4 border border-brand-pastel shadow-lg"
          >
            <div className="relative aspect-[16/11] rounded-2xl overflow-hidden bg-brand-light">
              <img
                src={activeCake.image}
                alt={activeCake.name}
                className="w-full h-full object-cover"
              />
              <span className="absolute top-3 left-3 bg-white/95 backdrop-blur px-2.5 py-1 rounded-full text-[10px] font-bold text-brand-deep shadow">
                0{activeIdx + 1} · {activeCake.category}
              </span>
            </div>

            <div className="pt-4">
              <h3 className="font-serif text-2xl font-bold text-brand-dark leading-snug">
                {activeCake.name}
              </h3>
              <p className="text-xs text-brand-dark/65 mt-1.5 leading-relaxed line-clamp-2">
                {activeCake.description}
              </p>

              <div className="flex items-center justify-between mt-5 pt-4 border-t border-brand-pastel">
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-brand-dark/50 block">
                    Starting from
                  </span>
                  <span className="font-serif text-2xl font-bold text-brand-dark">
                    ₹{activeCake.price}
                  </span>
                </div>
                <button
                  onClick={() => addToCart(activeCake)}
                  className="inline-flex items-center gap-1.5 bg-brand-deep hover:bg-brand-dark text-white px-5 py-3 rounded-full text-xs font-bold tracking-wide shadow-md transition active:scale-95"
                >
                  <Plus size={15} /> ADD ITEM
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* DESKTOP VIEW: Original Sticky Split View */}
      <div className="hidden lg:grid lg:grid-cols-12 gap-10 items-start">
        {/* Sticky Left Preview Card */}
        <div className="lg:col-span-5 lg:sticky lg:top-28">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCake.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="bg-brand-light rounded-[2rem] p-6 border border-brand-pastel shadow-xl"
            >
              <div className="flex justify-between items-center mb-4">
                <span className="font-serif italic text-xl text-brand-deep">
                  0{activeIdx + 1}
                </span>
                <span className="text-xs uppercase tracking-widest text-brand-dark/50">
                  {activeCake.category}
                </span>
              </div>
              <div className="aspect-square rounded-2xl overflow-hidden bg-white shadow-inner">
                <img
                  src={activeCake.image}
                  alt={activeCake.name}
                  className="w-full h-full object-cover hover:scale-105 transition duration-500"
                />
              </div>
              <div className="flex items-center justify-between mt-6">
                <div>
                  <span className="text-xs text-brand-dark/50 block">
                    Starting from
                  </span>
                  <span className="font-serif text-2xl font-bold text-brand-dark">
                    ₹{activeCake.price}
                  </span>
                </div>
                <button
                  onClick={() => addToCart(activeCake)}
                  className="bg-brand-dark hover:bg-brand-deep text-white px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition"
                >
                  Order Now <ArrowRight size={14} />
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right Interactive List */}
        <div className="lg:col-span-7 divide-y divide-brand-pastel border-y border-brand-pastel">
          {featured.map((cake, idx) => {
            const isActive = idx === activeIdx;
            return (
              <div
                key={cake.id}
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => setActiveIdx(idx)}
                className={`py-7 px-4 cursor-pointer transition rounded-2xl flex items-center justify-between gap-4 ${
                  isActive ? "bg-brand-light/70" : "hover:bg-brand-light/30"
                }`}
              >
                <div>
                  <h3
                    className={`font-serif text-2xl xl:text-3xl transition ${
                      isActive
                        ? "text-brand-dark font-bold"
                        : "text-brand-dark/50"
                    }`}
                  >
                    {cake.name}
                  </h3>
                  <p className="text-xs text-brand-dark/60 mt-1 max-w-md">
                    {cake.description}
                  </p>
                </div>

                <div className="flex items-center gap-4 shrink-0">
                  <span className="font-serif text-lg font-bold text-brand-dark">
                    ₹{cake.price}
                  </span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      addToCart(cake);
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-brand-deep text-brand-deep hover:bg-brand-deep hover:text-white text-xs font-bold transition"
                  >
                    <Plus size={14} /> ADD ITEM
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
