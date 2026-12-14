

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiUpload, FiCheckCircle, FiUser, FiBriefcase, FiCalendar, FiArrowRight, FiUsers, FiTarget, FiTrendingUp, FiLoader, FiAlertCircle } from "react-icons/fi";
import { FaHandshake, FaGraduationCap, FaLightbulb } from "react-icons/fa";
import Reveal from "../components/ui/Reveal";
import SectionHeading from "../components/ui/SectionHeading";
import { submitCareerApplication } from "../services/api";

// Real HD photos — plain static imports work fine here since neither filename
// has spaces (that was the earlier crash). Vite will bundle + hash these
// properly. Update these two paths if your files ever move or get renamed.
import careerImg from "../assets/carrer.png";
import businessImg from "../assets/bussiness.png";

const STUDENT_IMAGE_URL = careerImg;
const PARTNER_IMAGE_URL = businessImg;

const inputClass =
  "w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3.5 text-base md:text-lg text-white placeholder:text-brand-gray/40 focus:border-brand-green focus:bg-white/[0.07] outline-none transition-all duration-300";
const labelClass = "block text-sm font-bold text-brand-gray/70 mb-2 tracking-wide";

// ---------- Input validation helpers ----------
const onlyText = (e) => {
  e.target.value = e.target.value.replace(/[^a-zA-Z\s]/g, "");
};

const onlyTextExtended = (e) => {
  e.target.value = e.target.value.replace(/[^a-zA-Z\s,.'-]/g, "");
};

const onlyNumbers = (e) => {
  e.target.value = e.target.value.replace(/[^0-9]/g, "");
};

const onlyNumbersMax = (max) => (e) => {
  e.target.value = e.target.value.replace(/[^0-9]/g, "").slice(0, max);
};

const TEXT_PATTERN = "[A-Za-z\\s]+";
const TEXT_EXTENDED_PATTERN = "[A-Za-z\\s,.'-]+";
const PHONE_PATTERN = "[0-9]{10}";
const YEAR_PATTERN = "[0-9]{4}";

const heroContent = {
  student: {
    image: STUDENT_IMAGE_URL,
    // Mobile-only hero image (shown below 768px via the <source> tag in CareerHero)
    imageMobile: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSaXiLglvfue2dzaL-_iWuNGRDTI3il6-X2K3MADdhf8A&s=10",
    eyebrow: "Student & Fresher Careers",
    title: "Launch Your Career With MoksZen",
    tagline: "Where Fresh Talent Meets Real-World Opportunity",
    subtitle:
      "Kickstart your journey with hands-on internships, industrial training, and full-time roles built to turn your skills into a career.",
    accent: "text-brand-green",
    accentSolid: "#22c55e",
    accentSolid2: "#f97316",
    glow: "from-brand-green/30",
    centerIcon: FaGraduationCap,
    features: [
      { icon: FaGraduationCap, label: "Learn & Grow", note: "Access industry-relevant skills" },
      { icon: FiBriefcase, label: "Explore Opportunities", note: "Find the right role to kickstart your career" },
      { icon: FiUsers, label: "Mentorship", note: "Learn from experts and grow fast" },
      { icon: FiTrendingUp, label: "Build Your Future", note: "Create a successful and rewarding career" },
    ],
  },
  partner: {
    image: PARTNER_IMAGE_URL,
    // Business uses the same desktop photo on mobile too (no separate mobile crop yet)
    imageMobile: PARTNER_IMAGE_URL,
    eyebrow: "Business Partnership",
    title: "Build Powerful Software, Together",
    tagline: "Let's Build Stronger Together",
    subtitle:
      "Partner with MoksZen for CRM, ERP, cloud, and custom software development that scales with your ambition.",
    accent: "text-brand-blue",
    accentSolid: "#3b82f6",
    accentSolid2: "#f97316",
    glow: "from-brand-blue/30",
    centerIcon: FaHandshake,
    features: [
      { icon: FaHandshake, label: "Collaborate", note: "Let's build stronger together" },
      { icon: FaLightbulb, label: "Innovate", note: "Create innovative solutions together" },
      { icon: FiTarget, label: "Grow Together", note: "Expand reach and drive success" },
      { icon: FiTrendingUp, label: "Sustainable Growth", note: "Build lasting value and impact" },
    ],
  },
};

// ---------- Motion helpers ----------

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

const staggerParent = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } },
};

