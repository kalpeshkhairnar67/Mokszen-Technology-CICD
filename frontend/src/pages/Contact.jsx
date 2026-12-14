


import { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiMapPin,
  FiMail,
  FiPhone,
  FiClock,
  FiCheckCircle,
  FiLinkedin,
  FiTwitter,
  FiInstagram,
  FiFacebook,
  FiArrowRight,
  FiAlertCircle,
  FiLoader,
  FiChevronDown,
} from "react-icons/fi";
import Reveal from "../components/ui/Reveal";
import { submitContact } from "../services/api";
import contactImg from "../assets/contactus.png";

const HERO_IMAGE_URL = contactImg;

// Single source of truth for the "brand gradient" so nothing green sneaks back in
const BLUE_GRADIENT = "bg-gradient-to-r from-blue-600 to-cyan-400";

const inputClass =
  "w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-base text-white placeholder:text-brand-gray/40 focus:border-brand-blue outline-none transition-colors";

const info = [
  { icon: FiMapPin, label: "Address", value: "Ruby Gym Building, Office No. 06, 4th Floor, Bank of Maharashtra Chowk, Narhe, Pune 411041" },
  { icon: FiMail, label: "Email", value: "info@mokszen.com", href: "mailto:info@mokszen.com" },
  { icon: FiPhone, label: "Phone", value: "+91 96573 35551", href: "tel:+919657335551" },
  { icon: FiClock, label: "Business Hours", value: "Mon – Sat: 10:00 AM – 7:00 PM" },
];

const highlights = [
  "Free initial consultation",
  "Response within 24 hours",
  "Dedicated project manager",
];

const socials = [FiLinkedin, FiTwitter, FiInstagram, FiFacebook];

const SERVICE_OPTIONS = [
  "CRM Development",
  "ERP Development",
  "Web / App Development",
  "Cloud Solutions",
  "Software Consulting",
  "Other",
];

function HeroVisualFallback() {
  return (
    <div
      className="relative aspect-[4/3] w-full overflow-hidden"
      style={{ background: "linear-gradient(155deg, #0a1420 0%, #0d1b2a 50%, #0a1420 100%)" }}
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(90% 70% at 20% 15%, #3b82f635, transparent 60%), radial-gradient(80% 65% at 90% 90%, #22d3ee28, transparent 60%)",
        }}
      />
      <motion.div
        className="absolute top-1/2 left-1/2 w-[65%] aspect-square rounded-full blur-3xl"
        style={{ backgroundColor: "#3b82f630", transform: "translate(-50%, -50%)" }}
        animate={{ scale: [1, 1.18, 1], opacity: [0.5, 0.85, 0.5] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
        <motion.div
          initial={{ scale: 0.85 }}
          animate={{ scale: [0.85, 1, 0.85] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="relative flex h-28 w-28 items-center justify-center rounded-full border border-white/15 backdrop-blur-md md:h-36 md:w-36"
          style={{ background: "linear-gradient(135deg, #3b82f645, #22d3ee35)" }}
        >
          <FiMapPin className="text-5xl text-white md:text-7xl" />
        </motion.div>
      </div>
    </div>
  );
}

const textVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
};
const gridVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};
const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
};
const crossFade = { duration: 0.35, ease: "easeInOut" };

