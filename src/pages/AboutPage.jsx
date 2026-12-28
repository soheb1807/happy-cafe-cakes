import { motion } from "framer-motion";
import {
  Heart,
  Sparkles,
  Award,
  Coffee,
  ArrowUpRight,
  Star,
} from "lucide-react";
import InstagramIcon from "../components/InstagramIcon";
import { BUSINESS_CONFIG } from "../config/business";

const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 140,
      damping: 18,
      delay: i * 0.08,
    },
  }),
};

export default function AboutPage() {
  const highlights = [
    {
      icon: Heart,
      title: "Fresh Ingredients",
      desc: "Baked daily with quality ingredients",
    },
    {
      icon: Award,
      title: "Trusted Quality",
      desc: `${BUSINESS_CONFIG.rating}/5 Google Rating`,
    },
    {
      icon: Sparkles,
      title: "Custom Designs",
      desc: "Made for your special celebrations",
    },
    {
      icon: Coffee,
      title: "Cafe Experience",
      desc: "Warm ambiance & delicious bites",
    },
  ];

  return (
    <section className="relative min-h-screen overflow-x-hidden bg-brand-cream py-12 sm:py-16 px-4">
      {/* Ambient Pastel Glow Blobs for Glass Effect */}
      <div className="absolute top-10 -left-24 w-80 h-80 bg-brand-pink/25 rounded-full blur-[110px] pointer-events-none" />
      <div className="absolute top-96 -right-24 w-96 h-96 bg-brand-pastel/80 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 left-1/3 w-72 h-72 bg-brand-pink/15 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Glassy Story Header */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 bg-white/55 backdrop-blur-xl rounded-[2rem] px-6 py-10 sm:p-12 border border-white/85 shadow-[0_12px_40px_rgb(244,115,146,0.12)]"
        >
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/80 border border-brand-pastel text-brand-deep font-semibold tracking-[0.2em] text-[10px] sm:text-xs uppercase shadow-sm">
            <Sparkles size={13} /> Our Story
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl font-bold text-brand-dark mt-4 leading-tight">
            Crafting Sweet{" "}
            <span className="italic text-brand-deep">Memories.</span>
          </h1>
          <p className="text-brand-dark/75 text-xs sm:text-base mt-4 leading-relaxed max-w-2xl mx-auto">
            At{" "}
            <span className="font-semibold text-brand-dark">
              {BUSINESS_CONFIG.name}
            </span>
            , every cake is freshly baked with quality ingredients, passion, and
            a touch of happiness. From celebratory cakes to cozy cafe moments,
            we make every visit special.
          </p>

          {/* Mini Trust Bar */}
          <div className="flex flex-wrap justify-center gap-3 mt-6">
            <span className="inline-flex items-center gap-1.5 bg-white/80 backdrop-blur px-3.5 py-1.5 rounded-full text-xs font-semibold text-brand-dark border border-brand-pastel shadow-sm">
              <Star size={14} fill="#D4AF37" className="text-brand-gold" />
              {BUSINESS_CONFIG.rating}/5 Rating ({BUSINESS_CONFIG.reviewCount})
            </span>
            <span className="inline-flex items-center gap-1.5 bg-white/80 backdrop-blur px-3.5 py-1.5 rounded-full text-xs font-semibold text-brand-dark border border-brand-pastel shadow-sm">
              <Heart
                size={14}
                fill="currentColor"
                className="text-brand-pink"
              />
              Nipani, Karnataka
            </span>
          </div>
        </motion.div>

        {/* Glassy 3D Highlights Grid (2-Col Mobile / 4-Col Desktop) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6 mb-16 sm:mb-20 [perspective:1000px]">
          {highlights.map((item, idx) => (
            <motion.div
              key={idx}
              custom={idx}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
              whileHover={{ y: -8, scale: 1.03 }}
              transition={{ type: "spring", stiffness: 260, damping: 18 }}
              className="group relative bg-white/65 backdrop-blur-xl rounded-2xl sm:rounded-3xl p-4 sm:p-6 text-center border border-white/85 shadow-[0_8px_30px_rgb(244,115,146,0.1)] hover:shadow-[0_18px_40px_rgb(212,67,101,0.2)] transition-shadow overflow-hidden"
            >
              <div className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/40 to-transparent" />
              <div className="w-11 h-11 sm:w-14 sm:h-14 mx-auto bg-gradient-to-br from-brand-light to-brand-pastel text-brand-deep rounded-2xl flex items-center justify-center mb-3 sm:mb-4 shadow-inner border border-white group-hover:scale-110 transition-transform">
                <item.icon size={22} />
              </div>
              <h3 className="font-serif font-bold text-sm sm:text-lg text-brand-dark">
                {item.title}
              </h3>
              <p className="text-[11px] sm:text-sm text-brand-dark/65 mt-1 leading-snug">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Founders Section Heading */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          className="text-center mb-10"
        >
          <span className="text-brand-deep text-[11px] font-semibold uppercase tracking-[0.2em]">
            The People Behind The Sweetness
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-brand-dark mt-2">
            Meet the <span className="italic text-brand-deep">Founders</span>
          </h2>
        </motion.div>

        {/* Trendy 3D Glassy Portrait Founder Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 max-w-4xl mx-auto [perspective:1200px]">
          {BUSINESS_CONFIG.founders.map((founder, i) => (
            <motion.div
              key={i}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
              whileHover={{ y: -10, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 220, damping: 18 }}
              className="group relative bg-white/65 backdrop-blur-xl rounded-[2rem] p-4 sm:p-5 border border-white/90 shadow-[0_14px_45px_rgb(244,115,146,0.16)] hover:shadow-[0_24px_55px_rgb(212,67,101,0.24)] transition-shadow overflow-hidden"
            >
              {/* Glass Shine Sweep */}
              <div className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/40 to-transparent z-20" />

              {/* Trendy Squircle Portrait Image */}
              <div className="relative aspect-[4/4.2] w-full rounded-[1.5rem] overflow-hidden bg-gradient-to-br from-brand-light to-brand-pastel shadow-inner">
                <img
                  src={founder.image}
                  alt={founder.name}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/70 via-transparent to-transparent" />

                {/* Floating Role Badge on Image */}
                <span className="absolute top-3.5 left-3.5 bg-white/85 backdrop-blur-md text-brand-deep text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow border border-white">
                  {founder.role}
                </span>

                {/* Name Overlay Inside Bottom of Portrait */}
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold drop-shadow">
                    {founder.name}
                  </h3>
                  <p className="text-xs text-brand-pastel/95 mt-0.5">
                    {BUSINESS_CONFIG.name}
                  </p>
                </div>
              </div>

              {/* Glassy Bottom Instagram Bar */}
              <a
                href={founder.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-4 w-full flex items-center justify-between px-4 py-3 rounded-2xl bg-white/80 hover:bg-brand-deep hover:text-white text-brand-dark border border-brand-pastel/80 transition-all shadow-sm group/btn"
              >
                <span className="inline-flex items-center gap-2 text-sm font-semibold">
                  <InstagramIcon
                    size={17}
                    className="text-brand-deep group-hover/btn:text-white transition-colors"
                  />
                  {founder.handle}
                </span>
                <ArrowUpRight
                  size={17}
                  className="text-brand-dark/50 group-hover/btn:text-white group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-all"
                />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
