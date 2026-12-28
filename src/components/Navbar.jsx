import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShoppingBag,
  Menu,
  X,
  MessageCircle,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import { useCart } from "../context/CartContext";
import { BUSINESS_CONFIG } from "../config/business";

const NAV_LINKS = [
  { name: "Home", path: "/" },
  { name: "Cakes", path: "/cakes" },
  { name: "Cafe", path: "/cafe" },
  { name: "About Us", path: "/about" },
  { name: "Gallery", path: "/gallery" },
  { name: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { totalItems, setIsCartOpen } = useCart();
  const location = useLocation();

  // Detect scroll for solid shadow background
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      {/* Animated Sticky Header */}
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 120, damping: 18 }}
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-brand-cream/95 backdrop-blur-xl shadow-lg shadow-brand-pink/15 border-b border-brand-pastel"
            : "bg-brand-cream border-b border-brand-pastel/80"
        }`}
      >
        {/* Thin Luxury Gradient Top Bar */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="h-1 w-full bg-gradient-to-r from-brand-pink via-brand-deep to-brand-gold origin-left"
        />

        <div className="max-w-7xl mx-auto px-4 h-[74px] sm:h-[88px] flex items-center justify-between gap-3">
          {/* Animated Logo */}
          <Link
            to="/"
            className="font-serif text-lg sm:text-2xl font-bold text-brand-dark tracking-wide flex items-center gap-2.5 shrink-0 group"
          >
            <motion.span
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{
                type: "spring",
                stiffness: 200,
                damping: 14,
                delay: 0.1,
              }}
              whileHover={{ rotate: 12, scale: 1.08 }}
              className="w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-gradient-to-br from-brand-pink to-brand-deep text-white flex items-center justify-center text-xs sm:text-base font-serif font-bold shadow-md shadow-brand-pink/30 shrink-0"
            >
              HC
            </motion.span>
            <motion.span
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="leading-none group-hover:text-brand-deep transition-colors"
            >
              {BUSINESS_CONFIG.name}
            </motion.span>
          </Link>

          {/* Desktop Nav with Staggered Entry & Sliding Active Pill */}
          <nav className="hidden lg:flex items-center gap-1.5 bg-brand-light/90 p-1.5 rounded-full border border-brand-pastel shadow-sm">
            {NAV_LINKS.map((link, idx) => {
              const active = location.pathname === link.path;
              return (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, y: -14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.15 + idx * 0.05,
                    type: "spring",
                    stiffness: 180,
                  }}
                >
                  <Link
                    to={link.path}
                    className={`relative px-5 py-2.5 text-[15px] font-bold rounded-full transition-colors whitespace-nowrap inline-block ${
                      active
                        ? "text-white"
                        : "text-brand-deep hover:text-brand-pink"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{
                          type: "spring",
                          stiffness: 320,
                          damping: 26,
                        }}
                        className="absolute inset-0 bg-gradient-to-r from-brand-pink to-brand-deep rounded-full shadow-md shadow-brand-pink/30"
                      />
                    )}
                    <span className="relative z-10">{link.name}</span>
                  </Link>
                </motion.div>
              );
            })}
          </nav>

          {/* Right Actions */}
          <motion.div
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="flex items-center gap-2 sm:gap-3 shrink-0"
          >
            {/* Cart Button */}
            <motion.button
              type="button"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsCartOpen(true)}
              className="relative p-2.5 sm:p-3 rounded-full bg-brand-light text-brand-deep hover:bg-brand-pastel border border-brand-pastel transition shadow-sm"
              aria-label="Open Cart"
            >
              <ShoppingBag size={20} />
              {totalItems > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 w-5 h-5 bg-brand-deep text-white text-[11px] font-bold rounded-full flex items-center justify-center shadow"
                >
                  {totalItems}
                </motion.span>
              )}
            </motion.button>

            {/* Desktop WhatsApp Order CTA */}
            <motion.a
              whileHover={{ scale: 1.05, y: -1 }}
              whileTap={{ scale: 0.95 }}
              href={BUSINESS_CONFIG.whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-2 bg-brand-dark hover:bg-brand-deep text-white text-sm font-bold px-5 py-3 rounded-full transition shadow-md"
            >
              <MessageCircle size={17} /> Order
            </motion.a>

            {/* Mobile Hamburger Button */}
            <motion.button
              type="button"
              whileTap={{ scale: 0.9 }}
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2.5 rounded-xl bg-brand-light text-brand-deep border border-brand-pastel shadow-sm"
              aria-label="Open Menu"
            >
              <Menu size={22} />
            </motion.button>
          </motion.div>
        </div>
      </motion.header>

      {/* Solid Mobile Drawer (Rendered OUTSIDE header) */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-brand-dark/55 backdrop-blur-sm z-[90] lg:hidden"
            />

            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 280, damping: 28 }}
              style={{ backgroundColor: "#FCF5F0" }}
              className="fixed top-0 right-0 h-full w-[82%] max-w-xs z-[100] shadow-2xl lg:hidden flex flex-col border-l border-brand-pastel"
            >
              {/* Drawer Header */}
              <div className="p-5 flex items-center justify-between border-b border-brand-pastel">
                <div className="flex items-center gap-2.5">
                  <span className="w-9 h-9 rounded-full bg-gradient-to-br from-brand-pink to-brand-deep text-white flex items-center justify-center text-xs font-serif font-bold shadow">
                    HC
                  </span>
                  <div>
                    <span className="font-serif font-bold text-base text-brand-dark block leading-none">
                      {BUSINESS_CONFIG.name}
                    </span>
                    <span className="text-[10px] text-brand-deep font-semibold inline-flex items-center gap-1 mt-0.5">
                      <Sparkles size={10} /> Cake Boutique & Cafe
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="p-2 rounded-full bg-brand-light text-brand-deep hover:bg-brand-pastel transition"
                  aria-label="Close Menu"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Drawer Links */}
              <nav className="flex-1 overflow-y-auto p-5 flex flex-col gap-2.5">
                {NAV_LINKS.map((link, idx) => {
                  const active = location.pathname === link.path;
                  return (
                    <motion.div
                      key={link.path}
                      initial={{ opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: idx * 0.05,
                        type: "spring",
                        stiffness: 200,
                      }}
                    >
                      <Link
                        to={link.path}
                        onClick={() => setMobileOpen(false)}
                        className={`flex items-center justify-between px-4 py-3.5 rounded-2xl text-base font-bold transition ${
                          active
                            ? "bg-gradient-to-r from-brand-pink to-brand-deep text-white shadow-md"
                            : "text-brand-deep hover:bg-brand-light"
                        }`}
                      >
                        <span>{link.name}</span>
                        <ChevronRight
                          size={16}
                          className={
                            active ? "text-white" : "text-brand-deep/60"
                          }
                        />
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>

              {/* Drawer Bottom CTA */}
              <div className="p-5 border-t border-brand-pastel bg-brand-light/70 space-y-3">
                <a
                  href={BUSINESS_CONFIG.whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="w-full bg-green-600 hover:bg-green-700 text-white py-3.5 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 shadow-md transition active:scale-95"
                >
                  <MessageCircle size={18} /> Order on WhatsApp
                </a>
                <p className="text-[11px] text-center text-brand-dark/60">
                  {BUSINESS_CONFIG.address}
                </p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
