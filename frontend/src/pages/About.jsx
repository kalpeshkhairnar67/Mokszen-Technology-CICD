
import { useRef, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  motion,
  useScroll,
  useTransform,
  useInView,
  useMotionValue,
  useSpring,
} from "framer-motion";
import {
  FiTarget,
  FiEye,
  FiHeart,
  FiMapPin,
  FiCalendar,
  FiUsers,
  FiBriefcase,
  FiTrendingUp,
  FiAward,
  FiCode,
  FiCloud,
  FiSmartphone,
  FiShield,
  FiZap,
  FiGlobe,
  FiCheckCircle,
  FiLayers,
  FiCompass,
  FiAnchor,
  FiArrowUpRight,
  FiFileText,
  FiSun,
  FiSend,
  FiHome,
  FiGrid,
} from "react-icons/fi";
import Reveal from "../components/ui/Reveal";
import shamudriLogo from "../assets/shamudri-logo-transparent.png";

/* ================================================================== */
/*  Text animation primitives                                          */
/* ================================================================== */

function UncoverText({ text, as: Tag = "h1", className = "", trigger = "inView" }) {
  const words = text.split(" ");
  const initial = { y: "110%" };
  const target = { y: "0%" };
  const sharedProps =
    trigger === "mount"
      ? { initial, animate: target }
      : { initial, whileInView: target, viewport: { once: true, amount: 0.15 } };
  return (
    <Tag className={className}>
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden align-bottom mr-[0.28em]">
          <motion.span
            className="inline-block"
            {...sharedProps}
            transition={{ duration: 0.75, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
          >
            {w}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

function ElasticText({ text, as: Tag = "h2", className = "" }) {
  const words = text.split(" ");
  return (
    <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.15 }} transition={{ staggerChildren: 0.07 }}>
      <Tag className={className}>
        {words.map((w, i) => (
          <motion.span
            key={i}
            className="inline-block mr-[0.3em]"
            variants={{ hidden: { opacity: 0, scale: 0.3, y: 24 }, show: { opacity: 1, scale: 1, y: 0 } }}
            transition={{ type: "spring", stiffness: 260, damping: 13 }}
          >
            {w}
          </motion.span>
        ))}
      </Tag>
    </motion.div>
  );
}

function HangmanText({ text, as: Tag = "h2", className = "" }) {
  const letters = text.split("");
  return (
    <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.15 }} transition={{ staggerChildren: 0.032 }}>
      <Tag className={className}>
        {letters.map((l, i) => (
          <motion.span
            key={i}
            className="inline-block"
            style={{ whiteSpace: l === " " ? "pre" : "normal" }}
            variants={{ hidden: { opacity: 0, y: -50, rotate: -12 }, show: { opacity: 1, y: 0, rotate: 0 } }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          >
            {l}
          </motion.span>
        ))}
      </Tag>
    </motion.div>
  );
}

function BreakupText({ text, as: Tag = "h2", className = "" }) {
  const letters = useState(() =>
    text.split("").map((l) => ({
      l,
      x: (Math.random() - 0.5) * 70,
      y: (Math.random() - 0.5) * 70,
      r: (Math.random() - 0.5) * 80,
    }))
  )[0];
  return (
    <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.15 }} transition={{ staggerChildren: 0.018 }}>
      <Tag className={className}>
        {letters.map((item, i) => (
          <motion.span
            key={i}
            className="inline-block"
            style={{ whiteSpace: item.l === " " ? "pre" : "normal" }}
            variants={{
              hidden: { opacity: 0, x: item.x, y: item.y, rotate: item.r },
              show: { opacity: 1, x: 0, y: 0, rotate: 0 },
            }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            {item.l}
          </motion.span>
        ))}
      </Tag>
    </motion.div>
  );
}

function ShuffleText({ text, className = "" }) {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.15 });
  const [display, setDisplay] = useState(text);
  useEffect(() => {
    if (!inView) return;
    let frame = 0;
    const totalFrames = 28;
    const id = setInterval(() => {
      frame++;
      const revealCount = Math.floor((frame / totalFrames) * text.length);
      setDisplay(
        text
          .split("")
          .map((c, i) => (c === " " ? " " : i < revealCount ? c : chars[Math.floor(Math.random() * chars.length)]))
          .join("")
      );
      if (frame >= totalFrames) {
        setDisplay(text);
        clearInterval(id);
      }
    }, 32);
    return () => clearInterval(id);
  }, [inView, text]);
  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}

function FlickerText({ text, className = "" }) {
  return (
    <motion.span
      className={className}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: [0, 1, 0.3, 1, 0.5, 1] }}
      viewport={{ once: true }}
      transition={{ duration: 1.3, times: [0, 0.2, 0.38, 0.55, 0.7, 1], ease: "easeInOut" }}
    >
      {text}
    </motion.span>
  );
}

