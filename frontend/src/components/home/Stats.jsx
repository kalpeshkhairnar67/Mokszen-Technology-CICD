import { motion } from "framer-motion";
import { FiTrendingUp } from "react-icons/fi";
import { stats } from "../../data/misc";
import AnimatedCounter from "../ui/AnimatedCounter";
import Reveal from "../ui/Reveal";

export default function Stats() {
  return (
    <section className="py-12 bg-brand-dark2 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[420px] w-[420px] rounded-full bg-brand-green/5 blur-[120px] pointer-events-none" />

      <div className="container-x grid grid-cols-2 md:grid-cols-4 gap-4 relative">
        {stats.map((s, i) => (
          <Reveal key={s.label} direction="up" delay={i * 0.1}>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: "easeOut" }}
              whileHover={{ y: -6, scale: 1.03 }}
              animate={{ y: [0, -3, 0] }}
              className="relative h-full rounded-2xl p-[1.5px] overflow-hidden cursor-default"
              style={{ ["--y-transition"]: `${7 + i * 0.6}s` }}
            >
              {/* continuously rotating gradient border, running on its own — no hover/tap needed */}
              <motion.div
                className="absolute inset-[-50%] pointer-events-none"
                style={{
                  background:
                    "conic-gradient(from 0deg, transparent 0%, rgba(52,211,153,0.9) 15%, transparent 30%)",
                }}
                animate={{ rotate: 360 }}
                transition={{ duration: 4 + i * 0.5, repeat: Infinity, ease: "linear" }}
              />

              <div className="relative h-full rounded-2xl bg-brand-dark2 p-5 text-center flex flex-col items-center z-10">
                <motion.div
                  whileHover={{ rotate: 12, scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 300, damping: 15 }}
                  className="h-9 w-9 rounded-lg bg-brand-gradient-soft border border-white/10 flex items-center justify-center text-brand-green mb-3"
                >
                  <FiTrendingUp size={18} />
                </motion.div>
                <p className="text-3xl md:text-5xl font-bold text-gradient mb-1.5">
                  <AnimatedCounter value={s.value} suffix={s.suffix} />
                </p>
                <p className="text-brand-gray/70 text-sm md:text-base">{s.label}</p>
              </div>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}