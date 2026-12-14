
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiZap,
  FiShield,
  FiUsers,
  FiTrendingUp,
  FiDollarSign,
  FiHeadphones,
  FiCheckCircle,
  FiBarChart2,
} from "react-icons/fi";
import Reveal from "../ui/Reveal";

const cardPairs = [
  {
    front: {
      icon: FiZap,
      title: "Fast Delivery",
      desc: "We work in two-week sprints and share a working build at the end of each one, so progress is something you can see, not just a status update.",
    },
    back: {
      icon: FiDollarSign,
      title: "Transparent Pricing",
      desc: "You get a clear, itemized quote before work starts and a weekly summary of hours and progress — nothing added without your sign-off.",
    },
  },
  {
    front: {
      icon: FiShield,
      title: "Secure by Design",
      desc: "Authentication, data handling, and access control are planned before development starts, then checked again before every release.",
    },
    back: {
      icon: FiHeadphones,
      title: "Ongoing Support",
      desc: "Once you're live, you're not on your own — bug fixes and questions go to a support channel your team can reach directly.",
    },
  },
  {
    front: {
      icon: FiUsers,
      title: "Dedicated Teams",
      desc: "The engineers who scope your project are the same ones who build it, so nothing gets lost in a hand-off partway through.",
    },
    back: {
      icon: FiCheckCircle,
      title: "Proven Process",
      desc: "Every project follows the same discovery-build-review cycle we've used across our past launches, so nothing is figured out on the fly.",
    },
  },
  {
    front: {
      icon: FiTrendingUp,
      title: "Built to Scale",
      desc: "We architect for the load you'll have in a year, using patterns that let you add capacity without a rebuild.",
    },
    back: {
      icon: FiBarChart2,
      title: "Data-Driven Decisions",
      desc: "We set up analytics from day one, so once you're live, what to improve next comes from real usage, not guesswork.",
    },
  },
];

const HEADING_WORDS = "Engineering trust, one project at a time".split(" ");

const bgImages = [
  "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1920&q=80",
  "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1920&q=80",
  "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1920&q=80",
  "https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7?auto=format&fit=crop&w=1920&q=80",
];
const BG_INTERVAL = 7000;

const faceContainer = {
  hidden: { transition: { staggerChildren: 0.06 } },
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.12 } },
};
const iconItem = {
  hidden: { opacity: 0, scale: 0.5 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } },
};
const textItem = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
};