function GradientFlowText({ text, className = "" }) {
  return (
    <motion.span
      className={`bg-clip-text text-transparent ${className}`}
      style={{
        backgroundImage: "linear-gradient(90deg, #5eead4, #60a5fa, #34d399, #5eead4)",
        backgroundSize: "300% auto",
      }}
      animate={{ backgroundPosition: ["0% center", "300% center"] }}
      transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
    >
      {text}
    </motion.span>
  );
}

function RippleText({ text, as: Tag = "h2", className = "" }) {
  const letters = text.split("");
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  return (
    <Tag ref={ref} className={className}>
      {letters.map((l, i) => (
        <motion.span
          key={i}
          className="inline-block"
          style={{ whiteSpace: l === " " ? "pre" : "normal" }}
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: [16, 0, -5, 0] } : {}}
          transition={{
            opacity: { duration: 0.4, delay: i * 0.03 },
            y: {
              duration: 2.2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.09,
              times: [0, 0.25, 0.6, 1],
            },
          }}
        >
          {l}
        </motion.span>
      ))}
    </Tag>
  );
}

/* ================================================================== */
/*  Card / border / button animation primitives                        */
/* ================================================================== */

function GradientBorderCard({ children, className = "", speed = 7, shape = "rounded-2xl" }) {
  return (
    <div className={`relative ${shape} p-[1.5px] overflow-hidden ${className}`}>
      <motion.div
        className="absolute inset-[-60%]"
        style={{ background: "conic-gradient(from 0deg, transparent 0%, #34d399 15%, transparent 32%, #60a5fa 58%, transparent 74%)" }}
        animate={{ rotate: 360 }}
        transition={{ duration: speed, repeat: Infinity, ease: "linear" }}
      />
      <div className={`relative h-full w-full ${shape} bg-brand-dark`}>{children}</div>
    </div>
  );
}

function BeamBorderCard({ children, className = "", speed = 3.5, shape = "rounded-2xl" }) {
  return (
    <div className={`relative ${shape} p-[1.5px] overflow-hidden ${className}`}>
      <motion.div
        className="absolute inset-[-60%]"
        style={{ background: "conic-gradient(from 0deg, transparent 0%, transparent 90%, #5eead4 95%, transparent 100%)" }}
        animate={{ rotate: 360 }}
        transition={{ duration: speed, repeat: Infinity, ease: "linear" }}
      />
      <div className={`relative h-full w-full ${shape} bg-brand-dark overflow-hidden`}>{children}</div>
    </div>
  );
}

function TiltCard({ children, className = "" }) {
  const ref = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 200, damping: 20 });
  const handleMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const handleLeave = () => {
    mx.set(0);
    my.set(0);
  };
  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ rotateX, rotateY, transformPerspective: 800 }}
      whileHover={{ scale: 1.03 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function MagneticButton({ children, className = "", onClick }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 150, damping: 12 });
  const sy = useSpring(y, { stiffness: 150, damping: 12 });
  const handleMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left - rect.width / 2) * 0.3);
    y.set((e.clientY - rect.top - rect.height / 2) * 0.3);
  };
  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };
  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={onClick}
      style={{ x: sx, y: sy }}
      whileTap={{ scale: 0.95 }}
      className={className}
    >
      {children}
    </motion.button>
  );
}

function AnimatedCounter({ value, suffix = "", duration = 1.6 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.8 });
  const [display, setDisplay] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let start = null;
    const step = (ts) => {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / (duration * 1000), 1);
      setDisplay(Math.floor(progress * value));
      if (progress < 1) requestAnimationFrame(step);
      else setDisplay(value);
    };
    requestAnimationFrame(step);
  }, [inView, value, duration]);
  return (
    <span ref={ref} className="tabular-nums">
      {display}
      {suffix}
    </span>
  );
}

function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[3px] bg-brand-gradient z-[60] origin-left"
      style={{ scaleX: scrollYProgress }}
    />
  );
}

function RadialStat({ value, label, sublabel, gradientId }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const r = 46;
  const circumference = 2 * Math.PI * r;
  return (
    <div ref={ref} className="flex items-center gap-4">
      <svg width="92" height="92" viewBox="0 0 100 100" className="shrink-0 -rotate-90">
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#34d399" />
            <stop offset="100%" stopColor="#60a5fa" />
          </linearGradient>
        </defs>
        <circle cx="50" cy="50" r={r} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="8" />
        <motion.circle
          cx="50"
          cy="50"
          r={r}
          fill="none"
          stroke={`url(#${gradientId})`}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={inView ? { strokeDashoffset: circumference * (1 - value / 100) } : {}}
          transition={{ duration: 1.4, ease: "easeOut" }}
        />
      </svg>
      <div>
        <p className="text-white font-bold text-2xl leading-none">
          {inView ? <AnimatedCounter value={value} suffix="%" /> : "0%"}
        </p>
        <p className="text-brand-gray/70 text-sm mt-1">{label}</p>
        {sublabel && <p className="text-brand-gray/50 text-xs">{sublabel}</p>}
      </div>
    </div>
  );
}

