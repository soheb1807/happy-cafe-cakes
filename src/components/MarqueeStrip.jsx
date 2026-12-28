import { motion } from "framer-motion";

export default function MarqueeStrip({
  items = [
    "Freshly baked every morning",
    "Baked within hours of delivery",
    "Custom designs for your special date",
    "100% Eggless options available",
    "Handcrafted in Nipani",
  ],
  dark = false,
}) {
  const repeated = [...items, ...items, ...items];

  return (
    <div
      className={`w-full overflow-hidden py-3 border-y ${
        dark
          ? "bg-brand-dark text-brand-cream border-brand-dark"
          : "bg-brand-light text-brand-dark border-brand-pastel"
      }`}
    >
      <motion.div
        animate={{ x: ["0%", "-33.33%"] }}
        transition={{ repeat: Infinity, duration: 22, ease: "linear" }}
        className="flex whitespace-nowrap gap-10 text-xs sm:text-sm font-medium tracking-wider uppercase"
      >
        {repeated.map((text, i) => (
          <span key={i} className="inline-flex items-center gap-10">
            {text}
            <span className="w-1.5 h-1.5 rounded-full bg-brand-pink" />
          </span>
        ))}
      </motion.div>
    </div>
  );
}
