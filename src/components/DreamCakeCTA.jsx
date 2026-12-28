import { MessageCircle } from "lucide-react";
import { BUSINESS_CONFIG } from "../config/business";

export default function DreamCakeCTA() {
  const customMsg = encodeURIComponent(
    `Hello ${BUSINESS_CONFIG.name}! I would like to order a Custom Dream Cake.`,
  );

  return (
    <section className="max-w-7xl mx-auto px-4 py-16">
      <div className="relative rounded-[2.5rem] overflow-hidden bg-gradient-to-br from-brand-light via-white to-brand-pastel/70 border border-brand-pastel py-20 px-6 text-center shadow-lg">
        <span className="text-xs uppercase tracking-[0.25em] text-brand-deep font-semibold">
          Made Just For Your Celebration
        </span>
        <h2 className="font-serif text-4xl sm:text-6xl text-brand-dark mt-4 leading-tight">
          Create Your <br />
          <span className="italic text-brand-deep">Dream Cake</span>
        </h2>
        <p className="text-sm sm:text-base text-brand-dark/70 max-w-md mx-auto mt-4">
          Choose the size, flavour, design, and message — we'll bring it to life
          freshly baked for your special day.
        </p>
        <a
          href={`${BUSINESS_CONFIG.whatsappLink}?text=${customMsg}`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 mt-8 bg-white hover:bg-brand-deep hover:text-white text-brand-dark border border-brand-pastel px-8 py-4 rounded-full text-xs font-bold uppercase tracking-widest shadow-md transition"
        >
          <MessageCircle size={16} /> Chat on WhatsApp
        </a>
      </div>
    </section>
  );
}
