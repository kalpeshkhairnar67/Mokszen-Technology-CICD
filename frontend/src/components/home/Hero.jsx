
import { useEffect, useState } from "react";
import { motion, AnimatePresence, animate } from "framer-motion";
import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import heroBg from "../../assets/hero-bg.jpg"; // save the image you sent as src/assets/hero-bg.jpg

const BRAND_BLUE = "#1990D1";
const BRAND_GREEN = "#5AAC4C";

// Each service = an image + a name. Swap the img URLs for your own assets any time.
const services = [
  {
    label: "AI Solutions",
    img: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=400&q=80",
  },
  {
    label: "Cloud Services",
    img: "https://images.unsplash.com/photo-1560732488-6b0df240254a?auto=format&fit=crop&w=400&q=80",
  },
  {
    label: "Web Development",
    img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=400&q=80",
  },
  {
    label: "Cybersecurity",
    img: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=400&q=80",
  },
  {
    label: "ERP & CRM Systems",
    img: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=400&q=80",
  },
  {
    label: "IT Consulting",
    img: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=400&q=80",
  },
  {
    label: "Mobile Apps",
    img: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=400&q=80",
  },
];

// Headline + subtext rotate continuously through these. Line 1 always enters/exits
// from the left, line 2 always from the right, and the subtext alternates sides
// each cycle — so the page keeps talking, never sits static.
const heroSlides = [
  {
    line1: "Turning bold ideas into",
    line2: "software that scales.",
    sub: "MoksZen Technology designs and builds enterprise software and AI systems engineered for real-world scale — from first line of code to global rollout.",
  },
  {
    line1: "Engineering platforms that",
    line2: "power real businesses.",
    sub: "From ERP to CRM to custom cloud infrastructure, we build the systems your teams actually rely on every single day.",
  },
  {
    line1: "AI that works as hard",
    line2: "as your business does.",
    sub: "We design intelligent automation and AI-driven tools that cut manual work and unlock real, measurable efficiency.",
  },
  {
    line1: "From first sprint to",
    line2: "global rollout.",
    sub: "60+ projects delivered and 40+ happy clients — a track record of shipping software that grows with you.",
  },
];

// Small, compact stats — each counts up from 0 once on load.
const stats = [
  { target: 60, suffix: "+", label: "Projects Delivered" },
  { target: 40, suffix: "+", label: "Happy Clients" },
  { target: 8, suffix: "+", label: "Industries Served" },
];

// Shortest signed distance from `i` to `activeIndex` on a circular track,
// e.g. with 7 items, item 6 is distance -1 from item 0, not +6.
function signedDistance(i, activeIndex, len) {
  let d = i - activeIndex;
  if (d > len / 2) d -= len;
  if (d < -len / 2) d += len;
  return d;
}

// Animates a number from 0 up to `target` once, returning the current rounded value.
function useCountUp(target, duration = 1.4, delay = 0) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    const controls = animate(0, target, {
      duration,
      delay,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [target, duration, delay]);
  return value;
}

