import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ZoomIn, Sparkles } from "lucide-react";
import InstagramIcon from "../components/InstagramIcon";
import { BUSINESS_CONFIG } from "../config/business";

const GALLERY_CATEGORIES = [
  "All",
  "Birthday Cakes",
  "Designer Cakes",
  "Anniversary Cakes",
  "Chocolate Cakes",
  "Cafe & Pizza",
];

const GALLERY_IMAGES = [
  {
    url: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=900&q=80",
    cat: "Birthday Cakes",
    title: "Rasmalai & Berry Delight",
  },
  {
    url: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=900&q=80",
    cat: "Chocolate Cakes",
    title: "Rich Dark Truffle",
  },
  {
    url: "https://images.unsplash.com/photo-1586788680434-30d324b2d46f?w=900&q=80",
    cat: "Anniversary Cakes",
    title: "Romantic Red Velvet",
  },
  {
    url: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=900&q=80",
    cat: "Cafe & Pizza",
    title: "Hand-Tossed Farmhouse Pizza",
  },
  {
    url: "https://images.unsplash.com/photo-1535141192574-5d4897c12636?w=900&q=80",
    cat: "Designer Cakes",
    title: "Fresh Pineapple Celebration",
  },
  {
    url: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=900&q=80",
    cat: "Cafe & Pizza",
    title: "Signature Cold Frappé",
  },
  {
    url: "https://images.unsplash.com/photo-1562777717-dc6984f65a63?w=900&q=80",
    cat: "Birthday Cakes",
    title: "Butterscotch Crunch",
  },
  {
    url: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=900&q=80",
    cat: "Anniversary Cakes",
    title: "Classic White Forest",
  },
  {
    url: "https://images.unsplash.com/photo-1558301211-0d8c8ddee6ec?w=900&q=80",
    cat: "Designer Cakes",
    title: "Custom Theme Cake",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 24, scale: 0.94 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 150,
      damping: 18,
      delay: i * 0.04,
    },
  }),
  exit: { opacity: 0, scale: 0.92, transition: { duration: 0.2 } },
};

