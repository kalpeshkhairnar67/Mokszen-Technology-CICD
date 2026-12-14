import { FaWhatsapp } from "react-icons/fa";
import { motion } from "framer-motion";

const API_BASE = import.meta.env.VITE_API_BASE_URL?.trim();

async function trackWhatsAppClick() {
  if (!API_BASE) {
    return;
  }

  try {
    await fetch(`${API_BASE}/api/tracking/whatsapp`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        currentPage: window.location.pathname,
        device: /Mobile|Android|iPhone/i.test(navigator.userAgent) ? "Mobile" : "Desktop",
        source: "website",
      }),
    });
  } catch {
    // Silently fail — tracking is non-critical
  }
}
export default function WhatsAppButton() {
  const handleClick = () => {
    trackWhatsAppClick();
  };

  return (
    <motion.a
      href="https://wa.me/919657335551"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      onClick={handleClick}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: "spring", stiffness: 200, damping: 15 }}
      whileHover={{ scale: 1.08 }}
      className="fixed bottom-6 right-6 z-50 h-14 w-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-2xl shadow-black/40"
    >
      <FaWhatsapp size={26} />
      <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-40" />
    </motion.a>
  );
}