const wordVariants = {
  hidden: { opacity: 0, y: 26, rotateX: -50, filter: "blur(6px)" },
  show: (i) => ({
    opacity: 1,
    y: 0,
    rotateX: 0,
    filter: "blur(0px)",
    transition: { duration: 0.55, delay: 0.15 + i * 0.07, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function CompanyHighlights() {
  const [flipped, setFlipped] = useState(() => cardPairs.map(() => false));
  const [bgIndex, setBgIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
  }, []);

  const setCardFlipped = (i, value) => {
    setFlipped((prev) => prev.map((v, idx) => (idx === i ? value : v)));
  };

  useEffect(() => {
    if (reducedMotion) return;
    const interval = setInterval(() => {
      setBgIndex((i) => (i + 1) % bgImages.length);
    }, BG_INTERVAL);
    return () => clearInterval(interval);
  }, [reducedMotion]);

  return (
    <section className="relative overflow-hidden py-12">
      {/* HD background slideshow — zooms in, then cross-fades to the next image */}
      <div className="absolute inset-0 -z-10 overflow-hidden bg-brand-dark2">
        <AnimatePresence>
          <motion.img
            key={bgIndex}
            src={bgImages[bgIndex]}
            alt=""
            initial={{ opacity: 0, scale: 1 }}
            animate={{
              opacity: 1,
              scale: reducedMotion ? 1 : 1.15,
            }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 1.2, ease: "easeInOut" },
              scale: { duration: BG_INTERVAL / 1000, ease: "linear" },
            }}
            className="absolute inset-0 w-full h-full object-cover"
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-brand-dark2/90" />
        <div
          className="absolute inset-0 opacity-70"
          style={{
            background:
              "radial-gradient(circle at 20% 15%, #1990D122, transparent 55%), radial-gradient(circle at 85% 80%, #5AAC4C1c, transparent 55%)",
          }}
        />
      </div>

      <div className="container-x relative">
        {/* Heading — eyebrow pops in with a scale, title reveals word by word then shimmers */}
        <div className="text-center mb-8">
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2.5 rounded-full glass px-5 py-2.5 text-base md:text-lg font-bold text-brand-green mb-4"
          >
            <span className="h-2 w-2 rounded-full bg-brand-green animate-pulse" />
            Why MoksZen
          </motion.span>

          <h2 className="text-4xl md:text-5xl font-bold leading-tight flex flex-wrap justify-center gap-x-3">
            {HEADING_WORDS.map((word, i) => (
              <motion.span
                key={`${word}-${i}`}
                custom={i}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.6 }}
                variants={wordVariants}
                style={{ display: "inline-block", transformOrigin: "50% 100%" }}
              >
                <motion.span
                  style={{
                    display: "inline-block",
                    backgroundImage:
                      "linear-gradient(90deg, #ffffff 0%, #34d399 25%, #ffffff 50%, #34d399 75%, #ffffff 100%)",
                    backgroundSize: "300% 100%",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                  animate={{ backgroundPosition: ["200% 0", "-200% 0"] }}
                  transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: "linear",
                    delay: 0.6 + i * 0.07,
                  }}
                >
                  {word}
                </motion.span>
              </motion.span>
            ))}
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {cardPairs.map((pair, i) => (
            <Reveal key={pair.front.title} delay={i * 0.08}>
              <div
                onMouseEnter={() => setCardFlipped(i, true)}
                onMouseLeave={() => setCardFlipped(i, false)}
                onFocus={() => setCardFlipped(i, true)}
                onBlur={() => setCardFlipped(i, false)}
                tabIndex={0}
                role="group"
                aria-label={`${pair.front.title}: ${pair.front.desc}. Also: ${pair.back.title}: ${pair.back.desc}`}
                className="w-full h-80 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-green/60 rounded-2xl"
                style={{ perspective: "1200px" }}
              >
                <motion.div
                  className="relative w-full h-full"
                  style={{ transformStyle: "preserve-3d" }}
                  animate={{ rotateY: flipped[i] ? 180 : 0 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                >
                  {/* Front face */}
                  <div
                    className="absolute inset-0 rounded-2xl border border-white/10 p-8 flex flex-col items-center justify-center text-center backdrop-blur-md bg-brand-dark2/70"
                    style={{ backfaceVisibility: "hidden" }}
                  >
                    <motion.div
                      variants={faceContainer}
                      initial="show"
                      animate={flipped[i] ? "hidden" : "show"}
                      className="flex flex-col items-center"
                    >
                      <motion.div
                        variants={iconItem}
                        className="h-16 w-16 rounded-xl bg-brand-gradient-soft border border-white/10 flex items-center justify-center text-brand-green text-3xl mb-5"
                      >
                        <pair.front.icon />
                      </motion.div>
                      <motion.h3 variants={textItem} className="text-white font-bold text-2xl mb-3">
                        {pair.front.title}
                      </motion.h3>
                      <motion.p variants={textItem} className="text-brand-gray/70 text-lg leading-relaxed">
                        {pair.front.desc}
                      </motion.p>
                    </motion.div>
                  </div>

                  {/* Back face */}
                  <div
                    className="absolute inset-0 rounded-2xl border border-brand-green/30 p-8 flex flex-col items-center justify-center text-center backdrop-blur-md bg-brand-gradient-soft"
                    style={{
                      backfaceVisibility: "hidden",
                      transform: "rotateY(180deg)",
                    }}
                  >
                    <motion.div
                      variants={faceContainer}
                      initial="hidden"
                      animate={flipped[i] ? "show" : "hidden"}
                      className="flex flex-col items-center"
                    >
                      <motion.div
                        variants={iconItem}
                        className="h-16 w-16 rounded-xl bg-brand-dark2 border border-white/10 flex items-center justify-center text-brand-green text-3xl mb-5"
                      >
                        <pair.back.icon />
                      </motion.div>
                      <motion.h3 variants={textItem} className="text-white font-bold text-2xl mb-3">
                        {pair.back.title}
                      </motion.h3>
                      <motion.p variants={textItem} className="text-brand-gray/80 text-lg leading-relaxed">
                        {pair.back.desc}
                      </motion.p>
                    </motion.div>
                  </div>
                </motion.div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}