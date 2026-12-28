import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Clock,
  MessageCircle,
  Navigation,
  Sparkles,
  ExternalLink,
} from "lucide-react";
import InstagramIcon from "../components/InstagramIcon";
import { BUSINESS_CONFIG } from "../config/business";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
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

export default function ContactPage() {
  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${BUSINESS_CONFIG.name} ${BUSINESS_CONFIG.address}`,
  )}`;

  const quickWaMsg = encodeURIComponent(
    `Hello ${BUSINESS_CONFIG.name}! I have an enquiry about a cake / table booking.`,
  );

  const infoCards = [
    {
      icon: MapPin,
      title: "Visit Our Store",
      value: BUSINESS_CONFIG.address,
      actionLabel: "Open in Maps",
      href: directionsUrl,
      external: true,
    },
    {
      icon: Phone,
      title: "Call Us Directly",
      value: BUSINESS_CONFIG.phone,
      actionLabel: "Tap to Call",
      href: `tel:${BUSINESS_CONFIG.phone.replace(/\s+/g, "")}`,
      external: false,
    },
    {
      icon: Clock,
      title: "Opening Hours",
      value: BUSINESS_CONFIG.hours,
      actionLabel: null,
      href: null,
      external: false,
    },
  ];

  return (
    <section className="relative min-h-screen overflow-x-hidden bg-brand-cream py-10 sm:py-16 px-4">
      {/* Ambient Pastel Glow Blobs */}
      <div className="absolute top-10 -left-24 w-80 h-80 bg-brand-pink/20 rounded-full blur-[110px] pointer-events-none" />
      <div className="absolute bottom-10 -right-24 w-96 h-96 bg-brand-pastel/80 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Glassy Header */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="text-center max-w-2xl mx-auto mb-10 sm:mb-14"
        >
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/75 backdrop-blur-md border border-white/90 text-brand-deep text-[10px] sm:text-xs font-semibold uppercase tracking-[0.2em] shadow-sm">
            <Sparkles size={13} /> We're Just A Message Away
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-brand-dark mt-4 leading-tight">
            Contact <span className="italic text-brand-deep">Us</span>
          </h1>
          <p className="text-brand-dark/70 text-xs sm:text-base mt-3 leading-relaxed">
            Have a custom cake idea or want to visit our cafe in Nipani? Reach
            out to us anytime.
          </p>
        </motion.div>

        {/* Main Grid: Contact Details + Luxury Map Card */}
        <div className="grid lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          {/* Left: Glassy Contact Info & Action CTAs */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {infoCards.map((item, idx) => (
              <motion.div
                key={idx}
                custom={idx}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUp}
                whileHover={{ y: -5, scale: 1.01 }}
                transition={{ type: "spring", stiffness: 260, damping: 18 }}
                className="group bg-white/65 backdrop-blur-xl rounded-3xl p-5 border border-white/90 shadow-[0_8px_30px_rgb(244,115,146,0.1)] hover:shadow-[0_16px_38px_rgb(212,67,101,0.18)] transition-shadow flex gap-4 items-start"
              >
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-brand-light to-brand-pastel text-brand-deep flex items-center justify-center shrink-0 shadow-inner border border-white group-hover:scale-110 transition-transform">
                  <item.icon size={22} />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-serif font-bold text-lg text-brand-dark">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-brand-dark/75 mt-1 leading-relaxed">
                    {item.value}
                  </p>
                  {item.href && (
                    <a
                      href={item.href}
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noreferrer" : undefined}
                      className="inline-flex items-center gap-1 mt-2 text-xs font-bold text-brand-deep hover:underline"
                    >
                      {item.actionLabel}
                      {item.external && <ExternalLink size={12} />}
                    </a>
                  )}
                </div>
              </motion.div>
            ))}

            {/* Primary CTA Buttons */}
            <motion.div
              custom={3}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
              className="mt-2 flex flex-col sm:flex-row lg:flex-col gap-3"
            >
              <a
                href={`${BUSINESS_CONFIG.whatsappLink}?text=${quickWaMsg}`}
                target="_blank"
                rel="noreferrer"
                className="w-full bg-green-600 hover:bg-green-700 text-white py-3.5 px-5 rounded-2xl font-semibold text-sm flex items-center justify-center gap-2 shadow-lg shadow-green-600/20 transition active:scale-95"
              >
                <MessageCircle size={18} /> Chat on WhatsApp (
                {BUSINESS_CONFIG.whatsapp})
              </a>

              <a
                href={BUSINESS_CONFIG.instagram}
                target="_blank"
                rel="noreferrer"
                className="w-full bg-white/75 hover:bg-brand-deep hover:text-white text-brand-dark border border-white/90 py-3.5 px-5 rounded-2xl font-semibold text-sm flex items-center justify-center gap-2 backdrop-blur-xl shadow-sm transition active:scale-95"
              >
                <InstagramIcon size={17} /> Follow @happy_cakes_nipani
              </a>
            </motion.div>
          </div>

          {/* Right: Premium Framed Glassy Map Card */}
          <motion.div
            custom={2}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            className="lg:col-span-7 bg-white/65 backdrop-blur-xl p-3 sm:p-4 rounded-[2rem] border border-white/90 shadow-[0_14px_45px_rgb(244,115,146,0.16)] flex flex-col"
          >
            {/* Map Frame */}
            <div className="relative rounded-[1.5rem] overflow-hidden border border-brand-pastel/80 h-[340px] sm:h-[420px] lg:flex-1 bg-brand-light">
              <iframe
                title="Happy Cakes & Cafe Map"
                src={BUSINESS_CONFIG.googleMapsEmbed}
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />

              {/* Floating Glassy Location Pin Overlay */}
              <div className="absolute top-3.5 left-3.5 right-3.5 sm:right-auto bg-white/90 backdrop-blur-md border border-white px-4 py-2.5 rounded-2xl shadow-lg flex items-center gap-2.5 max-w-xs">
                <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse shrink-0" />
                <div className="min-w-0">
                  <p className="font-serif font-bold text-sm text-brand-dark truncate">
                    {BUSINESS_CONFIG.name}
                  </p>
                  <p className="text-[11px] text-brand-dark/65 truncate">
                    Satwai Road, Basvannagar, Nipani
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom Map Action Bar */}
            <div className="pt-4 px-2 pb-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-brand-dark">
                  Find us easily on Google Maps
                </p>
                <p className="text-[11px] text-brand-dark/60">
                  Directions straight to our Nipani bakery &amp; cafe
                </p>
              </div>
              <a
                href={directionsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-brand-deep hover:bg-brand-dark text-white px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider shadow-md transition active:scale-95 shrink-0"
              >
                <Navigation size={14} /> Get Directions
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
