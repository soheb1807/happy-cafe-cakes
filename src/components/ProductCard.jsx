import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ShoppingBag, MessageCircle, Eye } from "lucide-react";
import { BUSINESS_CONFIG } from "../config/business";

export default function ProductCard({ product, onQuickView, onAddToCart }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 15 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 15 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["8deg", "-8deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-8deg", "8deg"]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const whatsappText = encodeURIComponent(
    `Hello ${BUSINESS_CONFIG.name}! I want to order: *${product.name}* (₹${product.price}).`,
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className="group relative bg-white rounded-3xl p-3 border border-brand-pastel shadow-lg hover:shadow-2xl hover:shadow-brand-pink/25 transition-shadow duration-300"
    >
      {/* Product Image */}
      <div
        className="relative overflow-hidden rounded-2xl aspect-square bg-brand-light"
        style={{ transform: "translateZ(20px)" }}
      >
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        {product.bestseller && (
          <span className="absolute top-3 left-3 bg-brand-deep text-white text-xs font-semibold px-3 py-1 rounded-full shadow">
            Bestseller
          </span>
        )}
        <button
          onClick={() => onQuickView(product)}
          className="absolute bottom-3 right-3 bg-white/90 backdrop-blur p-2 rounded-full text-brand-dark hover:bg-brand-pink hover:text-white transition shadow"
          title="Quick View"
        >
          <Eye size={18} />
        </button>
      </div>

      {/* Info */}
      <div className="pt-4 px-1" style={{ transform: "translateZ(30px)" }}>
        <h3 className="font-serif text-lg font-bold text-brand-dark truncate">
          {product.name}
        </h3>
        <p className="text-brand-deep font-bold text-lg mt-1">
          ₹{product.price}
        </p>

        {/* Actions */}
        <div className="flex gap-2 mt-3">
          <button
            onClick={() => onAddToCart(product)}
            className="flex-1 flex items-center justify-center gap-1.5 bg-brand-pink hover:bg-brand-deep text-white text-sm font-medium py-2.5 rounded-xl transition active:scale-95"
          >
            <ShoppingBag size={16} /> Add to Cart
          </button>
          <a
            href={`${BUSINESS_CONFIG.whatsappLink}?text=${whatsappText}`}
            target="_blank"
            rel="noreferrer"
            className="p-2.5 bg-green-500 hover:bg-green-600 text-white rounded-xl transition active:scale-95"
            title="Order on WhatsApp"
          >
            <MessageCircle size={18} />
          </a>
        </div>
      </div>
    </motion.div>
  );
}