function AnimatedText({ text, className, delay = 0 }) {
  const words = text.split(" ");
  return (
    <span className={`inline-block ${className || ""}`}>
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden mr-[0.3em] align-top">
          <motion.span
            className="inline-block"
            initial={{ y: "110%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={{ duration: 0.6, delay: delay + i * 0.05, ease: [0.22, 1, 0.36, 1] }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

// Rich animated illustration used whenever there's no real photo for a side.
function WorldDots({ color }) {
  const cols = 22;
  const rows = 12;
  const dots = [];
  const mask = [
    "..XXX.......XXXXX....",
    ".XXXXXX.....XXXXXXX..",
    "XXXXXXX......XXXXXX..",
    ".XXXX........XXXX....",
    "..XX....XX....XX.....",
    "..XX...XXXX...XXX....",
    "..X....XXXXX...XX....",
    "........XXXX....XX...",
    "........XXX......X...",
    "..................X..",
    "...XXXXX.....XXXXX...",
    "...XXXXX.....XXXXX...",
  ];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (mask[r]?.[c] === "X") dots.push([c, r]);
    }
  }
  return (
    <svg className="absolute inset-0 w-full h-full opacity-[0.35]" viewBox={`0 0 ${cols} ${rows}`} preserveAspectRatio="xMidYMid slice">
      {dots.map(([c, r], i) => (
        <motion.circle
          key={i}
          cx={c + 0.5}
          cy={r + 0.5}
          r="0.16"
          fill={color}
          initial={{ opacity: 0.15 }}
          animate={{ opacity: [0.15, 0.7, 0.15] }}
          transition={{ duration: 3, delay: (i % 14) * 0.15, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </svg>
  );
}

// Very light film-grain texture layered above everything else in the hero.
function GrainOverlay() {
  return (
    <svg aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 h-full w-full opacity-5">
      <filter id="careerHeroGrain">
        <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch" />
        <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.9 0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#careerHeroGrain)" />
    </svg>
  );
}

function BrandVisual({ data }) {
  const Icon = data.centerIcon;
  const primary = data.accentSolid;
  const secondary = data.accentSolid2;

  return (
    <div className="absolute inset-0 overflow-hidden" style={{ background: "linear-gradient(160deg, #0a1420 0%, #0d1b2a 55%, #0a1420 100%)" }}>
      <div className="absolute inset-0" style={{ background: `radial-gradient(90% 70% at 15% 15%, ${primary}26, transparent 60%), radial-gradient(80% 60% at 90% 85%, ${secondary}1f, transparent 60%)` }} />
      <WorldDots color={primary} />
      <div
        className="absolute inset-0"
        style={{ background: "radial-gradient(60% 55% at 50% 55%, transparent 35%, #05090f80 100%)" }}
      />
      <motion.div
        className="absolute top-1/2 left-1/2 w-[55%] aspect-square rounded-full blur-3xl"
        style={{ backgroundColor: `${primary}30`, transform: "translate(-50%, -50%)" }}
        animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
        <motion.div
          initial={{ scale: 0, rotate: -20, opacity: 0 }}
          animate={{ scale: 1, rotate: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-24 h-24 md:w-32 md:h-32 rounded-full flex items-center justify-center border border-white/15 backdrop-blur-md"
          style={{ background: `linear-gradient(135deg, ${primary}40, ${secondary}30)` }}
        >
          <motion.div
            className="absolute inset-0 rounded-full border"
            style={{ borderColor: `${primary}60` }}
            animate={{ scale: [1, 1.35], opacity: [0.6, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut" }}
          />
          <Icon className="text-white text-4xl md:text-6xl relative z-10" />
        </motion.div>
      </div>
    </div>
  );
}

function CareerHero({ tab, onSwitch }) {
  const data = heroContent[tab];
  const [imgFailed, setImgFailed] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);
  const imgRef = useRef(null);

  useEffect(() => {
    setImgFailed(false);
    setImgLoaded(false);
  }, [tab]);

  // Fix: if the browser already has this image cached, it can finish loading
  // (and set img.complete = true) before React even attaches the onLoad
  // listener below — so onLoad never fires and the image is stuck at
  // opacity-0 until something else (like a manual refresh) happens to
  // re-trigger it. This effect checks img.complete right after paint and on
  // every tab change, and marks the image as loaded immediately if so,
  // instead of relying on onLoad alone.
  useEffect(() => {
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth > 0) {
      setImgLoaded(true);
    }
  });

  const showImage = data.image && !imgFailed;

  return (
    <section className="relative min-h-[560px] sm:min-h-[640px] md:min-h-[760px] overflow-hidden bg-brand-dark">
      <AnimatePresence mode="wait">
        <motion.div
          key={tab}
          className="absolute inset-0 bg-brand-dark2"
          initial={{ opacity: 0, scale: 1.12 }}
          animate={{ opacity: 1, scale: 1.02 }}
          exit={{ opacity: 0, scale: 1.06 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          {showImage ? (
            // <picture> lets phones load a dedicated mobile image instead of
            // being forced to crop the same desktop photo.
            <picture className="block w-full h-full">
              <source media="(max-width: 767px)" srcSet={data.imageMobile} />
              <img
                ref={imgRef}
                src={data.image}
                alt={data.eyebrow}
                // Previously a single fixed "50% 25%" was used for every
                // screen size. That's fine on phones, where the hero is
                // narrow and tall so object-cover barely needs to crop. On
                // desktop the same hero is much wider but only a bit taller
                // (min-h only grows from 560px to 760px while width can go
                // from ~375px to 1920px+), so object-cover has to zoom in a
                // lot more and crop far more of the photo's height — with a
                // portrait-style photo that can push the subject almost
                // entirely out of the visible band. Setting the focal point
                // per breakpoint lets each one crop from the right spot.
                // Tune the two percentages below against your actual photos:
                // the first number is horizontal (50% = centered), the
                // second is vertical (0% = top of photo, 100% = bottom).
                className={`w-full h-full object-cover object-[50%_22%] md:object-[50%_10%] transition-opacity duration-500 ${
                  imgLoaded ? "opacity-100" : "opacity-0"
                }`}
                loading="eager"
                decoding="async"
                onLoad={() => setImgLoaded(true)}
                onError={() => setImgFailed(true)}
              />
            </picture>
          ) : (
            <BrandVisual data={data} />
          )}

          {showImage && !imgLoaded && (
            <div className="absolute inset-0 animate-pulse bg-brand-dark2" />
          )}
        </motion.div>
      </AnimatePresence>

      <div className="absolute inset-0 bg-brand-dark/55" />
      <div className="absolute inset-0 bg-gradient-to-b from-brand-dark/70 via-transparent to-brand-dark/80" />

      {/* Extra dark scrim behind just the bottom feature strip so its text/
          icons stay legible against the busy photo, instead of floating
          directly on top of it with nothing behind them. */}
      <div className="absolute inset-x-0 bottom-0 h-[46%] bg-gradient-to-t from-brand-dark via-brand-dark/85 to-transparent" />

      <GrainOverlay />

      <div className="container-x relative z-10 flex flex-col min-h-[560px] sm:min-h-[640px] md:min-h-[760px] pt-20 sm:pt-24 md:pt-28 pb-6 sm:pb-8 md:pb-10">
        <div className="flex-1 flex items-center justify-center py-6 sm:py-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={tab}
              variants={staggerParent}
              initial="hidden"
              animate="show"
              exit={{ opacity: 0, y: -12, transition: { duration: 0.3 } }}
              className="max-w-3xl mx-auto text-center"
            >
              <motion.div
                variants={fadeUp}
                className={`inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 sm:px-5 py-1.5 sm:py-2 text-[10px] sm:text-xs md:text-sm font-bold tracking-widest uppercase mb-4 sm:mb-6 ${data.accent}`}
              >
                {tab === "student" ? <FiUser /> : <FiBriefcase />}
                {data.eyebrow}
              </motion.div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-[1.15] sm:leading-[1.1] text-white mb-4 sm:mb-5">
                <AnimatedText text={data.title} delay={0.15} />
              </h1>

              <motion.p variants={fadeUp} className={`text-sm sm:text-base md:text-xl font-semibold mb-3 sm:mb-4 ${data.accent}`}>
                {data.tagline}
              </motion.p>

              <motion.p variants={fadeUp} className="text-xs sm:text-sm md:text-lg text-brand-gray/85 max-w-xl mx-auto mb-6 sm:mb-8 leading-relaxed px-2 sm:px-0">
                {data.subtitle}
              </motion.p>

              <motion.div variants={fadeUp} className="flex flex-wrap justify-center gap-3 sm:gap-4">
                <motion.a
                  href="#career-form"
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className="btn-primary text-xs sm:text-sm md:text-base px-5 sm:px-6 py-2.5 sm:py-3 flex items-center gap-2"
                >
                  {tab === "student" ? "Apply Now" : "Start a Conversation"}
                  <FiArrowRight />
                </motion.a>
                <motion.button
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => onSwitch(tab === "student" ? "partner" : "student")}
                  className="flex items-center gap-2 rounded-full border border-white/20 text-white/90 hover:text-white hover:border-white text-xs sm:text-sm md:text-base px-5 sm:px-6 py-2.5 sm:py-3 font-semibold transition-colors backdrop-blur-md bg-white/5"
                >
                  {tab === "student" ? <FiBriefcase /> : <FiUser />}
                  {tab === "student" ? "Switch to Business" : "Switch to Student"}
                  <FiArrowRight />
                </motion.button>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Feature / stats strip — pinned to the bottom of the hero */}
        <div className="mt-auto">
          <AnimatePresence mode="wait">
            <FeatureStrip key={tab} data={data} />
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function FeatureStrip({ data }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      className="px-3 py-3 sm:px-4 sm:py-4 md:px-6 md:py-5"
    >
      <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-4 md:divide-x md:divide-white/15 gap-y-4 sm:gap-y-6 md:gap-y-8">
        {data.features.map((f, i) => {
          const FIcon = f.icon;
          return (
            <motion.div
              key={f.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 + i * 0.08, duration: 0.4 }}
              className="flex items-start gap-3 sm:gap-4 md:px-6 first:md:pl-0"
            >
              <span
                className="w-10 h-10 sm:w-14 sm:h-14 md:w-16 md:h-16 shrink-0 rounded-full flex items-center justify-center text-lg sm:text-2xl md:text-3xl"
                style={{ background: `${data.accentSolid}30`, color: data.accentSolid }}
              >
                <FIcon />
              </span>
              <div>
                {/* solid-ish text shadow so labels stay legible over the photo
                    even where the new bottom scrim is lighter */}
                <div className="text-white font-bold text-sm sm:text-base md:text-lg leading-tight mb-0.5 sm:mb-1 drop-shadow-[0_2px_6px_rgba(0,0,0,0.8)]">
                  {f.label}
                </div>
                <div className="text-brand-gray/90 text-xs sm:text-sm md:text-base leading-snug drop-shadow-[0_2px_6px_rgba(0,0,0,0.8)]">
                  {f.note}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}

function Field({ label, children, error }) {
  return (
    <motion.div variants={fadeUp}>
      <label className={labelClass}>{label}</label>
      {children}
      {error && <p className="mt-1.5 text-xs font-semibold text-red-400">{error}</p>}
    </motion.div>
  );
}

function FileField({ label, onChange, fileName }) {
  return (
    <motion.div variants={fadeUp}>
      <label className={labelClass}>{label}</label>
      <motion.label
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
        className="flex items-center justify-between gap-3 rounded-xl bg-white/5 border border-dashed border-white/20 px-4 py-3.5 text-base cursor-pointer hover:border-brand-green transition-colors"
      >
        <span className="text-brand-gray/60 truncate">{fileName || "Click to upload a file"}</span>
        <FiUpload className="text-brand-green shrink-0 text-lg" />
        <input type="file" className="hidden" onChange={onChange} />
      </motion.label>
    </motion.div>
  );
}

function SuccessCard({ title, message }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-2xl border border-brand-green/30 bg-brand-gradient-soft p-10 text-center"
    >
      <motion.div
        initial={{ scale: 0, rotate: -90 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ delay: 0.15, type: "spring", stiffness: 200, damping: 14 }}
      >
        <FiCheckCircle className="text-brand-green text-5xl mx-auto mb-4" />
      </motion.div>
      <h3 className="text-white font-bold text-2xl mb-2">{title}</h3>
      <p className="text-brand-gray/70 text-base md:text-lg">{message}</p>
    </motion.div>
  );
}

function CustomSelect({ options, placeholder = "Select an option", required, name }) {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");
  const wrapRef = useRef(null);

  useEffect(() => {
    function handleClick(e) {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener("mousedown", handleClick);
    document.addEventListener("touchstart", handleClick);
    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("touchstart", handleClick);
    };
  }, []);

  return (
    <div className="relative" ref={wrapRef}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className={`${inputClass} flex items-center justify-between text-left ${!value ? "text-brand-gray/40" : ""}`}
      >
        <span className="truncate">{value || placeholder}</span>
        <svg
          className={`w-4 h-4 text-brand-gray/60 shrink-0 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="absolute z-30 mt-2 w-full max-h-64 overflow-y-auto rounded-xl border border-white/15 bg-brand-dark shadow-2xl py-1"
          >
            {options.map((opt) => (
              <li
                key={opt}
                onClick={() => {
                  setValue(opt);
                  setOpen(false);
                }}
                className={`px-4 py-3 text-base cursor-pointer transition-colors hover:bg-white/10 ${
                  value === opt ? "text-brand-green font-semibold" : "text-white"
                }`}
              >
                {opt}
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>

      <select
        required={required}
        name={name}
        value={value}
        onChange={() => {}}
        tabIndex={-1}
        aria-hidden="true"
        className="sr-only"
      >
        <option value="" disabled></option>
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </div>
  );
}

function StudentForm() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [resume, setResume] = useState("");
  const [resumeFile, setResumeFile] = useState(null);
  const [errors, setErrors] = useState({});

  const validate = (form) => {
    const next = {};
    const phone = form.phone.value.trim();
    const year = form.yearOfPassing.value.trim();

    if (!/^[0-9]{10}$/.test(phone)) {
      next.phone = "Enter a valid 10-digit phone number.";
    }
    if (year && !/^[0-9]{4}$/.test(year)) {
      next.yearOfPassing = "Enter a valid 4-digit year.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  if (submitted) {
    return <SuccessCard title="Application Received!" message="Thanks for applying. Our talent team will reach out within 5 business days." />;
  }

  return (
    <motion.form
      variants={staggerParent}
      initial="hidden"
      animate="show"
      noValidate
      onSubmit={async (e) => {
        e.preventDefault();
        if (!validate(e.target)) return;

        setError("");
        setSubmitting(true);

        try {
          const form = e.target;
          const formPayload = new FormData();
          formPayload.append('applicationType', 'STUDENT');
          formPayload.append('fullName', form.fullName?.value || '');
          formPayload.append('email', form.email?.value || '');
          formPayload.append('phone', form.phone?.value || '');
          formPayload.append('currentCity', form.currentCity?.value || '');
          formPayload.append('college', form.college?.value || '');
          formPayload.append('degree', form.degree?.value || '');
          formPayload.append('branch', form.branch?.value || '');
          formPayload.append('yearOfPassing', form.yearOfPassing?.value || '');
          formPayload.append('preferredRole', form.preferredRole?.value || '');
          formPayload.append('skills', form.skills?.value || '');
          formPayload.append('linkedinProfile', form.linkedinProfile?.value || '');
          formPayload.append('portfolioGithub', form.portfolioGithub?.value || '');
          formPayload.append('message', form.message?.value || '');
          if (resumeFile) {
            formPayload.append('resume', resumeFile);
          }

          const result = await submitCareerApplication(formPayload);
          if (result.success) {
            setSubmitted(true);
          } else {
            setError(result.message || "Failed to submit application. Please try again.");
          }
        } catch (err) {
          setError("Network error. Please check your connection.");
        } finally {
          setSubmitting(false);
        }
      }}
      className="grid sm:grid-cols-2 gap-6"
    >
      <Field label="Full Name">
        <input required name="fullName" className={inputClass} placeholder="Your full name" onInput={onlyText} pattern={TEXT_PATTERN} title="Only letters and spaces are allowed" />
      </Field>
      <Field label="Email">
        <input required type="email" name="email" className={inputClass} placeholder="you@example.com" />
      </Field>
      <Field label="Phone" error={errors.phone}>
        <input
          required
          type="tel"
          name="phone"
          inputMode="numeric"
          className={inputClass}
          placeholder="10-digit mobile number"
          maxLength={10}
          onInput={onlyNumbersMax(10)}
          pattern={PHONE_PATTERN}
          title="Enter a valid 10-digit phone number"
        />
      </Field>
      <Field label="Current City">
        <input required name="currentCity" className={inputClass} placeholder="City, State" onInput={onlyTextExtended} pattern={TEXT_EXTENDED_PATTERN} title="Only letters are allowed" />
      </Field>
      <Field label="College">
        <input required name="college" className={inputClass} placeholder="College / University name" />
      </Field>
      <Field label="Degree">
        <input required name="degree" className={inputClass} placeholder="e.g. B.Tech, BCA, MCA" />
      </Field>
      <Field label="Branch">
        <input required name="branch" className={inputClass} placeholder="e.g. Computer Science" onInput={onlyText} pattern={TEXT_PATTERN} title="Only letters and spaces are allowed" />
      </Field>
      <Field label="Year of Passing" error={errors.yearOfPassing}>
        <input
          required
          name="yearOfPassing"
          inputMode="numeric"
          className={inputClass}
          placeholder="e.g. 2026"
          maxLength={4}
          onInput={onlyNumbersMax(4)}
          pattern={YEAR_PATTERN}
          title="Enter a valid 4-digit year"
        />
      </Field>
      <Field label="Preferred Role">
        <CustomSelect
          required
          name="preferredRole"
          placeholder="Select a role"
          options={["Frontend Developer Intern", "Backend Developer Intern", "UI/UX Design Intern", "QA / Testing Intern", "Industrial Training"]}
        />
      </Field>
      <Field label="Skills"><input name="skills" className={inputClass} placeholder="e.g. React, Java, Figma" /></Field>
      <Field label="LinkedIn Profile"><input name="linkedinProfile" type="url" className={inputClass} placeholder="linkedin.com/in/you" /></Field>
      <Field label="Portfolio / GitHub"><input name="portfolioGithub" type="url" className={inputClass} placeholder="github.com/you" /></Field>
      <div className="sm:col-span-2">
        <FileField
          label="Resume Upload"
          fileName={resume}
          onChange={(e) => {
            setResume(e.target.files?.[0]?.name || "");
            setResumeFile(e.target.files?.[0] || null);
          }}
        />
      </div>
      <div className="sm:col-span-2">
        <Field label="Message">
          <textarea name="message" rows={4} className={inputClass} placeholder="Tell us why you'd be a great fit" />
        </Field>
      </div>

      {error && (
        <div className="sm:col-span-2 flex items-center gap-2 rounded-lg bg-red-500/10 border border-red-500/30 px-4 py-3 text-sm text-red-400">
          <FiAlertCircle className="shrink-0" />
          {error}
        </div>
      )}

      <motion.div variants={fadeUp} className="sm:col-span-2">
        <motion.button
          whileHover={{ scale: submitting ? 1 : 1.03 }}
          whileTap={{ scale: submitting ? 1 : 0.97 }}
          type="submit"
          disabled={submitting}
          className={`btn-primary w-full sm:w-auto justify-center text-lg px-8 py-4 ${submitting ? "opacity-70 cursor-not-allowed" : ""}`}
        >
          {submitting ? (
            <><FiLoader className="animate-spin" /> Submitting...</>
          ) : (
            "Apply Now"
          )}
        </motion.button>
      </motion.div>
    </motion.form>
  );
}

function PartnershipForm() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [attachment, setAttachment] = useState("");
  const [attachmentFile, setAttachmentFile] = useState(null);
  const [errors, setErrors] = useState({});

  const validate = (form) => {
    const next = {};
    const phone = form.phone.value.trim();

    if (!/^[0-9]{10}$/.test(phone)) {
      next.phone = "Enter a valid 10-digit phone number.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  if (submitted) {
    return <SuccessCard title="Inquiry Sent!" message="Our partnerships team will reach out to schedule a meeting shortly." />;
  }

  return (
    <motion.form
      variants={staggerParent}
      initial="hidden"
      animate="show"
      noValidate
      onSubmit={async (e) => {
        e.preventDefault();
        if (!validate(e.target)) return;

        setError("");
        setSubmitting(true);

        try {
          const form = e.target;
          const formPayload = new FormData();
          formPayload.append('applicationType', 'PARTNER');
          formPayload.append('companyName', form.companyName?.value || '');
          formPayload.append('contactPerson', form.contactPerson?.value || '');
          formPayload.append('businessEmail', form.businessEmail?.value || '');
          formPayload.append('phone', form.phone?.value || '');
          formPayload.append('industry', form.industry?.value || '');
          formPayload.append('companySize', form.companySize?.value || '');
          formPayload.append('requiredService', form.requiredService?.value || '');
          formPayload.append('estimatedBudget', form.estimatedBudget?.value || '');
          formPayload.append('projectTimeline', form.projectTimeline?.value || '');
          formPayload.append('country', form.country?.value || '');
          formPayload.append('projectDescription', form.projectDescription?.value || '');
          formPayload.append('message', form.message?.value || '');
          if (attachmentFile) {
            formPayload.append('attachment', attachmentFile);
          }

          const result = await submitCareerApplication(formPayload);
          if (result.success) {
            setSubmitted(true);
          } else {
            setError(result.message || "Failed to submit inquiry. Please try again.");
          }
        } catch (err) {
          setError("Network error. Please check your connection.");
        } finally {
          setSubmitting(false);
        }
      }}
      className="grid sm:grid-cols-2 gap-6"
    >
      <Field label="Company Name">
        <input required name="companyName" className={inputClass} placeholder="Your company name" />
      </Field>
      <Field label="Contact Person">
        <input required name="contactPerson" className={inputClass} placeholder="Full name" onInput={onlyText} pattern={TEXT_PATTERN} title="Only letters and spaces are allowed" />
      </Field>
      <Field label="Business Email">
        <input required type="email" name="businessEmail" className={inputClass} placeholder="you@company.com" />
      </Field>
      <Field label="Phone Number" error={errors.phone}>
        <input
          required
          type="tel"
          name="phone"
          inputMode="numeric"
          className={inputClass}
          placeholder="10-digit phone number"
          maxLength={10}
          onInput={onlyNumbersMax(10)}
          pattern={PHONE_PATTERN}
          title="Enter a valid 10-digit phone number"
        />
      </Field>
      <Field label="Industry">
        <input required name="industry" className={inputClass} placeholder="e.g. Retail, Healthcare" onInput={onlyText} pattern={TEXT_PATTERN} title="Only letters and spaces are allowed" />
      </Field>
      <Field label="Company Size">
        <CustomSelect
          required
          name="companySize"
          placeholder="Select company size"
          options={["1–10", "11–50", "51–200", "200+"]}
        />
      </Field>
      <Field label="Required Service">
        <CustomSelect
          required
          name="requiredService"
          placeholder="Select a service"
          options={["CRM Development", "ERP Development", "Web / App Development", "Cloud Solutions", "Software Consulting", "Other"]}
        />
      </Field>
      <Field label="Estimated Budget"><input name="estimatedBudget" className={inputClass} placeholder="e.g. ₹5,00,000 – ₹10,00,000" /></Field>
      <Field label="Project Timeline"><input name="projectTimeline" className={inputClass} placeholder="e.g. 3–6 months" /></Field>
      <Field label="Country">
        <input required name="country" className={inputClass} placeholder="Country" onInput={onlyText} pattern={TEXT_PATTERN} title="Only letters and spaces are allowed" />
      </Field>
      <div className="sm:col-span-2">
        <Field label="Project Description">
          <textarea required name="projectDescription" rows={4} className={inputClass} placeholder="Describe your project and goals" />
        </Field>
      </div>

      <div className="sm:col-span-2">
        <Field label="Additional Message">
          <textarea name="message" rows={3} className={inputClass} placeholder="Any additional details" />
        </Field>
      </div>

      <div className="sm:col-span-2">
        <FileField
          label="Attachment (RFP, brief, etc.)"
          fileName={attachment}
          onChange={(e) => {
            setAttachment(e.target.files?.[0]?.name || "");
            setAttachmentFile(e.target.files?.[0] || null);
          }}
        />
      </div>

      {error && (
        <div className="sm:col-span-2 flex items-center gap-2 rounded-lg bg-red-500/10 border border-red-500/30 px-4 py-3 text-sm text-red-400">
          <FiAlertCircle className="shrink-0" />
          {error}
        </div>
      )}

      <motion.div variants={fadeUp} className="sm:col-span-2">
        <motion.button
          whileHover={{ scale: submitting ? 1 : 1.03 }}
          whileTap={{ scale: submitting ? 1 : 0.97 }}
          type="submit"
          disabled={submitting}
          className={`btn-primary w-full sm:w-auto justify-center text-lg px-8 py-4 ${submitting ? "opacity-70 cursor-not-allowed" : ""}`}
        >
          {submitting ? (
            <><FiLoader className="animate-spin" /> Submitting...</>
          ) : (
            "Schedule Meeting"
          )}
        </motion.button>
      </motion.div>
    </motion.form>
  );
}

export default function Career() {
  const [tab, setTab] = useState("student");

  // Switching tabs changes the hero content up top, so jump the page back to
  // the top first — otherwise a tap on "Business Partnership Inquiry" way
  // down in the form section silently changes the hero the user can't see.
  const handleTabChange = (nextTab) => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setTab(nextTab);
  };

  return (
    <>
      <CareerHero tab={tab} onSwitch={handleTabChange} />

      <section id="career-form" className="section-y bg-brand-dark">
        <div className="container-x">
          <Reveal>
            <SectionHeading eyebrow="Choose a Path" title="Two ways to work with us" align="center" />
          </Reveal>

          <Reveal delay={0.1}>
            <div className="flex justify-center gap-3 mb-10">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => handleTabChange("student")}
                className={`flex items-center gap-2 rounded-full px-6 py-3.5 text-base font-bold transition-colors ${
                  tab === "student" ? "bg-brand-gradient text-brand-dark" : "border border-white/10 text-brand-gray hover:text-white"
                }`}
              >
                <FiUser /> Student & Fresher Careers
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => handleTabChange("partner")}
                className={`flex items-center gap-2 rounded-full px-6 py-3.5 text-base font-bold transition-colors ${
                  tab === "partner" ? "bg-brand-gradient text-brand-dark" : "border border-white/10 text-brand-gray hover:text-white"
                }`}
              >
                <FiBriefcase /> Business Partnership Inquiry
              </motion.button>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="max-w-3xl mx-auto rounded-2xl border border-white/8 bg-white/[0.03] p-6 md:p-10 overflow-hidden">
              <AnimatePresence mode="wait">
                {tab === "student" ? (
                  <motion.div
                    key="student"
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -24 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <div className="flex items-center gap-2 mb-6 text-brand-green text-base font-bold">
                      <FiCalendar /> For internships, industrial training and fresher roles
                    </div>
                    <StudentForm />
                  </motion.div>
                ) : (
                  <motion.div
                    key="partner"
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -24 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <div className="flex items-center gap-2 mb-6 text-brand-blue text-base font-bold">
                      <FiBriefcase /> For companies exploring a software development partnership
                    </div>
                    <PartnershipForm />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}