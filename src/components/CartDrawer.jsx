import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Plus, Minus, Trash2, MessageCircle } from "lucide-react";
import { useCart } from "../context/CartContext";
import { BUSINESS_CONFIG } from "../config/business";

export default function CartDrawer() {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    updateQty,
    removeFromCart,
    clearCart,
    subtotal,
  } = useCart();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [orderType, setOrderType] = useState("Pickup");
  const [date, setDate] = useState("");
  const [note, setNote] = useState("");

  const handleWhatsAppCheckout = (e) => {
    e.preventDefault();
    if (cart.length === 0) return;

    const itemsList = cart
      .map(
        (item, idx) =>
          `${idx + 1}. *${item.name}* ${item.size ? `(${item.size})` : ""} ${
            item.flavour ? `- ${item.flavour}` : ""
          } x ${item.quantity} = ₹${item.price * item.quantity}`,
      )
      .join("\n");

    const message = `Hello *${BUSINESS_CONFIG.name}*! 🎂\n\n*New Order Request*\nName: ${name}\nPhone: ${phone}\nType: ${orderType}\nPreferred Date: ${date || "Today"}\n\n*Items:*\n${itemsList}\n\n*Total: ₹${subtotal}*\nInstructions: ${note || "None"}`;

    window.open(
      `${BUSINESS_CONFIG.whatsappLink}?text=${encodeURIComponent(message)}`,
      "_blank",
    );
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-black/40 z-50"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.3 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-brand-cream z-50 shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="p-5 border-b border-brand-pastel flex items-center justify-between">
              <h2 className="font-serif text-2xl font-bold text-brand-dark">
                Your Cart
              </h2>
              <button
                onClick={() => setIsCartOpen(false)}
                className="p-2 hover:bg-brand-light rounded-full"
              >
                <X size={22} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {cart.length === 0 ? (
                <p className="text-center text-brand-dark/60 mt-10">
                  Aapka cart abhi khaali hai.
                </p>
              ) : (
                cart.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex gap-3 bg-white p-3 rounded-2xl border border-brand-pastel"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-20 rounded-xl object-cover"
                    />
                    <div className="flex-1">
                      <h4 className="font-serif font-bold text-brand-dark text-sm">
                        {item.name}
                      </h4>
                      {(item.size || item.flavour) && (
                        <p className="text-xs text-brand-dark/60">
                          {item.size} {item.flavour && `• ${item.flavour}`}
                        </p>
                      )}
                      <p className="text-brand-deep font-bold text-sm mt-1">
                        ₹{item.price * item.quantity}
                      </p>
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center gap-2 bg-brand-light rounded-full px-2 py-0.5">
                          <button onClick={() => updateQty(idx, -1)}>
                            <Minus size={14} />
                          </button>
                          <span className="text-sm font-medium">
                            {item.quantity}
                          </span>
                          <button onClick={() => updateQty(idx, 1)}>
                            <Plus size={14} />
                          </button>
                        </div>
                        <button
                          onClick={() => removeFromCart(idx)}
                          className="text-red-500"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}

              {cart.length > 0 && (
                <form
                  id="wa-checkout-form"
                  onSubmit={handleWhatsAppCheckout}
                  className="space-y-3 pt-4 border-t border-brand-pastel"
                >
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your Name"
                    className="w-full p-3 rounded-xl border border-brand-pastel bg-white text-sm"
                  />
                  <input
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Phone Number"
                    className="w-full p-3 rounded-xl border border-brand-pastel bg-white text-sm"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <select
                      value={orderType}
                      onChange={(e) => setOrderType(e.target.value)}
                      className="p-3 rounded-xl border border-brand-pastel bg-white text-sm"
                    >
                      <option>Pickup</option>
                      <option>Delivery</option>
                    </select>
                    <input
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="p-3 rounded-xl border border-brand-pastel bg-white text-sm"
                    />
                  </div>
                  <textarea
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Special instructions / Cake message"
                    rows={2}
                    className="w-full p-3 rounded-xl border border-brand-pastel bg-white text-sm"
                  />
                </form>
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="p-5 border-t border-brand-pastel bg-white space-y-3">
                <div className="flex justify-between font-bold text-lg text-brand-dark">
                  <span>Subtotal</span>
                  <span>₹{subtotal}</span>
                </div>
                <button
                  type="submit"
                  form="wa-checkout-form"
                  className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3.5 rounded-xl flex items-center justify-center gap-2 transition"
                >
                  <MessageCircle size={18} /> Place Order on WhatsApp
                </button>
                <button
                  onClick={clearCart}
                  className="w-full text-xs text-brand-dark/60 hover:text-red-500"
                >
                  Clear Cart
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