// Tracks viewport width so the carousel can use real px math that adapts on resize.
function useViewportWidth() {
  const [width, setWidth] = useState(
    typeof window !== "undefined" ? window.innerWidth : 1280
  );
  useEffect(() => {
    const onResize = () => setWidth(window.innerWidth);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  return width;
}

const popIn = {
  hidden: { opacity: 0, scale: 0.85 },
  show: { opacity: 1, scale: 1 },
};
const blurIn = {
  hidden: { opacity: 0, filter: "blur(8px)", scale: 0.97 },
  show: { opacity: 1, filter: "blur(0px)", scale: 1 },
};

// Directional slide variant — pass -1 for "from the left" or 1 for "from the right".
const slideVariant = (dir) => ({
  hidden: { opacity: 0, x: dir * 90 },
  show: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -dir * 90 },
});

export default function Hero() {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [slideIndex, setSlideIndex] = useState(0);
  const width = useViewportWidth();
  const isMobile = width < 640;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
  }, []);

  // Auto-advance the service carousel forever, one card at a time.
  useEffect(() => {
    if (reducedMotion) return;
    const interval = setInterval(() => {
      setActiveIndex((i) => (i + 1) % services.length);
    }, 1900);
    return () => clearInterval(interval);
  }, [reducedMotion]);

  // Auto-advance the headline/subtext content forever, cycling through heroSlides.
  useEffect(() => {
    if (reducedMotion) return;
    const interval = setInterval(() => {
      setSlideIndex((i) => (i + 1) % heroSlides.length);
    }, 4200);
    return () => clearInterval(interval);
  }, [reducedMotion]);

  const slide = heroSlides[slideIndex];
  const subDirection = slideIndex % 2 === 0 ? -1 : 1; // alternates left/right each cycle

  const projectsCount = useCountUp(stats[0].target, 1.4, 0.95);
  const clientsCount = useCountUp(stats[1].target, 1.4, 1.05);
  const industriesCount = useCountUp(stats[2].target, 1.4, 1.15);
  const countValues = [projectsCount, clientsCount, industriesCount];

  // On mobile: tighter spacing, smaller side-card scale/opacity so only 3 cards
  // realistically fit and nothing gets pushed off-screen or clipped.
  const SPACING = isMobile ? 92 : 165;
  const maxVisibleDistance = isMobile ? 1 : 2;

  return (
    <section className="relative z-0 isolate overflow-hidden min-h-[92vh] md:min-h-screen flex flex-col justify-center">
      {/* HD full-bleed background image — no extra space, fully covers the section */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBg})` }}
      />

      {/* Readability overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-brand-dark/90 via-brand-dark/70 to-brand-dark/95" />
      <div
        className="absolute inset-0 opacity-60"
        style={{
          background: `radial-gradient(circle at 30% 20%, ${BRAND_BLUE}33, transparent 55%), radial-gradient(circle at 75% 70%, ${BRAND_GREEN}26, transparent 55%)`,
        }}
      />

      <div className="container-x relative flex flex-col items-center text-center max-w-4xl mx-auto pt-24 pb-14">
        {/* Eyebrow — pops in. Size increased: bigger text + padding + dot */}
        <motion.span
          variants={popIn}
          initial="hidden"
          animate="show"
          transition={{ duration: 0.5, delay: 0.1 }}
          className="inline-flex items-center gap-2 rounded-full glass px-6 py-2.5 md:px-8 md:py-3 text-base md:text-lg font-bold mb-7"
          style={{ color: BRAND_GREEN }}
        >
          <span
            className="h-2.5 w-2.5 rounded-full animate-pulse"
            style={{ backgroundColor: BRAND_GREEN }}
          />
          Engineering the Future of Digital Business
        </motion.span>

        {/* Headline — content rotates forever. Line 1 always slides from the LEFT,
            line 2 always slides from the RIGHT, every time the text changes. */}
        <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold text-white leading-[1.08] mb-6 min-h-[2.3em] md:min-h-[2.2em]">
          <AnimatePresence mode="wait">
            <motion.span
              key={`line1-${slideIndex}`}
              variants={slideVariant(-1)}
              initial="hidden"
              animate="show"
              exit="exit"
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="block drop-shadow-[0_4px_20px_rgba(0,0,0,0.5)]"
            >
              {slide.line1}
            </motion.span>
          </AnimatePresence>
          <AnimatePresence mode="wait">
            <motion.span
              key={`line2-${slideIndex}`}
              variants={slideVariant(1)}
              initial="hidden"
              animate="show"
              exit="exit"
              transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="block"
              style={{
                backgroundImage: `linear-gradient(90deg, ${BRAND_BLUE}, ${BRAND_GREEN})`,
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              {slide.line2}
            </motion.span>
          </AnimatePresence>
        </h1>

        {/* Subtext — content rotates forever too, alternating sides each cycle */}
        <p className="text-white/80 text-lg md:text-xl max-w-2xl mb-8 leading-relaxed min-h-[3.5em] md:min-h-[2.5em]">
          <AnimatePresence mode="wait">
            <motion.span
              key={`sub-${slideIndex}`}
              variants={slideVariant(subDirection)}
              initial="hidden"
              animate="show"
              exit="exit"
              transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="inline-block"
            >
              {slide.sub}
            </motion.span>
          </AnimatePresence>
        </p>

        {/* CTAs — blur into focus, static */}
        <motion.div
          variants={blurIn}
          initial="hidden"
          animate="show"
          transition={{ duration: 0.6, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap items-center justify-center gap-4 mb-8"
        >
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full px-8 py-4 text-base font-semibold text-white shadow-2xl transition-transform hover:scale-[1.04]"
            style={{
              background: `linear-gradient(90deg, ${BRAND_BLUE}, ${BRAND_GREEN})`,
              boxShadow: `0 12px 30px ${BRAND_GREEN}33`,
            }}
          >
            Get Free Consultation <FiArrowRight />
          </Link>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 rounded-full px-8 py-4 text-base font-semibold border border-white/25 text-white transition-colors hover:bg-white/10"
          >
            Explore Our Work
          </Link>
        </motion.div>

        {/* Stats — compact size, each number counts up from 0 as it enters */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center justify-center gap-5 md:gap-7"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.95 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center gap-5 md:gap-7"
            >
              <div className="text-center">
                <p className="text-lg md:text-xl font-bold text-white leading-none">
                  {countValues[i]}
                  {stat.suffix}
                </p>
                <p className="text-[9px] md:text-[10px] text-white/50 uppercase tracking-wider mt-1">
                  {stat.label}
                </p>
              </div>
              {i < stats.length - 1 && <div className="h-6 w-px bg-white/15" />}
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Coverflow carousel — single line, center card large, sides shrink + fade,
          auto-advances forever, one card at a time.
          Mobile: shows 3 cards (center + 1 each side) with tighter spacing so
          nothing overflows the viewport. Desktop: shows 5 cards as before. */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.2 }}
        className="relative z-0 w-full max-w-full px-4 h-[200px] sm:h-[230px] md:h-[280px] flex items-center justify-center overflow-hidden"
        style={{ perspective: "1200px" }}
      >
        {services.map((service, i) => {
          const d = signedDistance(i, activeIndex, services.length);
          const abs = Math.abs(d);

          // Only render cards within the visible range for this screen size.
          if (abs > maxVisibleDistance) return null;

          const scale = abs === 0 ? (isMobile ? 1.05 : 1.15) : abs === 1 ? 0.78 : 0.58;
          const opacity = abs === 0 ? 1 : abs === 1 ? 0.5 : 0.22;
          const zIndex = 10 - abs;

          return (
            <motion.div
              key={service.label}
              className="absolute w-24 h-32 sm:w-32 sm:h-44 md:w-40 md:h-56 rounded-2xl overflow-hidden shadow-2xl ring-1 ring-white/10"
              animate={{
                x: d * SPACING,
                scale,
                opacity,
              }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              style={{ zIndex }}
            >
              <img
                src={service.img}
                alt={service.label}
                className="absolute inset-0 w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/95 via-brand-dark/15 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 px-2 sm:px-3 py-2 sm:py-3">
                <span className="text-[10px] sm:text-sm md:text-base font-semibold text-white leading-tight block">
                  {service.label}
                </span>
              </div>
              {abs === 0 && (
                <div
                  className="absolute inset-0 rounded-2xl ring-2"
                  style={{ boxShadow: `0 0 0 2px ${BRAND_GREEN}66, 0 20px 40px rgba(0,0,0,0.5)` }}
                />
              )}
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}