/* ================================================================== */
/*  Data                                                                */
/* ================================================================== */

const heroCapabilities = ["CRM", "ERP", "Mobile Apps", "Web Platforms", "Cloud & DevOps"];

const heroStats = [
  { icon: FiCalendar, value: 2024, suffix: "", label: "Founded", isYear: true },
  { icon: FiUsers, value: 50, suffix: "+", label: "Team members" },
  { icon: FiGlobe, value: 3, suffix: "+", label: "Industries served" },
  { icon: FiAward, value: 100, suffix: "%", label: "Senior-led delivery" },
];

const values = [
  { icon: FiCheckCircle, title: "Integrity", desc: "We do what we say, and say what we mean, on every project." },
  { icon: FiLayers, title: "Craftsmanship", desc: "We take pride in clean, maintainable, well-tested code." },
  { icon: FiUsers, title: "Partnership", desc: "We treat every client engagement as a long-term relationship." },
  { icon: FiCompass, title: "Curiosity", desc: "We stay ahead of the technology curve so our clients don't have to." },
  { icon: FiShield, title: "Transparency", desc: "Clear timelines, clear costs, clear communication — no surprises." },
  { icon: FiZap, title: "Agility", desc: "We adapt fast when requirements change, without breaking momentum." },
];

const VALUE_OFFSETS = ["-translate-y-6", "translate-y-6", "translate-y-1 scale-[0.94]", "-translate-y-10"];
const VALUE_SHAPES = [
  "rounded-[2rem]",
  "rounded-tr-[3rem] rounded-bl-[3rem] rounded-tl-lg rounded-br-lg",
  "rounded-[3rem_1rem_3rem_1rem]",
  "rounded-2xl rounded-tl-[3.5rem] rounded-br-[3.5rem]",
];
const VALUE_TEXT_VARIANTS = [ElasticText, HangmanText, BreakupText, ShuffleText];

const timeline = [
  {
    year: "Jul 2024",
    title: "MoksZen Founded",
    desc: "Started in Narhe, Pune with a small team of engineers and designers who believed enterprise software didn't have to feel like enterprise software.",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80",
    icon: FiAnchor,
  },
  {
    year: "Sep 2024",
    title: "First Enterprise Client",
    desc: "Delivered our first CRM implementation for a retail group, proving the model: senior engineers, direct communication, real ownership.",
    image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?auto=format&fit=crop&w=900&q=80",
    icon: FiCheckCircle,
  },
  {
    year: "Jan 2025",
    title: "Team Expansion",
    desc: "Grew to a cross-functional team of 25+ across engineering, QA and design to support multiple concurrent client engagements.",
    image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=900&q=80",
    icon: FiUsers,
  },
  {
    year: "Apr 2025",
    title: "Shamudri Group Partnership",
    desc: "Became the official technology partner for Shamudri Group's travel platforms — our largest and most ambitious engagement to date.",
    image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=900&q=80",
    icon: FiGlobe,
  },
  {
    year: "Nov 2025",
    title: "Delivery Framework Matured",
    desc: "Codified our internal process playbook for CRM/ERP rollouts, cutting average delivery timelines while raising QA coverage.",
    image: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=900&q=80",
    icon: FiTrendingUp,
  },
  {
    year: "2026",
    title: "Product Suite Launch",
    desc: "Launched our in-house CRM, ERP and vertical SaaS product line — turning years of client-project learning into reusable products.",
    image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=900&q=80",
    icon: FiAward,
  },
];

