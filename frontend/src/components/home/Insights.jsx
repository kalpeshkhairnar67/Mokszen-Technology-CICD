import { motion } from "framer-motion";
import { FiArrowRight, FiCalendar } from "react-icons/fi";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";

const insights = [
  {
    title: "5 Signs Your Business Has Outgrown Spreadsheets",
    date: "June 2026",
    tag: "ERP",
    excerpt: "How to recognize when manual processes start costing more than a proper system would.",
  },
  {
    title: "Building a CRM Your Sales Team Will Actually Use",
    date: "May 2026",
    tag: "CRM",
    excerpt: "Adoption starts with workflow fit, not feature count. Here's what we've learned.",
  },
  {
    title: "Cloud Migration Without the Downtime",
    date: "April 2026",
    tag: "Cloud",
    excerpt: "A practical checklist for moving legacy systems to the cloud safely.",
  },
];

export default function Insights() {
  return (
    // Spacing tightened: the shared `section-y` utility was adding a large
    // block of top/bottom whitespace — replaced with an explicit, smaller
    // py-12 md:py-16 so the section doesn't add so much empty space.
    <section className="py-12 md:py-16 bg-brand-dark">
      <div className="container-x">
        <SectionHeading eyebrow="Insights" title="Latest from the MoksZen team" />
        {/* Grid gap trimmed slightly (gap-6 → gap-5) to close up extra
            space between the cards. */}
        <div className="grid md:grid-cols-3 gap-5">
          {insights.map((post, i) => (
            <Reveal key={post.title} delay={i * 0.1}>
              <motion.article
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                // Card padding bumped up (p-6 → p-7) so the larger text
                // inside still has comfortable breathing room.
                className="group relative rounded-2xl border border-white/8 bg-white/[0.03] p-7 h-full flex flex-col overflow-hidden hover:border-transparent transition-colors"
              >
                {/* animated gradient top border, sweeps in on hover */}
                <div className="absolute top-0 left-0 right-0 h-[3px] bg-brand-gradient scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />
                {/* shine sweep across the whole card */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background: "linear-gradient(115deg, transparent 30%, rgba(255,255,255,0.06) 50%, transparent 70%)",
                  }}
                />

                {/* Text sizes increased again throughout: tag, title,
                    excerpt, and the date/read-more footer all read a size
                    larger than the previous pass. */}
                <span className="text-base font-bold text-brand-green mb-4 w-fit rounded-full bg-brand-gradient-soft px-3.5 py-1.5 relative z-10">
                  {post.tag}
                </span>
                <h3 className="text-white text-2xl font-bold mb-3 leading-snug relative z-10 group-hover:text-brand-green transition-colors duration-300">
                  {post.title}
                </h3>
                <p className="text-brand-gray/70 text-lg leading-relaxed mb-6 flex-1 relative z-10">{post.excerpt}</p>
                <div className="flex items-center justify-between text-base text-brand-gray/50 relative z-10">
                  <span className="flex items-center gap-1.5"><FiCalendar size={17} /> {post.date}</span>
                  <span className="flex items-center gap-1 text-white font-semibold group-hover:gap-2 transition-all">
                    Read <FiArrowRight size={17} className="group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}