// Custom dropdown that replaces the native <select>.
// Mobile browsers draw the native option list with their own OS chrome and
// largely ignore CSS/inline styling on <option> — the grey bar behind
// "Select a service" in your screenshot is the browser's own "currently
// selected" highlight, which simply can't be restyled. Building the list
// ourselves gives full control on every device. It's rendered through a
// portal straight into <body> so the card's `overflow-hidden` (used to keep
// the rounded corners) can't clip the open list, and it flips upward on its
// own if there isn't enough room below.
function ServiceSelect({ value, onChange, options, placeholder = "Select a service" }) {
  const [open, setOpen] = useState(false);
  const [rect, setRect] = useState(null);
  const triggerRef = useRef(null);
  const listRef = useRef(null);

  const openMenu = () => {
    if (triggerRef.current) setRect(triggerRef.current.getBoundingClientRect());
    setOpen(true);
  };

  useEffect(() => {
    if (!open) return;

    const closeIfOutside = (e) => {
      if (triggerRef.current?.contains(e.target) || listRef.current?.contains(e.target)) return;
      setOpen(false);
    };
    const closeOnEscape = (e) => e.key === "Escape" && setOpen(false);
    const closeOnScrollOrResize = () => setOpen(false);

    document.addEventListener("pointerdown", closeIfOutside);
    document.addEventListener("keydown", closeOnEscape);
    window.addEventListener("scroll", closeOnScrollOrResize, true);
    window.addEventListener("resize", closeOnScrollOrResize);

    return () => {
      document.removeEventListener("pointerdown", closeIfOutside);
      document.removeEventListener("keydown", closeOnEscape);
      window.removeEventListener("scroll", closeOnScrollOrResize, true);
      window.removeEventListener("resize", closeOnScrollOrResize);
    };
  }, [open]);

  const openUpward = rect ? window.innerHeight - rect.bottom < 260 && rect.top > 260 : false;

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => (open ? setOpen(false) : openMenu())}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Service Interested In"
        className={`${inputClass} flex items-center justify-between gap-2 text-left`}
      >
        <span className={value ? "text-white" : "text-brand-gray/40"}>{value || placeholder}</span>
        <FiChevronDown
          className={`shrink-0 text-brand-gray/60 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {rect &&
        createPortal(
          <AnimatePresence>
            {open && (
              <motion.ul
                key="service-listbox"
                ref={listRef}
                role="listbox"
                initial={{ opacity: 0, y: openUpward ? 8 : -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: openUpward ? 8 : -8 }}
                transition={{ duration: 0.15, ease: "easeOut" }}
                style={{
                  position: "fixed",
                  left: rect.left,
                  width: rect.width,
                  zIndex: 100,
                  ...(openUpward
                    ? { bottom: window.innerHeight - rect.top + 8 }
                    : { top: rect.bottom + 8 }),
                }}
                className="max-h-64 overflow-auto rounded-xl border border-white/10 bg-[#0a1420] py-1.5 shadow-2xl shadow-black/40"
              >
                {options.map((opt) => (
                  <li key={opt} role="option" aria-selected={value === opt}>
                    <button
                      type="button"
                      onClick={() => {
                        onChange(opt);
                        setOpen(false);
                      }}
                      className={`w-full px-4 py-2.5 text-left text-base transition-colors focus:outline-none focus:bg-white/5 ${
                        value === opt
                          ? "bg-brand-blue/15 text-brand-blue font-semibold"
                          : "text-white/90 hover:bg-white/5"
                      }`}
                    >
                      {opt}
                    </button>
                  </li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [activePanel, setActivePanel] = useState("form"); // "form" | "map"

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [serviceInterested, setServiceInterested] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleTextOnlyChange = (setter) => (e) => {
    setter(e.target.value.replace(/[^A-Za-z\s]/g, ""));
  };

  const handlePhoneChange = (e) => {
    setPhone(e.target.value.replace(/\D/g, "").slice(0, 10));
  };

  return (
    <>
      {/* ============ HERO ============ */}
      <section className="relative overflow-hidden bg-brand-dark pt-28 pb-6 md:pt-32 md:pb-8">
        <div className="pointer-events-none absolute inset-0 opacity-[0.04] [background-image:radial-gradient(circle,white_1px,transparent_1px)] [background-size:26px_26px]" />

        <div className="container-x relative grid items-center gap-6 lg:grid-cols-2 lg:gap-8">
          {/* LEFT — text */}
          <motion.div variants={textVariants} initial="hidden" animate="show" className="relative z-10">
            <motion.span
              variants={itemVariants}
              className="mb-4 inline-flex items-center gap-2 rounded-full border border-brand-blue/25 bg-brand-blue/10 px-4 py-1.5 text-sm font-bold uppercase tracking-widest text-brand-blue"
            >
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-blue opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-brand-blue" />
              </span>
              Get in Touch
            </motion.span>

            <motion.h1
              variants={itemVariants}
              className="mb-1 text-5xl font-extrabold leading-[1.08] text-white md:text-6xl lg:text-7xl"
            >
              Let's talk about
            </motion.h1>
            <motion.h1 variants={itemVariants} className="relative mb-5 inline-block text-5xl font-extrabold leading-[1.08] md:text-6xl lg:text-7xl">
              <span className={`${BLUE_GRADIENT} bg-clip-text text-transparent`}>your next project</span>
              <svg className="absolute -bottom-2 left-0 w-full" height="10" viewBox="0 0 300 10" preserveAspectRatio="none">
                <path d="M0,6 Q75,0 150,6 T300,6" stroke="#3b82f6" strokeWidth="3" fill="none" opacity="0.6" />
              </svg>
            </motion.h1>

            <motion.p variants={itemVariants} className="mb-6 max-w-lg text-lg leading-relaxed text-brand-gray/70">
              Fill out the form below or reach us directly — our team typically responds within one business day.
            </motion.p>

            <motion.ul variants={itemVariants} className="mb-5 space-y-2">
              {highlights.map((item) => (
                <li key={item} className="flex items-center gap-3 text-base font-medium text-white/90">
                  <FiCheckCircle className="shrink-0 text-brand-blue" />
                  {item}
                </li>
              ))}
            </motion.ul>

            <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-4">
              <motion.a
                href="#contact-form"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className={`inline-flex w-fit items-center gap-2 rounded-full ${BLUE_GRADIENT} px-6 py-3 text-base font-semibold text-white shadow-lg shadow-blue-500/20 transition-opacity hover:opacity-90`}
              >
                Start a conversation <FiArrowRight />
              </motion.a>
              <motion.a
                href="tel:+919657335551"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-base font-semibold text-white/90 backdrop-blur transition-colors hover:border-brand-blue hover:text-brand-blue"
              >
                <FiPhone /> Call Us
              </motion.a>
            </motion.div>
          </motion.div>

          {/* RIGHT — image only, no card/border, gentle float animation */}
          <Reveal direction="right">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="relative mx-auto max-w-md lg:max-w-none"
            >
              {!heroImgFailed ? (
                <motion.img
                  src={HERO_IMAGE_URL}
                  alt="MoksZen Technology team at work"
                  className="h-full w-full object-contain"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                  onError={() => setHeroImgFailed(true)}
                />
              ) : (
                <HeroVisualFallback />
              )}
            </motion.div>
          </Reveal>
        </div>
      </section>

      {/* ============ FORM + MAP (sliding overlay) ============ */}
      <section id="contact-form" className="scroll-mt-24 border-t border-white/5 bg-brand-dark py-6 md:py-10">
        <div className="container-x">
          <div className="mb-4 flex gap-2 lg:hidden">
            {[
              { key: "form", label: "Message" },
              { key: "map", label: "Location" },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActivePanel(tab.key)}
                className={`flex-1 rounded-full border px-4 py-2.5 text-base font-semibold transition-colors ${
                  activePanel === tab.key
                    ? `border-transparent ${BLUE_GRADIENT} text-white`
                    : "border-white/10 text-brand-gray/70"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <Reveal>
            <div className="relative grid overflow-hidden rounded-3xl border border-white/10 lg:grid-cols-2">
              {/* FORM — left side */}
              <div
                className={`bg-white/[0.03] p-6 md:p-10 lg:border-r lg:border-white/10 ${
                  activePanel === "map" ? "hidden lg:block" : "block"
                }`}
              >
                <AnimatePresence mode="wait">
                  {submitted ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={crossFade}
                      className="flex h-full min-h-[380px] flex-col items-center justify-center py-12 text-center"
                    >
                      <motion.div
                        initial={{ scale: 0.5, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ type: "spring", stiffness: 200, damping: 14 }}
                      >
                        <FiCheckCircle className="mx-auto mb-5 text-6xl text-brand-blue" />
                      </motion.div>
                      <h3 className="mb-2 text-2xl font-bold text-white">Message Sent!</h3>
                      <p className="text-lg text-brand-gray/70">Thanks for reaching out. We'll get back to you within 24 hours.</p>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -16 }}
                      transition={crossFade}
                      onSubmit={async (e) => {
                        e.preventDefault();
                        setError("");
                        setSubmitting(true);
                        try {
                          const result = await submitContact({
                            name: fullName,
                            email,
                            phone,
                            company,
                            serviceInterested,
                            message,
                          });
                          if (result.success) {
                            setSubmitted(true);
                          } else {
                            setError(result.message || "Failed to send message. Please try again.");
                          }
                        } catch (err) {
                          setError("Network error. Please check your connection.");
                        } finally {
                          setSubmitting(false);
                        }
                      }}
                      className="grid gap-5 sm:grid-cols-2"
                    >
                      <div className="sm:col-span-2">
                        <h2 className="mb-1 text-2xl font-bold text-white">Send us a message</h2>
                        <p className="text-base text-brand-gray/60">We usually reply within a few hours.</p>
                      </div>

                      <div>
                        <label className="mb-2 block text-sm font-bold text-brand-gray/70">Full Name</label>
                        <input
                          required
                          value={fullName}
                          onChange={handleTextOnlyChange(setFullName)}
                          pattern="[A-Za-z\s]+"
                          title="Letters only, no numbers or symbols"
                          className={inputClass}
                          placeholder="Your name"
                        />
                      </div>

                      <div>
                        <label className="mb-2 block text-sm font-bold text-brand-gray/70">Email</label>
                        <input
                          required
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className={inputClass}
                          placeholder="you@example.com"
                        />
                      </div>

                      <div>
                        <label className="mb-2 block text-sm font-bold text-brand-gray/70">Phone</label>
                        <input
                          type="tel"
                          inputMode="numeric"
                          value={phone}
                          onChange={handlePhoneChange}
                          pattern="[0-9]{10}"
                          maxLength={10}
                          title="Enter a 10 digit phone number"
                          className={inputClass}
                          placeholder="9000000000"
                        />
                        {phone.length > 0 && phone.length < 10 && (
                          <p className="mt-1 text-sm text-brand-gray/50">{10 - phone.length} digits remaining</p>
                        )}
                      </div>

                      <div>
                        <label className="mb-2 block text-sm font-bold text-brand-gray/70">Company</label>
                        <input
                          value={company}
                          onChange={handleTextOnlyChange(setCompany)}
                          pattern="[A-Za-z\s]*"
                          title="Letters only, no numbers or symbols"
                          className={inputClass}
                          placeholder="Company name"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label className="mb-2 block text-sm font-bold text-brand-gray/70">Service Interested In</label>
                        <ServiceSelect
                          key={activePanel}
                          value={serviceInterested}
                          onChange={setServiceInterested}
                          options={SERVICE_OPTIONS}
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label className="mb-2 block text-sm font-bold text-brand-gray/70">Message</label>
                        <textarea
                          required
                          rows={5}
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          className={inputClass}
                          placeholder="Tell us about your project"
                        />
                      </div>

                      {/* Error message */}
                      {error && (
                        <div className="sm:col-span-2 flex items-center gap-2 rounded-lg bg-red-500/10 border border-red-500/30 px-4 py-3 text-sm text-red-400">
                          <FiAlertCircle className="shrink-0" />
                          {error}
                        </div>
                      )}

                      <div className="sm:col-span-2">
                        <motion.button
                          whileHover={{ scale: submitting ? 1 : 1.02 }}
                          whileTap={{ scale: submitting ? 1 : 0.98 }}
                          type="submit"
                          disabled={submitting}
                          className={`w-full justify-center sm:w-auto inline-flex items-center gap-2 rounded-full ${BLUE_GRADIENT} px-6 py-3 text-base font-semibold text-white shadow-lg shadow-blue-500/20 transition-opacity ${
                            submitting ? "opacity-70 cursor-not-allowed" : "hover:opacity-90"
                          }`}
                        >
                          {submitting ? (
                            <>
                              <FiLoader className="animate-spin" /> Sending...
                            </>
                          ) : (
                            "Send Message"
                          )}
                        </motion.button>
                      </div>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>

              {/* MAP — right side */}
              <div
                className={`relative min-h-[420px] ${
                  activePanel === "form" ? "hidden lg:block" : "block"
                }`}
              >
                <iframe
                  title="MoksZen Technology location map"
                  src="https://www.google.com/maps?q=Narhe,Pune,411041&output=embed"
                  className="h-full w-full grayscale contrast-125"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-brand-blue/45 via-brand-dark/10 to-cyan-400/45 mix-blend-color" />
                <div className="pointer-events-none absolute inset-0 bg-brand-dark/15" />

                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.2 }}
                  className="absolute bottom-5 left-5 right-5 flex items-center gap-3 rounded-2xl border border-white/10 bg-brand-dark/90 px-5 py-4 shadow-xl backdrop-blur sm:right-auto sm:w-auto"
                >
                  <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${BLUE_GRADIENT} text-white`}>
                    <FiMapPin />
                  </div>
                  <div>
                    <p className="text-base font-semibold text-white">Narhe, Pune 411041</p>
                    <p className="text-sm text-brand-gray/60">Bank of Maharashtra Chowk</p>
                  </div>
                </motion.div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ INFO (Address / Email / Phone / Hours) + SOCIALS ============ */}
      <section className="border-t border-white/5 bg-brand-dark py-6 md:py-10">
        <div className="container-x">
          <motion.div
            variants={gridVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            className="mb-6 flex flex-col divide-y divide-white/10 sm:flex-row sm:flex-wrap sm:divide-x sm:divide-y-0"
          >
            {info.map((item) => (
              <motion.div
                key={item.label}
                variants={cardVariants}
                whileHover={{ y: -3 }}
                className="flex flex-1 items-start gap-4 py-5 sm:min-w-[220px] sm:px-6 sm:py-0 sm:first:pl-0"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-brand-blue/10 text-brand-blue">
                  <item.icon size={20} />
                </div>
                <div>
                  <p className="mb-1 text-sm text-brand-gray/50">{item.label}</p>
                  {item.href ? (
                    <a href={item.href} className="text-base font-semibold text-white hover:text-brand-blue">
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-base font-semibold text-white">{item.value}</p>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="flex justify-center gap-3"
          >
            {socials.map((Icon, i) => (
              <motion.a
                key={i}
                href="#"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-brand-gray transition-colors hover:border-transparent hover:bg-gradient-to-r hover:from-blue-600 hover:to-cyan-400 hover:text-white"
              >
                <Icon size={18} />
              </motion.a>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
}