import { motion } from "framer-motion";

/**
 * Wrap any card in this to get a rotating gradient "beam" traveling
 * around its border, plus a soft ambient glow. Purely decorative —
 * pointer-events are disabled so it never blocks clicks.
 */
export default function BorderBeam({ children, className = "", duration = 6, colorFrom = "#5AAC4C", colorTo = "#1990D1" }) {
  return (
    <div className={`relative rounded-2xl group/beam ${className}`}>
      <div className="absolute -inset-px rounded-2xl overflow-hidden pointer-events-none opacity-0 group-hover/beam:opacity-100 transition-opacity duration-500">
        <motion.div
          className="absolute inset-[-150%]"
          style={{
            background: `conic-gradient(from 0deg, transparent 0%, ${colorFrom} 8%, transparent 18%, transparent 82%, ${colorTo} 92%, transparent 100%)`,
          }}
          animate={{ rotate: 360 }}
          transition={{ duration, repeat: Infinity, ease: "linear" }}
        />
      </div>
      <div className="absolute inset-[1px] rounded-2xl bg-brand-dark2 pointer-events-none" style={{ zIndex: 0 }} />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}