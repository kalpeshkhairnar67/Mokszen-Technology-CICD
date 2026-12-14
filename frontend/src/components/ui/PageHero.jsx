import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FiChevronRight } from "react-icons/fi";

export default function PageHero({ eyebrow, title, subtitle, crumb }) {
  return (
    <section className="relative bg-brand-dark pt-36 pb-20 overflow-hidden">
      <div className="absolute inset-0 bg-brand-radial pointer-events-none" />
      <div className="absolute -top-32 -right-32 h-80 w-80 rounded-full bg-brand-green/15 blur-[120px]" />
      <div className="container-x relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-2 text-xs text-brand-gray/50 mb-4">
            <Link to="/" className="hover:text-brand-green">Home</Link>
            <FiChevronRight size={12} />
            <span className="text-brand-gray/80">{crumb || title}</span>
          </div>
          {eyebrow && <span className="uppercase tracking-[0.25em] text-xs font-bold text-brand-green">{eyebrow}</span>}
          <h1 className="text-3xl md:text-5xl font-bold text-white mt-3 leading-tight">{title}</h1>
          {subtitle && <p className="text-brand-gray/75 max-w-2xl mt-4 text-base md:text-lg">{subtitle}</p>}
        </motion.div>
      </div>
    </section>
  );
}
