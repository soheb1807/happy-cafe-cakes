import { MessageCircle } from "lucide-react";
import { BUSINESS_CONFIG } from "../config/business";

export default function FloatingWA() {
  return (
    <a
      href={BUSINESS_CONFIG.whatsappLink}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-6 right-6 z-40 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition flex items-center gap-2"
      aria-label="WhatsApp Order"
    >
      <MessageCircle size={24} />
    </a>
  );
}
