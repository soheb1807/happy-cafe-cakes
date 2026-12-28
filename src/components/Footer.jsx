import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Clock,
  MessageCircle,
  Star,
  ArrowUpRight,
} from "lucide-react";
import InstagramIcon from "./InstagramIcon";
import { BUSINESS_CONFIG } from "../config/business";

const QUICK_LINKS = [
  { name: "Home", path: "/" },
  { name: "Cakes Boutique", path: "/cakes" },
  { name: "Cafe Menu", path: "/cafe" },
  { name: "About Us", path: "/about" },
  { name: "Gallery", path: "/gallery" },
  { name: "Contact", path: "/contact" },
];

export default function Footer() {
  const quickWaMsg = encodeURIComponent(
    `Hello ${BUSINESS_CONFIG.name}! I want to place an order.`,
  );

  return (
    <footer className="relative bg-brand-dark text-brand-cream mt-16 overflow-hidden">
      {/* Subtle Top Rose Accent Line */}
      <div className="h-1 w-full bg-gradient-to-r from-brand-pink via-brand-deep to-brand-gold" />

      {/* Ambient Soft Glows */}
      <div className="absolute -top-24 -left-24 w-72 h-72 bg-brand-deep/20 rounded-full blur-[110px] pointer-events-none" />
      <div className="absolute bottom-0 -right-24 w-80 h-80 bg-brand-pink/15 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <Link to="/" className="inline-flex items-center gap-3 group">
              <span className="w-11 h-11 rounded-full bg-brand-deep text-white flex items-center justify-center font-serif font-bold text-base shadow-lg group-hover:scale-105 transition-transform">
                HC
              </span>
              <div>
                <h3 className="font-serif text-2xl font-bold tracking-wide text-white leading-none">
                  {BUSINESS_CONFIG.name}
                </h3>
                <span className="text-[11px] uppercase tracking-[0.2em] text-brand-pastel/80">
                  Nipani, Karnataka
                </span>
              </div>
            </Link>

            <p className="text-brand-pastel/80 text-sm leading-relaxed max-w-sm">
              {BUSINESS_CONFIG.tagline} {BUSINESS_CONFIG.subTagline}
            </p>

            {/* Glassy Rating Pill */}
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/15 px-4 py-2 rounded-full text-xs">
              <Star size={14} fill="#C89B3C" className="text-brand-gold" />
              <span className="font-semibold text-white">
                {BUSINESS_CONFIG.rating}/5 Google Rating
              </span>
              <span className="text-brand-pastel/70">
                ({BUSINESS_CONFIG.reviewCount} Reviews)
              </span>
            </div>

            {/* Social + WhatsApp Actions */}
            <div className="flex flex-wrap gap-3 pt-2">
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.95 }}
                href={`${BUSINESS_CONFIG.whatsappLink}?text=${quickWaMsg}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white text-xs font-semibold px-4 py-2.5 rounded-full shadow-md transition"
              >
                <MessageCircle size={15} /> Order on WhatsApp
              </motion.a>
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.95 }}
                href={BUSINESS_CONFIG.instagram}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-brand-deep text-white border border-white/15 text-xs font-semibold px-4 py-2.5 rounded-full transition"
              >
                <InstagramIcon size={15} /> @happy_cakes_nipani
              </motion.a>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="md:col-span-3">
            <h4 className="font-serif font-bold text-lg text-white mb-4">
              Quick Links
            </h4>
            <ul className="grid grid-cols-2 md:grid-cols-1 gap-y-2.5 gap-x-4 text-sm text-brand-pastel/80">
              {QUICK_LINKS.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="group inline-flex items-center gap-1 hover:text-white transition-colors"
                  >
                    <span>{link.name}</span>
                    <ArrowUpRight
                      size={13}
                      className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-brand-pink"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Visit Us Column */}
          <div className="md:col-span-4 space-y-3.5 text-sm text-brand-pastel/80">
            <h4 className="font-serif font-bold text-lg text-white mb-4">
              Visit Us
            </h4>
            <p className="flex items-start gap-3 leading-relaxed">
              <MapPin size={17} className="shrink-0 mt-0.5 text-brand-pink" />
              <span>{BUSINESS_CONFIG.address}</span>
            </p>
            <a
              href={`tel:${BUSINESS_CONFIG.phone.replace(/\s+/g, "")}`}
              className="flex items-center gap-3 hover:text-white transition-colors"
            >
              <Phone size={17} className="shrink-0 text-brand-pink" />
              <span>{BUSINESS_CONFIG.phone}</span>
            </a>
            <p className="flex items-center gap-3">
              <Clock size={17} className="shrink-0 text-brand-pink" />
              <span>{BUSINESS_CONFIG.hours}</span>
            </p>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-brand-pastel/55 text-center sm:text-left">
          <p>
            © {new Date().getFullYear()} {BUSINESS_CONFIG.name}. All rights
            reserved.
          </p>
          <p>Client Presentation Demo Website</p>
        </div>
      </div>
    </footer>
  );
}
