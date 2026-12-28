import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const OCCASIONS = [
  {
    id: "01",
    title: "Birthdays",
    desc: "Make every birthday unforgettable with freshly baked custom cakes.",
    price: "₹549",
    image:
      "https://images.unsplash.com/photo-1535141192574-5d4897c12636?w=900&q=80",
  },
  {
    id: "02",
    title: "Anniversaries",
    desc: "Celebrate your love story with a touch of elegance and sweetness.",
    price: "₹799",
    image:
      "https://images.unsplash.com/photo-1586788680434-30d324b2d46f?w=900&q=80",
  },
  {
    id: "03",
    title: "Festivals",
    desc: "Special festive flavours like Rasmalai and Paan crafted for gatherings.",
    price: "₹699",
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=900&q=80",
  },
  {
    id: "04",
    title: "Just Because",
    desc: "No occasion needed — treat yourself to a slice of happiness today.",
    price: "₹99",
    image:
      "https://images.unsplash.com/photo-1587668178277-295251f900ce?w=900&q=80",
  },
];

export default function OccasionShowcase() {
  const [active, setActive] = useState(0);
  const current = OCCASIONS[active];

  return (
    <section className="max-w-7xl mx-auto px-4 py-20">
      <div className="grid lg:grid-cols-12 gap-10 items-center">
        {/* Left Info */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <h2 className="font-serif text-4xl sm:text-5xl text-brand-dark leading-tight">
              Cakes for <br />
              <span className="italic text-brand-deep">every occasion</span>
            </h2>
            <p className="text-brand-dark/70 mt-4 text-sm max-w-sm">
              From intimate moments to grand celebrations, we craft the
              centerpiece for your memories.
            </p>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="pt-4 border-t border-brand-pastel"
            >
              <span className="font-serif italic text-3xl text-brand-pink">
                {current.id}
              </span>
              <h3 className="font-serif text-3xl text-brand-dark mt-1">
                {current.title}
              </h3>
              <p className="text-sm text-brand-dark/70 mt-2">{current.desc}</p>
              <Link
                to="/cakes"
                className="inline-flex items-center gap-2 mt-4 text-xs font-bold uppercase tracking-widest text-brand-deep hover:underline"
              >
                View Cakes <ArrowRight size={14} />
              </Link>
            </motion.div>
          </AnimatePresence>

          {/* Pill Switcher */}
          <div className="flex flex-wrap gap-2 pt-2">
            {OCCASIONS.map((occ, idx) => (
              <button
                key={occ.id}
                onClick={() => setActive(idx)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition ${
                  active === idx
                    ? "bg-brand-deep text-white shadow-md"
                    : "bg-brand-light text-brand-dark/70 hover:bg-brand-pastel"
                }`}
              >
                {occ.id} {active === idx && occ.title.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* Right Image Card */}
        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.35 }}
              className="relative rounded-[2rem] overflow-hidden shadow-2xl border border-brand-pastel aspect-[16/11]"
            >
              <img
                src={current.image}
                alt={current.title}
                className="w-full h-full object-cover"
              />
              <Link
                to="/cakes"
                className="absolute top-5 left-5 bg-white/95 backdrop-blur px-4 py-2 rounded-full text-xs font-bold text-brand-dark flex items-center gap-1.5 shadow hover:bg-brand-deep hover:text-white transition"
              >
                ORDER NOW <ArrowRight size={13} />
              </Link>
              <div className="absolute bottom-5 left-5 bg-white/95 backdrop-blur px-5 py-2.5 rounded-full text-sm font-serif font-bold text-brand-dark shadow">
                {current.title}{" "}
                <span className="text-brand-deep">from {current.price}</span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