const expertise = [
  { icon: FiUsers, title: "CRM Solutions", desc: "Custom and platform-based CRM builds that sales teams actually want to use.", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1600&q=90", path: "/services/crm-solutions" },
  { icon: FiLayers, title: "ERP Systems", desc: "End-to-end ERP for inventory, finance and operations, tailored to how you run.", image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1600&q=90", path: "/services/erp-systems" },
  { icon: FiSmartphone, title: "Mobile Apps", desc: "Native-feel iOS and Android apps built on a single, maintainable codebase.", image: "https://images.unsplash.com/photo-1587614382346-4ec70e388b28?auto=format&fit=crop&w=1600&q=90", path: "/services/mobile-apps" },
  { icon: FiCode, title: "Web Platforms", desc: "Fast, accessible, SEO-ready web applications built for scale from day one.", image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1600&q=90", path: "/services/web-platforms" },
  { icon: FiCloud, title: "Cloud & DevOps", desc: "Cloud architecture, CI/CD and infrastructure that scales without babysitting.", image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=1600&q=90", path: "/services/cloud-devops" },
  { icon: FiShield, title: "Security & QA", desc: "Security-minded engineering and rigorous testing baked into every sprint.", image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1600&q=90", path: "/services/security-qa" },
];

function ExpertiseGrid({ items }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 gap-y-6 pb-4">
      {items.map((e, i) => {
        const shape = VALUE_SHAPES[i % 4];
        return (
          <motion.div
            key={e.title}
            initial={{ opacity: 0, y: 26, scale: 0.92 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, delay: (i % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              className="h-full"
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut", delay: i * 0.25 }}
            >
              <TiltCard className="h-full">
                <BeamBorderCard speed={6} shape={shape} className="h-full">
                  <Link to={e.path} className={`relative group block h-full overflow-hidden ${shape}`}>
                    <div className="h-32 overflow-hidden">
                      <motion.img
                        src={e.image}
                        alt={e.title}
                        className="h-full w-full object-cover"
                        initial={{ scale: 1.05 }}
                        whileHover={{ scale: 1.15 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                      />
                    </div>
                    <div className="p-5">
                      <motion.span whileHover={{ rotate: -12, scale: 1.15 }} className="inline-block">
                        <e.icon className="text-brand-blue text-xl mb-2" />
                      </motion.span>
                      <h3 className="text-white font-bold text-xl mb-1.5">{e.title}</h3>
                      <p className="text-brand-gray/70 text-lg">{e.desc}</p>
                      <span className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-brand-green opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                        Learn more <FiArrowUpRight />
                      </span>
                    </div>
                  </Link>
                </BeamBorderCard>
              </TiltCard>
            </motion.div>
          </motion.div>
        );
      })}
    </div>
  );
}

const shamudriStats = [
  { value: 3, suffix: "+", label: "Travel platforms modernized" },
  { value: 100, suffix: "%", label: "Dedicated delivery team" },
  { value: 24, suffix: "/7", label: "Support coverage" },
];

const shamudriServices = [
  { icon: FiFileText, title: "Visa Services", desc: "Digital visa application and tracking platform" },
  { icon: FiSun, title: "Holiday Packages", desc: "Curated travel packages with online booking" },
  { icon: FiSend, title: "Flight Booking", desc: "Real-time flight search and reservation system" },
  { icon: FiHome, title: "Hotel Booking", desc: "Global hotel inventory with instant confirmation" },
  { icon: FiGrid, title: "Travel Dashboard", desc: "Comprehensive admin panel for travel operations", highlight: true },
  { icon: FiGlobe, title: "Travel Technology", desc: "End-to-end travel tech infrastructure" },
];

/* ================================================================== */
/*  Page                                                                */
/* ================================================================== */

export default function About() {
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: timelineRef, offset: ["start 0.8", "end 0.3"] });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  const scrollToContact = () => {
    const el = document.getElementById("contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div style={{ fontFamily: '"Times New Roman", Times, serif' }}>
      <ScrollProgressBar />

      <section className="relative overflow-hidden bg-brand-dark pt-28 pb-10 md:pt-32 md:pb-12">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1800&q=80"
            alt=""
            aria-hidden
            className="h-full w-full object-cover opacity-[0.14]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-dark via-brand-dark/95 to-brand-dark" />
        </div>

        <motion.div
          aria-hidden
          className="absolute -top-32 -left-32 h-[26rem] w-[26rem] rounded-full bg-brand-green/15 blur-3xl"
          animate={{ x: [0, 40, 0], y: [0, 30, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          aria-hidden
          className="absolute top-1/3 -right-40 h-[24rem] w-[24rem] rounded-full bg-brand-blue/15 blur-3xl"
          animate={{ x: [0, -30, 0], y: [0, 25, 0], scale: [1, 1.15, 1] }}
          transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }}
        />
        <div
          aria-hidden
          className="absolute inset-0 opacity-[0.1]"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.6) 1px, transparent 1px)",
            backgroundSize: "26px 26px",
          }}
        />

        <div className="container-x relative grid lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-14 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-brand-green/30 bg-brand-green/10 px-4 py-1.5 text-sm font-bold tracking-widest text-brand-green mb-5"
            >
              <FiZap />
              <FlickerText text="MOKSZEN TECHNOLOGY PVT. LTD." />
            </motion.div>

            <UncoverText
              text="Enterprise software, built by a team that ships"
              className="text-5xl md:text-7xl font-bold text-white leading-[1.06] mb-4"
              trigger="mount"
            />

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-5"
            >
              <ShuffleText
                text="This is the story of MoksZen — who we are, what we believe, and how we build."
                className="text-brand-green/90 text-xl md:text-2xl font-semibold tracking-wide"
              />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="text-brand-gray/75 text-xl md:text-2xl leading-relaxed max-w-xl mb-5"
            >
              MoksZen Technology Pvt. Ltd. is a Pune-based IT services company, founded in July 2024
              and built around a senior-led, <GradientFlowText text="50+ person team" className="font-semibold" />{" "}
              spanning engineering, QA and design. We specialize in CRM, ERP, mobile, web and cloud
              platforms for mid-size enterprises across retail, travel and logistics — and we're the
              official technology partner behind Shamudri Group's travel platforms.
            </motion.p>

            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              transition={{ staggerChildren: 0.08 }}
              className="flex flex-wrap gap-2 mb-8"
            >
              {heroCapabilities.map((c) => (
                <motion.span
                  key={c}
                  variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }}
                  animate={{ y: [0, -4, 0] }}
                  transition={{ y: { duration: 3, repeat: Infinity, ease: "easeInOut" } }}
                  whileHover={{ scale: 1.08, borderColor: "rgba(52,211,153,0.6)" }}
                  className="text-base font-semibold text-white/80 border border-white/10 bg-white/5 rounded-full px-3.5 py-1.5 cursor-default"
                >
                  {c}
                </motion.span>
              ))}
            </motion.div>

            <div className="flex flex-wrap gap-4 mb-8">
              <MagneticButton
                onClick={scrollToContact}
                className="group relative inline-flex items-center gap-2 rounded-full bg-brand-gradient px-7 py-3.5 text-brand-dark font-bold text-lg shadow-lg shadow-brand-green/20 transition-shadow hover:shadow-brand-green/40"
              >
                Start a Project
                <FiArrowUpRight className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </MagneticButton>
              <MagneticButton
                onClick={scrollToContact}
                className="group relative inline-flex items-center gap-2 rounded-full border border-white/15 px-7 py-3.5 text-white font-bold text-lg overflow-hidden"
              >
                <span className="absolute inset-0 rounded-full border border-brand-green/0 group-hover:border-brand-green/60 transition-colors duration-300" />
                See Our Work
                <FiArrowUpRight className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </MagneticButton>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 border-t border-white/10 pt-6">
              {heroStats.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  whileHover={{ y: -3 }}
                >
                  <s.icon className="text-brand-green text-lg mb-1.5" />
                  <p className="text-white font-bold text-2xl md:text-3xl">
                    {s.isYear ? s.value : <AnimatedCounter value={s.value} suffix={s.suffix} />}
                  </p>
                  <p className="text-brand-gray/60 text-xs md:text-sm mt-0.5">{s.label}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="relative h-[30rem] md:h-[34rem]">
            <motion.div
              initial={{ opacity: 0, x: 40, scale: 0.94 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              animate={{ y: [0, -10, 0] }}
              className="absolute left-0 top-0 w-[58%] h-full"
            >
              <BeamBorderCard shape="rounded-[2rem]" className="h-full shadow-2xl shadow-black/50">
                <div className="h-full overflow-hidden rounded-[2rem]">
                  <motion.img
                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80"
                    alt="MoksZen engineers collaborating on a project"
                    className="h-full w-full object-cover"
                    initial={{ scale: 1.08 }}
                    whileHover={{ scale: 1.16 }}
                    transition={{ duration: 0.9, ease: "easeOut" }}
                  />
                </div>
              </BeamBorderCard>

              <motion.div
                aria-hidden
                className="absolute -top-5 -right-5 h-14 w-14"
                animate={{ rotate: 360 }}
                transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
              >
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
                  className="h-14 w-14 rounded-2xl bg-brand-dark2 border border-white/10 flex items-center justify-center shadow-lg"
                >
                  <FiCode className="text-brand-green text-xl" />
                </motion.div>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50, y: -20 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              animate={{ y: [0, 10, 0] }}
              className="absolute right-0 top-0 w-[38%] h-[47%]"
            >
              <GradientBorderCard shape="rounded-[1.5rem]" speed={6} className="h-full shadow-xl shadow-black/40">
                <div className="h-full overflow-hidden rounded-[1.5rem]">
                  <motion.img
                    src="https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=800&q=80"
                    alt="Product strategy discussion"
                    className="h-full w-full object-cover"
                    initial={{ scale: 1.05 }}
                    whileHover={{ scale: 1.14 }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                  />
                </div>
              </GradientBorderCard>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50, y: 20 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              animate={{ y: [0, -8, 0] }}
              className="absolute right-0 bottom-0 w-[38%] h-[47%]"
            >
              <GradientBorderCard shape="rounded-[1.5rem]" speed={9} className="h-full shadow-xl shadow-black/40">
                <div className="h-full overflow-hidden rounded-[1.5rem]">
                  <motion.img
                    src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=800&q=80"
                    alt="Engineer reviewing code on a laptop"
                    className="h-full w-full object-cover"
                    initial={{ scale: 1.05 }}
                    whileHover={{ scale: 1.14 }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                  />
                </div>
              </GradientBorderCard>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20, y: 20 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.45, duration: 0.6 }}
              animate={{ y: [0, 10, 0] }}
              className="absolute -bottom-6 left-[8%] rounded-2xl border border-white/10 bg-brand-dark2/90 backdrop-blur px-5 py-4 shadow-xl flex items-center gap-3 max-w-[15rem]"
            >
              <span className="h-10 w-10 shrink-0 rounded-full bg-brand-gradient flex items-center justify-center text-brand-dark">
                <FiAward />
              </span>
              <div>
                <p className="text-white font-bold text-base leading-tight">Senior-led delivery</p>
                <p className="text-brand-gray/60 text-sm">Every engagement, every sprint</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-brand-dark">
        <div className="container-x grid lg:grid-cols-3 gap-6">
          {[
            { icon: FiTarget, color: "text-brand-green", title: "Our Mission", desc: "To help businesses eliminate operational friction by building software that fits how they actually work — not the other way around.", image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80" },
            { icon: FiEye, color: "text-brand-blue", title: "Our Vision", desc: "To become India's most trusted technology partner for mid-size enterprises undergoing digital transformation.", image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=800&q=80" },
            { icon: FiHeart, color: "text-brand-green", title: "Why Choose MoksZen", desc: "A senior-led team, transparent communication, and a product mindset that treats your software like it's our own.", image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=800&q=80" },
          ].map((c, i) => (
            <Reveal key={c.title} direction={i === 0 ? "left" : i === 1 ? "up" : "right"} delay={i * 0.12}>
              <TiltCard className="group relative rounded-2xl border border-white/8 overflow-hidden h-full hover:border-brand-green/40 transition-colors duration-300">
                <div className="h-40 overflow-hidden relative">
                  <motion.img
                    src={c.image}
                    alt={c.title}
                    className="h-full w-full object-cover"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-dark to-transparent" />
                </div>
                <div className="p-8 relative">
                  <c.icon className={`${c.color} text-3xl mb-4`} />
                  <h3 className="text-white font-bold text-2xl mb-2">{c.title}</h3>
                  <p className="text-brand-gray/70 text-xl leading-relaxed">{c.desc}</p>
                  <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl">
                    <div className="absolute top-0 -left-1/3 h-full w-1/3 bg-white/10 skew-x-[-20deg] -translate-x-[150%] group-hover:translate-x-[420%] transition-transform duration-700 ease-out" />
                  </div>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="py-12 bg-brand-dark2 overflow-hidden">
        <div className="container-x">
          <div className="mb-8">
            <FlickerText text="OUR VALUES" className="text-brand-green text-base font-bold tracking-widest" />
            <BreakupText text="What guides how we build" as="h2" className="text-5xl md:text-6xl font-bold text-white mt-2" />
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10 sm:gap-y-12 lg:gap-y-14 pb-6">
            {values.map((v, i) => {
              const shape = VALUE_SHAPES[i % 4];
              const offset = VALUE_OFFSETS[i % 4];
              const TitleVariant = VALUE_TEXT_VARIANTS[i % 4];
              return (
                <motion.div
                  key={v.title}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ delay: i * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className={`relative group ${shape} ${offset} transition-transform duration-500`}
                >
                  <div className={`absolute inset-0 ${shape} border border-white/10 group-hover:border-transparent transition-colors duration-300`} />
                  <div className={`absolute inset-0 ${shape} opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-[1.5px] overflow-hidden pointer-events-none`}>
                    <div className={`h-full w-full ${shape}`} style={{ background: "linear-gradient(120deg, #34d399, #60a5fa, #34d399)" }} />
                  </div>
                  <motion.div whileHover={{ y: -10, scale: 1.02 }} className={`relative ${shape} bg-brand-dark2 m-[1.5px] p-8 h-full`}>
                    <motion.div whileHover={{ rotate: -10, scale: 1.15 }} className="inline-block">
                      <v.icon className="text-4xl text-brand-green mb-4" />
                    </motion.div>
                    <span className="text-4xl font-bold text-gradient block mb-1">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="text-white font-bold text-2xl md:text-3xl mt-2 mb-2">
                      {TitleVariant === ShuffleText ? (
                        <ShuffleText text={v.title} />
                      ) : (
                        <TitleVariant text={v.title} as="span" className="" />
                      )}
                    </h3>
                    <p className="text-brand-gray/70 text-xl leading-relaxed">{v.desc}</p>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-12 bg-brand-dark">
        <div className="container-x">
          <div className="mb-8">
            <FlickerText text="WHAT WE BUILD" className="text-brand-blue text-base font-bold tracking-widest" />
            <RippleText text="Software across the full stack" as="h2" className="text-4xl md:text-5xl font-bold text-white mt-2" />
          </div>
          <ExpertiseGrid items={expertise} />
        </div>
      </section>

      <section className="py-12 bg-brand-dark2">
        <div className="container-x">
          <div className="mb-8">
            <FlickerText text="OUR JOURNEY" className="text-brand-green text-sm font-bold tracking-widest" />
            <HangmanText text="Milestones since day one" as="h2" className="text-4xl md:text-5xl font-bold text-white mt-2" />
          </div>
          <div ref={timelineRef} className="relative max-w-4xl mx-auto">
            <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-px bg-white/10" />
            <motion.div
              className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-0 w-px bg-brand-gradient origin-top"
              style={{ height: lineHeight }}
            />
            <div className="space-y-10">
              {timeline.map((t, i) => {
                const isLeft = i % 2 === 0;
                return (
                  <div key={t.title} className="relative md:grid md:grid-cols-2 md:gap-10 items-center">
                    <motion.span
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true, amount: 0.8 }}
                      transition={{ type: "spring", stiffness: 300, damping: 15 }}
                      className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-1 h-9 w-9 -translate-x-1/2 rounded-full bg-brand-gradient flex items-center justify-center z-10 shadow-lg shadow-black/40"
                    >
                      <t.icon className="text-brand-dark text-base" />
                    </motion.span>

                    <motion.div
                      initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{ duration: 0.6, ease: "easeOut" }}
                      className={`pl-16 md:pl-0 ${isLeft ? "md:col-start-1 md:text-right md:pr-14" : "md:col-start-2 md:pl-14"}`}
                    >
                      <p className="text-brand-green text-base font-bold mb-1 tracking-wide">{t.year}</p>
                      <h3 className="text-white font-bold text-2xl mb-2">{t.title}</h3>
                      <p className="text-brand-gray/70 text-xl leading-relaxed">{t.desc}</p>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, x: isLeft ? 40 : -40, scale: 0.9 }}
                      whileInView={{ opacity: 1, x: 0, scale: 1 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
                      className={`pl-16 md:pl-0 mt-5 md:mt-0 rounded-2xl overflow-hidden border border-white/8 ${
                        isLeft ? "md:col-start-2 md:pl-14" : "md:col-start-1 md:row-start-1 md:pr-14"
                      }`}
                    >
                      <img src={t.image} alt={t.title} className="h-40 w-full object-cover" />
                    </motion.div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-brand-dark relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1800&q=80"
            alt=""
            aria-hidden
            className="h-full w-full object-cover opacity-[0.14]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-dark via-brand-dark/95 to-brand-dark" />
        </div>
        <motion.div
          aria-hidden
          className="absolute top-0 right-0 h-96 w-96 rounded-full bg-brand-blue/10 blur-3xl"
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="container-x relative">
          <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-10 lg:gap-12 items-start mb-10">
            <div>
              <Reveal>
                <span className="inline-flex items-center gap-2 rounded-full border border-brand-green/30 bg-brand-green/10 px-4 py-1.5 text-sm font-bold tracking-wide text-brand-green mb-5">
                  <FiGlobe /> Featured Partnership
                </span>
              </Reveal>
              <ShuffleText text="Shamudri Group — engineering the future of travel" className="text-4xl md:text-5xl font-bold text-white max-w-3xl mb-5 block" />
              <Reveal delay={0.15}>
                <p className="text-brand-gray/70 text-xl leading-relaxed max-w-2xl mb-4">
                  Since 2025, MoksZen has served as the official technology partner for Shamudri Group,
                  building and maintaining the platforms that power their travel and booking business —
                  from customer-facing booking flows to the internal tools their operations team relies on daily.
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <p className="text-brand-gray/70 text-xl leading-relaxed max-w-2xl mb-8">
                  What started as a single booking-platform rebuild has grown into a standing engineering
                  partnership: a dedicated MoksZen pod plans releases alongside Shamudri's own team, ships
                  on a predictable sprint cadence, and stays on call through every peak travel season.
                </p>
              </Reveal>

              <Reveal delay={0.28}>
                <motion.a
                  href="https://shamudritourism.ae/"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="group inline-flex items-center gap-2 rounded-full bg-brand-gradient px-6 py-3 text-brand-dark font-bold text-lg shadow-lg shadow-brand-green/20 transition-shadow hover:shadow-brand-green/40"
                >
                  Visit shamudritourism.ae
                  <FiArrowUpRight className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </motion.a>
              </Reveal>
            </div>

            <motion.div
              initial={{ opacity: 0, x: 30, scale: 0.95 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <BeamBorderCard speed={5} shape="rounded-[1.75rem]" className="shadow-2xl shadow-black/50">
                <div className="p-7">
                  <a
                    href="https://shamudritourism.ae/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 mb-6 w-fit"
                  >
                    <img
                      src={shamudriLogo}
                      alt="Shamudri Group logo"
                      className="h-24 w-24 shrink-0 object-contain"
                    />
                    <div>
                      <p className="text-white font-bold text-lg leading-tight group-hover:text-brand-green transition-colors">Shamudri Group</p>
                      <p className="text-brand-gray/60 text-sm">Official Technology Partner</p>
                    </div>
                  </a>

                  <div className="grid grid-cols-2 gap-4">
                    {shamudriServices.map((s, idx) => (
                      <motion.div
                        key={s.title}
                        initial={{ opacity: 0, y: 20, scale: 0.92 }}
                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                        viewport={{ once: true, amount: 0.4 }}
                        whileHover={{ y: -4, borderColor: "rgba(52,211,153,0.4)" }}
                        transition={{ delay: idx * 0.08, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                        className={`rounded-2xl border p-4 ${
                          s.highlight ? "border-brand-green/40 bg-brand-green/5" : "border-white/8 bg-brand-dark2/40"
                        }`}
                      >
                        <motion.span whileHover={{ rotate: -10, scale: 1.15 }} className="inline-block">
                          <s.icon className="text-brand-green text-lg mb-2" />
                        </motion.span>
                        <p className="text-white font-bold text-lg leading-tight">{s.title}</p>
                        <p className="text-brand-gray/60 text-xs mt-1 leading-snug">{s.desc}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </BeamBorderCard>
            </motion.div>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 items-center mb-10">
            <Reveal direction="left">
              <div className="grid grid-cols-2 gap-4">
                <motion.img whileHover={{ scale: 1.04 }} transition={{ duration: 0.4 }} src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=900&q=85" alt="Airport travel terminal" className="rounded-2xl h-52 w-full object-cover border border-white/8" />
                <motion.img whileHover={{ scale: 1.04 }} transition={{ duration: 0.4 }} src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=900&q=85" alt="Scenic travel destination" className="rounded-2xl h-52 w-full object-cover border border-white/8 mt-8" />
                <motion.img whileHover={{ scale: 1.04 }} transition={{ duration: 0.4 }} src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=900&q=85" alt="Traveler with luggage" className="rounded-2xl h-52 w-full object-cover border border-white/8 -mt-8" />
                <motion.img whileHover={{ scale: 1.04 }} transition={{ duration: 0.4 }} src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=900&q=85" alt="Team reviewing travel operations dashboards" className="rounded-2xl h-52 w-full object-cover border border-white/8" />
              </div>
            </Reveal>

            <Reveal direction="right" delay={0.1}>
              <BeamBorderCard speed={5}>
                <div className="p-8">
                  <h3 className="text-white font-bold text-3xl mb-4">What we deliver</h3>
                  <ul className="space-y-3 mb-6">
                    {[
                      "Customer booking platforms built for peak-season traffic",
                      "Internal operations tools for reservations and logistics",
                      "Ongoing feature development and platform maintenance",
                      "A dedicated support line for day-to-day issues",
                    ].map((item, i) => (
                      <motion.li
                        key={item}
                        initial={{ opacity: 0, x: 15 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 }}
                        className="flex items-start gap-3 text-brand-gray/80 text-xl"
                      >
                        <FiCheckCircle className="text-brand-green mt-1 shrink-0" />
                        {item}
                      </motion.li>
                    ))}
                  </ul>
                  <div className="border-t border-white/10 pt-5">
                    <p className="text-brand-gray/60 text-lg italic leading-relaxed">
                      "MoksZen plugged in like an extension of our own team — same urgency, same
                      ownership, no hand-holding required."
                    </p>
                    <p className="text-brand-green/80 text-sm font-semibold mt-3 tracking-wide">
                      — Shamudri Group, Technology Partnership Lead
                    </p>
                  </div>
                </div>
              </BeamBorderCard>
            </Reveal>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
            {shamudriStats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.1}>
                <div className="rounded-2xl border border-white/8 p-6 text-center bg-brand-dark2/40">
                  <p className="text-4xl font-bold text-gradient">
                    <AnimatedCounter value={s.value} suffix={s.suffix} />
                  </p>
                  <p className="text-brand-gray/60 text-base mt-2">{s.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}