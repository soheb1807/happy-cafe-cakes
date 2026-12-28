import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ShoppingBag } from "lucide-react";

const SIZES = [
  { label: "0.5 kg", multiplier: 1 },
  { label: "1 kg", multiplier: 1.8 },
  { label: "2 kg", multiplier: 3.4 },
];

export default function QuickViewModal({ product, onClose, onAddToCart }) {
  const [size, setSize] = useState(SIZES[0]);
  const [flavour, setFlavour] = useState(product?.flavours?.[0] || "Standard");
  const [eggless, setEggless] = useState(true);
  const [qty, setQty] = useState(1);
  const [message, setMessage] = useState("");

  if (!product) return null;

  const finalPrice = Math.round(
    product.price * (product.flavours ? size.multiplier : 1),
  );

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="bg-brand-cream rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl grid md:grid-cols-2 relative"
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 bg-white/90 p-2 rounded-full text-brand-dark hover:bg-brand-pastel"
          >
            <X size={20} />
          </button>

          <img
            src={product.image}
            alt={product.name}
            className="w-full h-64 md:h-full object-cover"
          />

          <div className="p-6 space-y-4">
            <h3 className="font-serif text-2xl font-bold text-brand-dark">
              {product.name}
            </h3>
            <p className="text-sm text-brand-dark/70">{product.description}</p>
            <p className="text-2xl font-bold text-brand-deep">₹{finalPrice}</p>

            {product.flavours && (
              <>
                <div>
                  <label className="text-xs font-semibold text-brand-dark">
                    Size
                  </label>
                  <div className="flex gap-2 mt-1">
                    {SIZES.map((s) => (
                      <button
                        key={s.label}
                        onClick={() => setSize(s)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium border ${
                          size.label === s.label
                            ? "bg-brand-pink text-white border-brand-pink"
                            : "bg-white border-brand-pastel text-brand-dark"
                        }`}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-brand-dark">
                    Flavour
                  </label>
                  <select
                    value={flavour}
                    onChange={(e) => setFlavour(e.target.value)}
                    className="w-full mt-1 p-2 rounded-lg border border-brand-pastel bg-white text-sm"
                  >
                    {product.flavours.map((f) => (
                      <option key={f}>{f}</option>
                    ))}
                  </select>
                </div>

                <label className="flex items-center gap-2 text-sm text-brand-dark">
                  <input
                    type="checkbox"
                    checked={eggless}
                    onChange={(e) => setEggless(e.target.checked)}
                  />
                  100% Eggless Option
                </label>

                <input
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Message on cake (Optional)"
                  className="w-full p-2.5 rounded-lg border border-brand-pastel bg-white text-sm"
                />
              </>
            )}

            <button
              onClick={() => {
                onAddToCart({
                  ...product,
                  price: finalPrice,
                  size: product.flavours ? size.label : undefined,
                  flavour: product.flavours ? flavour : undefined,
                  quantity: qty,
                  note: message,
                });
                onClose();
              }}
              className="w-full bg-brand-deep hover:bg-brand-dark text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition"
            >
              <ShoppingBag size={18} /> Add to Cart
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