export default function GalleryPage() {
  const [activeCat, setActiveCat] = useState("All");
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const filtered =
    activeCat === "All"
      ? GALLERY_IMAGES
      : GALLERY_IMAGES.filter((img) => img.cat === activeCat);

  // Lock background scroll when lightbox is open
  useEffect(() => {
    if (lightboxIdx !== null) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [lightboxIdx]);

  const handlePrev = (e) => {
    e.stopPropagation();
    setLightboxIdx((prev) => (prev - 1 + filtered.length) % filtered.length);
  };

  const handleNext = (e) => {
    e.stopPropagation();
    setLightboxIdx((prev) => (prev + 1) % filtered.length);
  };

  return (
    <section className="relative min-h-screen overflow-x-hidden bg-brand-cream py-10 sm:py-14 px-4">
      {/* Ambient Pastel Glow Blobs */}
      <div className="absolute top-10 -left-24 w-80 h-80 bg-brand-pink/20 rounded-full blur-[110px] pointer-events-none" />
      <div className="absolute top-80 -right-24 w-96 h-96 bg-brand-pastel/75 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Glassy Gallery Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="text-center max-w-2xl mx-auto mb-8 sm:mb-10"
        >
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/75 backdrop-blur-md border border-white/90 text-brand-deep text-[10px] sm:text-xs font-semibold uppercase tracking-[0.2em] shadow-sm">
            <Sparkles size={13} /> Our Sweet Moments
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-brand-dark mt-4 leading-tight">
            Sweet <span className="italic text-brand-deep">Gallery</span>
          </h1>
          <p className="text-brand-dark/70 text-xs sm:text-base mt-3">
            A glimpse of our freshly baked cakes, custom designs &amp; cafe
            specials in Nipani.
          </p>
          <a
            href={BUSINESS_CONFIG.instagram}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 mt-5 px-6 py-3 bg-brand-deep hover:bg-brand-dark text-white rounded-full text-xs sm:text-sm font-semibold shadow-lg shadow-brand-deep/25 transition active:scale-95"
          >
            <InstagramIcon size={16} /> Follow @happy_cakes_nipani
          </a>
        </motion.div>

        {/* Swipeable Glassy Category Filter Pills */}
        <div className="flex gap-2 overflow-x-auto pb-4 mb-6 justify-start md:justify-center no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0">
          {GALLERY_CATEGORIES.map((cat) => {
            const isActive = activeCat === cat;
            return (
              <button
                key={cat}
                onClick={() => {
                  setActiveCat(cat);
                  setLightboxIdx(null);
                }}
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

        {/* Glassy 3D Gallery Grid (2-Col Mobile / 3-Col Desktop) */}
        <motion.div
          layout
          className="grid grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-6 [perspective:1200px]"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((img, i) => (
              <motion.div
                layout
                key={`${img.cat}-${img.url}`}
                custom={i}
                variants={cardVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 260, damping: 18 }}
                onClick={() => setLightboxIdx(i)}
                className="group relative bg-white/65 backdrop-blur-xl p-2 sm:p-2.5 rounded-2xl sm:rounded-3xl border border-white/85 shadow-[0_8px_30px_rgb(244,115,146,0.12)] hover:shadow-[0_18px_40px_rgb(212,67,101,0.22)] transition-shadow cursor-pointer overflow-hidden"
              >
                {/* Glass Shine Sweep */}
                <div className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/40 to-transparent z-20" />

                <div className="relative overflow-hidden rounded-xl sm:rounded-2xl aspect-square bg-brand-light">
                  <img
                    src={img.url}
                    alt={img.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />

                  {/* Gradient Overlay on Hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 via-brand-dark/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-3 sm:p-4">
                    <div className="self-end bg-white/85 backdrop-blur-md p-2 rounded-full text-brand-deep shadow">
                      <ZoomIn size={16} />
                    </div>
                    <div className="text-white">
                      <span className="text-[10px] uppercase tracking-widest text-brand-pastel block">
                        {img.cat}
                      </span>
                      <h3 className="font-serif text-sm sm:text-lg font-bold leading-snug">
                        {img.title}
                      </h3>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Animated Lightbox Modal */}
      <AnimatePresence>
        {lightboxIdx !== null && filtered[lightboxIdx] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIdx(null)}
            className="fixed inset-0 z-[100] bg-brand-dark/85 backdrop-blur-md flex items-center justify-center p-4"
          >
            {/* Close Button */}
            <button
              onClick={() => setLightboxIdx(null)}
              className="absolute top-5 right-5 z-10 bg-white/15 hover:bg-white/30 text-white p-2.5 rounded-full backdrop-blur-md transition"
              aria-label="Close Preview"
            >
              <X size={24} />
            </button>

            {/* Prev Button */}
            {filtered.length > 1 && (
              <button
                onClick={handlePrev}
                className="absolute left-3 sm:left-6 z-10 bg-white/15 hover:bg-white/30 text-white p-2.5 sm:p-3 rounded-full backdrop-blur-md transition"
                aria-label="Previous Image"
              >
                <ChevronLeft size={24} />
              </button>
            )}

            {/* Image Preview Card */}
            <motion.div
              key={lightboxIdx}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-3xl w-full flex flex-col items-center"
            >
              <img
                src={filtered[lightboxIdx].url}
                alt={filtered[lightboxIdx].title}
                className="max-h-[75vh] w-auto rounded-3xl shadow-2xl border border-white/25 object-contain"
              />
              <div className="mt-4 text-center text-white">
                <span className="text-[11px] uppercase tracking-[0.2em] text-brand-pastel">
                  {filtered[lightboxIdx].cat} · {lightboxIdx + 1} /{" "}
                  {filtered.length}
                </span>
                <h3 className="font-serif text-xl sm:text-2xl font-bold mt-1">
                  {filtered[lightboxIdx].title}
                </h3>
              </div>
            </motion.div>

            {/* Next Button */}
            {filtered.length > 1 && (
              <button
                onClick={handleNext}
                className="absolute right-3 sm:right-6 z-10 bg-white/15 hover:bg-white/30 text-white p-2.5 sm:p-3 rounded-full backdrop-blur-md transition"
                aria-label="Next Image"
              >
                <ChevronRight size={24} />
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
