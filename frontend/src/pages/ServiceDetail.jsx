// import { Fragment, useState, useEffect } from "react";
// import { useParams, Link, Navigate } from "react-router-dom";
// import { motion, AnimatePresence } from "framer-motion";
// import { FiCheck, FiArrowRight, FiArrowLeft, FiHome, FiChevronRight } from "react-icons/fi";
// import Icon from "../components/ui/Icon";
// import Reveal from "../components/ui/Reveal";
// import ContactCTA from "../components/home/ContactCTA";
// import { services, getServiceBySlug } from "../data/services";

// const gridVariants = { hidden: {}, show: { transition: { staggerChildren: 0.07 } } };
// const cardVariants = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } } };

// // FIX: this was missing on ProcessTimeline's wrapping motion.div, which is
// // why "Our Process" never appeared — without a `variants` object here,
// // whileInView="show" had nothing to resolve to and never propagated to
// // the step children, so they sat at opacity: 0 forever.
// const timelineContainerVariants = { hidden: {}, show: { transition: { staggerChildren: 0.18 } } };

// const imageDropIn = { hidden: { opacity: 0, y: -26, scale: 0.97 }, show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: "easeOut" } } };
// const textLiftIn = { hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } } };

// // A pool of distinct supporting photos. Each service deterministically
// // picks two DIFFERENT ones from here (based on its slug) so services
// // don't all reuse the exact same secondary imagery.
// const HERO_IMAGE_POOL = [
//   "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=80",
//   "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=80",
//   "https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=1000&q=80",
//   "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1000&q=80",
//   "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1000&q=80",
//   "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1000&q=80",
// ];

// function pickSupportImages(slug) {
//   const seed = String(slug)
//     .split("")
//     .reduce((sum, ch) => sum + ch.charCodeAt(0), 0);
//   const a = seed % HERO_IMAGE_POOL.length;
//   const b =
//     (seed * 3 + 1) % HERO_IMAGE_POOL.length === a
//       ? (a + 1) % HERO_IMAGE_POOL.length
//       : (seed * 3 + 1) % HERO_IMAGE_POOL.length;
//   return [HERO_IMAGE_POOL[a], HERO_IMAGE_POOL[b]];
// }

// /**
//  * SplitWords — animates a string in word-by-word.
//  * trigger="mount"  → plays once on mount (hero copy, above the fold)
//  * trigger="inView" → plays when scrolled into view (everything else)
//  */
// function SplitWords({ text, as: Tag = "span", className = "", wordClassName = "", stagger = 0.045, delay = 0, trigger = "inView" }) {
//   const words = String(text).split(" ");
//   const container = { hidden: {}, show: { transition: { staggerChildren: stagger, delayChildren: delay } } };
//   const word = { hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.36, ease: "easeOut" } } };

//   const motionProps =
//     trigger === "mount"
//       ? { initial: "hidden", animate: "show" }
//       : { initial: "hidden", whileInView: "show", viewport: { once: true, amount: 0.4 } };

//   const MotionTag = motion[Tag] || motion.span;

//   return (
//     <MotionTag className={className} variants={container} {...motionProps}>
//       {words.map((w, i) => (
//         <motion.span key={i} variants={word} className={`inline-block ${wordClassName}`}>
//           {w}
//           {i < words.length - 1 ? "\u00A0" : ""}
//         </motion.span>
//       ))}
//     </MotionTag>
//   );
// }

// const glowCardClass =
//   "group relative overflow-hidden rounded-xl border border-white/8 bg-white/[0.03] transition-[border-color,box-shadow] duration-300 hover:border-brand-green/35 hover:shadow-[0_0_30px_-10px_rgba(34,197,94,0.35)]";

// function ShineSweep() {
//   return (
//     <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
//       <div className="absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[250%]" />
//     </div>
//   );
// }

// function KenBurnsImage({ src, alt, className = "", onError }) {
//   return (
//     <motion.img
//       src={src}
//       alt={alt}
//       className={className}
//       loading="lazy"
//       onError={onError}
//       animate={{ scale: [1, 1.06, 1] }}
//       transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
//       whileHover={{ scale: 1.12 }}
//     />
//   );
// }

// /* ================= HERO SLIDER ================= */
// function ServiceHeroSlider({ service }) {
//   const [supportA, supportB] = pickSupportImages(service.slug);

//   const slides = [
//     { src: service.image, caption: service.tagline },
//     { src: supportA, caption: service.features?.[0] ?? service.summary },
//     { src: supportB, caption: service.features?.[1] ?? service.description.split(".")[0] },
//   ];

//   const [index, setIndex] = useState(0);
//   const [failed, setFailed] = useState({});
//   const [paused, setPaused] = useState(false);

//   useEffect(() => {
//     if (paused) return;
//     const id = setInterval(() => {
//       setIndex((prev) => (prev + 1) % slides.length);
//     }, 4000);
//     return () => clearInterval(id);
//   }, [paused, slides.length]);

//   const slide = slides[index];
//   const showImage = slide.src && !failed[index];

//   return (
//     <div
//       onMouseEnter={() => setPaused(true)}
//       onMouseLeave={() => setPaused(false)}
//       className="relative h-[20rem] overflow-hidden rounded-[2rem] shadow-2xl shadow-black/50 sm:h-[24rem] md:h-[27rem]"
//     >
//       <AnimatePresence mode="wait">
//         <motion.div
//           key={index}
//           initial={{ x: "100%", opacity: 0.4 }}
//           animate={{ x: "0%", opacity: 1 }}
//           exit={{ x: "-100%", opacity: 0.4 }}
//           transition={{ duration: 0.6, ease: [0.65, 0, 0.35, 1] }}
//           className="absolute inset-0"
//         >
//           {showImage ? (
//             <KenBurnsImage
//               src={slide.src}
//               alt={service.title}
//               className="h-full w-full object-cover"
//               onError={() => setFailed((f) => ({ ...f, [index]: true }))}
//             />
//           ) : (
//             <div
//               className="flex h-full w-full items-center justify-center text-6xl text-white/70"
//               style={{ background: "linear-gradient(150deg, #0a1420 0%, #0d1b2a 55%, #0a1420 100%)" }}
//             >
//               <Icon name={service.icon} />
//             </div>
//           )}
//           <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/75 via-brand-dark/10 to-transparent" />

//           <motion.div
//             initial={{ y: 24, opacity: 0 }}
//             animate={{ y: 0, opacity: 1 }}
//             transition={{ delay: 0.25, duration: 0.5, ease: "easeOut" }}
//             className="absolute bottom-14 left-6 right-6 sm:bottom-16 sm:left-8 sm:right-8"
//           >
//             <div className="mb-2.5 flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 bg-black/30 text-lg text-white backdrop-blur-md">
//               <Icon name={service.icon} />
//             </div>
//             <p className="max-w-md text-lg font-semibold leading-snug text-white sm:text-xl">{slide.caption}</p>
//           </motion.div>
//         </motion.div>
//       </AnimatePresence>

//       <div className="absolute bottom-5 left-6 z-10 flex items-center gap-2 sm:left-8">
//         {slides.map((_, i) => (
//           <button
//             key={i}
//             type="button"
//             aria-label={`Show slide ${i + 1}`}
//             onClick={() => setIndex(i)}
//             className="relative h-1.5 overflow-hidden rounded-full bg-white/20"
//             style={{ width: i === index ? "28px" : "8px", transition: "width 0.35s ease" }}
//           >
//             {i === index && !paused && (
//               <motion.span
//                 key={`progress-${index}`}
//                 initial={{ width: "0%" }}
//                 animate={{ width: "100%" }}
//                 transition={{ duration: 4, ease: "linear" }}
//                 className="absolute inset-y-0 left-0 bg-brand-gradient"
//               />
//             )}
//             {i === index && paused && <span className="absolute inset-0 bg-brand-gradient" />}
//           </button>
//         ))}
//       </div>
//     </div>
//   );
// }

// /* ================= KEY FEATURES ================= */
// function FeatureList({ features }) {
//   if (!Array.isArray(features) || features.length === 0) {
//     return <p className="text-base text-brand-gray/60">No features listed for this service yet.</p>;
//   }
//   return (
//     <motion.div
//       variants={gridVariants}
//       initial="hidden"
//       whileInView="show"
//       viewport={{ once: true, amount: 0.2 }}
//       className="grid gap-x-8 gap-y-1 sm:grid-cols-2"
//     >
//       {features.map((f, i) => (
//         <motion.div
//           key={f}
//           variants={cardVariants}
//           className="group flex items-start gap-3 border-b border-white/8 py-3.5 transition-colors duration-300 hover:border-brand-green/40"
//         >
//           <motion.span
//             initial={{ scale: 0 }}
//             whileInView={{ scale: 1 }}
//             viewport={{ once: true }}
//             transition={{ type: "spring", stiffness: 320, damping: 16, delay: i * 0.04 }}
//             className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-gradient text-brand-dark"
//           >
//             <FiCheck size={13} strokeWidth={3} />
//           </motion.span>
//           <span className="text-base text-brand-gray/85 transition-colors duration-300 group-hover:text-white">
//             <SplitWords text={f} stagger={0.02} />
//           </span>
//         </motion.div>
//       ))}
//     </motion.div>
//   );
// }

// /* ================= PROCESS TIMELINE (fixed) ================= */
// function ProcessTimeline({ steps }) {
//   if (!Array.isArray(steps) || steps.length === 0) {
//     return <p className="text-base text-brand-gray/60">No process steps listed for this service yet.</p>;
//   }
//   return (
//     <motion.div
//       variants={timelineContainerVariants}
//       initial="hidden"
//       whileInView="show"
//       viewport={{ once: true, amount: 0.2 }}
//       className="flex flex-col lg:flex-row lg:items-start"
//     >
//       {steps.map((step, i) => (
//         <Fragment key={step}>
//           <motion.div
//             variants={{
//               hidden: { opacity: 0, y: 22, scale: 0.9 },
//               show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
//             }}
//             className="flex flex-1 items-start gap-3 py-2.5 lg:flex-col lg:items-center lg:py-0 lg:text-center"
//           >
//             <motion.span
//               whileHover={{ scale: 1.12 }}
//               className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-gradient text-base font-extrabold text-brand-dark shadow-lg shadow-black/30 lg:h-11 lg:w-11"
//             >
//               {i + 1}
//             </motion.span>
//             <p className="pt-1.5 text-base font-semibold leading-snug text-white/90 lg:pt-3 lg:text-[0.95rem]">
//               <SplitWords text={step} stagger={0.02} />
//             </p>
//           </motion.div>

//           {i < steps.length - 1 && (
//             <motion.div
//               variants={{
//                 hidden: { opacity: 0, scaleX: 0 },
//                 show: { opacity: 1, scaleX: 1, transition: { duration: 0.3, ease: "easeOut" } },
//               }}
//               className="flex shrink-0 items-center justify-center py-1 text-brand-green/40 lg:w-10 lg:py-0 lg:pt-5"
//             >
//               <span className="h-6 w-px origin-top bg-white/10 lg:hidden" />
//               <FiArrowRight className="hidden lg:block" size={18} />
//             </motion.div>
//           )}
//         </Fragment>
//       ))}
//     </motion.div>
//   );
// }

// function RelatedServiceCard({ s }) {
//   const [failed, setFailed] = useState(false);
//   const showImage = s.image && !failed;

//   return (
//     <motion.div variants={gridVariants} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }}>
//       <motion.div variants={cardVariants} whileHover={{ y: -4 }}>
//         <Link to={`/services/${s.slug}`} className={`${glowCardClass} block`}>
//           <ShineSweep />
//           <motion.div variants={imageDropIn} className="relative aspect-[16/9] overflow-hidden bg-brand-dark2">
//             {showImage ? (
//               <KenBurnsImage src={s.image} alt={s.title} className="h-full w-full object-cover" onError={() => setFailed(true)} />
//             ) : (
//               <div
//                 className="flex h-full w-full items-center justify-center text-3xl text-white/80"
//                 style={{ background: "linear-gradient(135deg, #22c55e 0%, #0d1b2a 80%)" }}
//               >
//                 <Icon name={s.icon} />
//               </div>
//             )}
//           </motion.div>
//           <motion.div variants={textLiftIn} className="p-5">
//             <h3 className="mb-1.5 text-base font-bold text-white">
//               <SplitWords text={s.title} stagger={0.03} />
//             </h3>
//             <p className="mb-3 text-sm text-brand-gray/60">{s.tagline}</p>
//             <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-green">
//               View Details <FiArrowRight className="transition-transform group-hover:translate-x-1" />
//             </span>
//           </motion.div>
//         </Link>
//       </motion.div>
//     </motion.div>
//   );
// }

// export default function ServiceDetail() {
//   const { slug } = useParams();
//   const service = getServiceBySlug(slug);

//   if (!service) return <Navigate to="/services" replace />;

//   const related = services.filter((s) => s.slug !== slug).slice(0, 3);

//   return (
//     // key={slug} forces a full remount when navigating from one service
//     // detail page to another (React Router reuses the same instance
//     // otherwise), so whileInView={{ once: true }} animations — and the
//     // slider's internal state — reset and play correctly without a
//     // manual page refresh.
//     <Fragment key={slug}>
//       {/* ============ HERO ============ */}
//       <section className="relative isolate overflow-hidden bg-brand-dark pt-28 pb-8 md:pt-32 md:pb-10">
//         <div className="pointer-events-none absolute inset-0 opacity-[0.04] [background-image:radial-gradient(circle,white_1px,transparent_1px)] [background-size:26px_26px]" />

//         <div className="container-x relative grid items-center gap-8 lg:grid-cols-2">
//           <div className="flex flex-col justify-center">
//             <motion.nav
//               initial={{ opacity: 0, y: 16 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.35, ease: "easeOut" }}
//               className="mb-4 flex items-center gap-1.5 text-sm font-medium text-brand-gray/50"
//             >
//               <Link to="/" className="flex items-center gap-1 hover:text-brand-green">
//                 <FiHome size={13} /> Home
//               </Link>
//               <FiChevronRight size={13} />
//               <Link to="/services" className="hover:text-brand-green">
//                 Services
//               </Link>
//               <FiChevronRight size={13} />
//               <span className="text-brand-gray/80">{service.title}</span>
//             </motion.nav>

//             <motion.span
//               initial={{ opacity: 0, y: 18 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.4, ease: "easeOut", delay: 0.1 }}
//               className="mb-4 inline-flex w-fit items-center gap-2 rounded-full border border-brand-green/25 bg-brand-green/10 px-4 py-1.5 text-sm font-bold uppercase tracking-widest text-brand-green"
//             >
//               {service.tagline}
//             </motion.span>

//             <h1 className="mb-4 text-4xl font-extrabold leading-[1.1] text-white md:text-5xl lg:text-6xl">
//               <SplitWords text={service.title} trigger="mount" delay={0.3} />
//             </h1>

//             <p className="mb-6 max-w-xl text-lg leading-relaxed text-brand-gray/75 md:text-xl">
//               <SplitWords text={service.description} trigger="mount" delay={0.55} stagger={0.02} />
//             </p>

//             <motion.div
//               initial={{ opacity: 0, y: 18 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.4, ease: "easeOut", delay: 1.1 }}
//               className="flex flex-wrap items-center gap-4"
//             >
//               <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
//                 <Link to="/contact" className="btn-primary inline-flex w-fit items-center gap-2 text-base">
//                   Get Free Consultation <FiArrowRight />
//                 </Link>
//               </motion.div>
//               <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
//                 <Link
//                   to="/services"
//                   className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-base font-semibold text-white/90 transition-colors hover:border-brand-green hover:text-brand-green"
//                 >
//                   <FiArrowLeft /> All Services
//                 </Link>
//               </motion.div>
//             </motion.div>
//           </div>

//           <ServiceHeroSlider service={service} />
//         </div>
//       </section>

//       {/* ============ INTRO ============ */}
//       <section className="bg-brand-dark py-8 md:py-10">
//         <div className="container-x grid gap-8 lg:grid-cols-3">
//           <div className="space-y-8 lg:col-span-2">
//             <Reveal>
//               <h2 className="mb-3.5 text-2xl font-bold text-white">
//                 <SplitWords text="Key Features" />
//               </h2>
//               <FeatureList features={service.features} />
//             </Reveal>

//             <Reveal delay={0.1}>
//               <h2 className="mb-5 text-2xl font-bold text-white">
//                 <SplitWords text="Our Process" />
//               </h2>
//               <ProcessTimeline steps={service.process} />
//             </Reveal>
//           </div>

//           <div>
//             <Reveal direction="right">
//               <div className="sticky top-24 rounded-2xl border border-white/8 bg-brand-dark2 p-6">
//                 <h3 className="mb-4 text-lg font-bold text-white">Benefits</h3>
//                 <ul className="mb-6 space-y-3">
//                   {service.benefits.map((b, i) => (
//                     <motion.li
//                       key={b}
//                       initial={{ opacity: 0, x: 12 }}
//                       whileInView={{ opacity: 1, x: 0 }}
//                       viewport={{ once: true }}
//                       transition={{ delay: i * 0.08, duration: 0.4 }}
//                       className="flex items-start gap-2.5 text-base text-brand-gray/90"
//                     >
//                       <FiCheck className="mt-0.5 shrink-0 text-brand-green" /> {b}
//                     </motion.li>
//                   ))}
//                 </ul>
//                 <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
//                   <Link to="/contact" className="btn-primary w-full justify-center text-base">
//                     Get Free Consultation <FiArrowRight />
//                   </Link>
//                 </motion.div>
//               </div>
//             </Reveal>
//           </div>
//         </div>

//         <div className="container-x mt-6">
//           <Link to="/services" className="inline-flex items-center gap-2 text-base font-semibold text-brand-gray hover:text-brand-green">
//             <FiArrowLeft /> Back to all services
//           </Link>
//         </div>
//       </section>

//       {/* ============ RELATED SERVICES ============ */}
//       <section className="bg-brand-dark2 py-8 md:py-10">
//         <div className="container-x">
//           <h2 className="mb-5 text-2xl font-bold text-white">
//             <SplitWords text="Related Services" />
//           </h2>
//           <div className="grid gap-5 sm:grid-cols-3">
//             {related.map((s) => (
//               <RelatedServiceCard key={s.slug} s={s} />
//             ))}
//           </div>
//         </div>
//       </section>

//       <ContactCTA />
//     </Fragment>
//   );
// }



import { Fragment, useState, useEffect } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FiCheck, FiArrowRight, FiArrowLeft, FiHome, FiChevronRight } from "react-icons/fi";
import Icon from "../components/ui/Icon";
import Reveal from "../components/ui/Reveal";
import ContactCTA from "../components/home/ContactCTA";
import { services, getServiceBySlug } from "../data/services";

const gridVariants = { hidden: {}, show: { transition: { staggerChildren: 0.07 } } };
const cardVariants = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } } };

// FIX: this was missing on ProcessTimeline's wrapping motion.div, which is
// why "Our Process" never appeared — without a `variants` object here,
// whileInView="show" had nothing to resolve to and never propagated to
// the step children, so they sat at opacity: 0 forever.
const timelineContainerVariants = { hidden: {}, show: { transition: { staggerChildren: 0.18 } } };

const imageDropIn = { hidden: { opacity: 0, y: -26, scale: 0.97 }, show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: "easeOut" } } };
const textLiftIn = { hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } } };

// NOTE: viewport `amount` was previously as high as 0.3–0.6 on several
// elements. On a mobile screen a tall block can never occupy 30-60% of the
// (short) viewport height, so whileInView never fired and content stayed
// stuck at opacity: 0 — this was the root cause of this page appearing
// blank/broken in mobile view. Lowered to 0.15 with a bottom-biased margin
// so reveals fire reliably on small screens too.
const MOBILE_SAFE_VIEWPORT = { once: true, amount: 0.15, margin: "0px 0px -80px 0px" };

// A pool of distinct supporting photos. Each service deterministically
// picks two DIFFERENT ones from here (based on its slug) so services
// don't all reuse the exact same secondary imagery.
const HERO_IMAGE_POOL = [
  "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1000&q=80",
];

function pickSupportImages(slug) {
  const seed = String(slug)
    .split("")
    .reduce((sum, ch) => sum + ch.charCodeAt(0), 0);
  const a = seed % HERO_IMAGE_POOL.length;
  const b =
    (seed * 3 + 1) % HERO_IMAGE_POOL.length === a
      ? (a + 1) % HERO_IMAGE_POOL.length
      : (seed * 3 + 1) % HERO_IMAGE_POOL.length;
  return [HERO_IMAGE_POOL[a], HERO_IMAGE_POOL[b]];
}

/**
 * SplitWords — animates a string in word-by-word.
 * trigger="mount"  → plays once on mount (hero copy, above the fold)
 * trigger="inView" → plays when scrolled into view (everything else)
 */
function SplitWords({ text, as: Tag = "span", className = "", wordClassName = "", stagger = 0.045, delay = 0, trigger = "inView" }) {
  const words = String(text).split(" ");
  const container = { hidden: {}, show: { transition: { staggerChildren: stagger, delayChildren: delay } } };
  const word = { hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.36, ease: "easeOut" } } };

  const motionProps =
    trigger === "mount"
      ? { initial: "hidden", animate: "show" }
      : { initial: "hidden", whileInView: "show", viewport: MOBILE_SAFE_VIEWPORT };

  const MotionTag = motion[Tag] || motion.span;

  return (
    <MotionTag className={className} variants={container} {...motionProps}>
      {words.map((w, i) => (
        <motion.span key={i} variants={word} className={`inline-block ${wordClassName}`}>
          {w}
          {i < words.length - 1 ? "\u00A0" : ""}
        </motion.span>
      ))}
    </MotionTag>
  );
}

const glowCardClass =
  "group relative overflow-hidden rounded-xl border border-white/8 bg-white/[0.03] transition-[border-color,box-shadow] duration-300 hover:border-brand-green/35 hover:shadow-[0_0_30px_-10px_rgba(34,197,94,0.35)]";

function ShineSweep() {
  return (
    <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
      <div className="absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[250%]" />
    </div>
  );
}

function KenBurnsImage({ src, alt, className = "", onError }) {
  return (
    <motion.img
      src={src}
      alt={alt}
      className={className}
      loading="lazy"
      onError={onError}
      animate={{ scale: [1, 1.06, 1] }}
      transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      whileHover={{ scale: 1.12 }}
    />
  );
}

/* ================= HERO SLIDER ================= */
function ServiceHeroSlider({ service }) {
  const [supportA, supportB] = pickSupportImages(service.slug);

  const slides = [
    { src: service.image, caption: service.tagline },
    { src: supportA, caption: service.features?.[0] ?? service.summary },
    { src: supportB, caption: service.features?.[1] ?? service.description.split(".")[0] },
  ];

  const [index, setIndex] = useState(0);
  const [failed, setFailed] = useState({});
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(id);
  }, [paused, slides.length]);

  const slide = slides[index];
  const showImage = slide.src && !failed[index];

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative h-[20rem] overflow-hidden rounded-[2rem] shadow-2xl shadow-black/50 sm:h-[24rem] md:h-[27rem]"
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ x: "100%", opacity: 0.4 }}
          animate={{ x: "0%", opacity: 1 }}
          exit={{ x: "-100%", opacity: 0.4 }}
          transition={{ duration: 0.6, ease: [0.65, 0, 0.35, 1] }}
          className="absolute inset-0"
        >
          {showImage ? (
            <KenBurnsImage
              src={slide.src}
              alt={service.title}
              className="h-full w-full object-cover"
              onError={() => setFailed((f) => ({ ...f, [index]: true }))}
            />
          ) : (
            <div
              className="flex h-full w-full items-center justify-center text-6xl text-white/70"
              style={{ background: "linear-gradient(150deg, #0a1420 0%, #0d1b2a 55%, #0a1420 100%)" }}
            >
              <Icon name={service.icon} />
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/75 via-brand-dark/10 to-transparent" />

          <motion.div
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.25, duration: 0.5, ease: "easeOut" }}
            className="absolute bottom-14 left-6 right-6 sm:bottom-16 sm:left-8 sm:right-8"
          >
            <div className="mb-2.5 flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 bg-black/30 text-lg text-white backdrop-blur-md">
              <Icon name={service.icon} />
            </div>
            <p className="max-w-md text-lg font-semibold leading-snug text-white sm:text-xl">{slide.caption}</p>
          </motion.div>
        </motion.div>
      </AnimatePresence>

      <div className="absolute bottom-5 left-6 z-10 flex items-center gap-2 sm:left-8">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Show slide ${i + 1}`}
            onClick={() => setIndex(i)}
            className="relative h-1.5 overflow-hidden rounded-full bg-white/20"
            style={{ width: i === index ? "28px" : "8px", transition: "width 0.35s ease" }}
          >
            {i === index && !paused && (
              <motion.span
                key={`progress-${index}`}
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 4, ease: "linear" }}
                className="absolute inset-y-0 left-0 bg-brand-gradient"
              />
            )}
            {i === index && paused && <span className="absolute inset-0 bg-brand-gradient" />}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ================= HERO QUICK-FACTS STRIP =================
   Previously the hero only carried a tagline + a two-line description,
   which read thin for a page meant to sell one specific service. This
   pulls a handful of that service's own feature/benefit copy into a row
   of quick-fact chips right under the description, so the hero actually
   communicates real specifics (not just a generic intro) before the fold. */
function HeroQuickFacts({ service }) {
  const facts = [
    service.features?.[0],
    service.benefits?.[0],
    service.process?.length ? `${service.process.length}-step delivery process` : null,
    service.features?.[1],
  ].filter(Boolean).slice(0, 3);

  if (facts.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut", delay: 0.85 }}
      className="mb-7 grid gap-3 sm:grid-cols-3"
    >
      {facts.map((fact, i) => (
        <div
          key={i}
          className="flex items-start gap-2.5 rounded-xl border border-white/8 bg-white/[0.03] px-4 py-3"
        >
          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-green/15 text-brand-green">
            <FiCheck size={13} strokeWidth={3} />
          </span>
          <span className="text-base leading-snug text-brand-gray/85">{fact}</span>
        </div>
      ))}
    </motion.div>
  );
}

/* ================= KEY FEATURES ================= */
function FeatureList({ features }) {
  if (!Array.isArray(features) || features.length === 0) {
    return <p className="text-lg text-brand-gray/60">No features listed for this service yet.</p>;
  }
  return (
    <motion.div
      variants={gridVariants}
      initial="hidden"
      whileInView="show"
      viewport={MOBILE_SAFE_VIEWPORT}
      className="grid gap-x-8 gap-y-1 sm:grid-cols-2"
    >
      {features.map((f, i) => (
        <motion.div
          key={f}
          variants={cardVariants}
          className="group flex items-start gap-3 border-b border-white/8 py-3.5 transition-colors duration-300 hover:border-brand-green/40"
        >
          <motion.span
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ type: "spring", stiffness: 320, damping: 16, delay: i * 0.04 }}
            className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-gradient text-brand-dark"
          >
            <FiCheck size={13} strokeWidth={3} />
          </motion.span>
          <span className="text-lg text-brand-gray/85 transition-colors duration-300 group-hover:text-white">
            <SplitWords text={f} stagger={0.02} />
          </span>
        </motion.div>
      ))}
    </motion.div>
  );
}

/* ================= PROCESS TIMELINE (fixed) ================= */
function ProcessTimeline({ steps }) {
  if (!Array.isArray(steps) || steps.length === 0) {
    return <p className="text-lg text-brand-gray/60">No process steps listed for this service yet.</p>;
  }
  return (
    <motion.div
      variants={timelineContainerVariants}
      initial="hidden"
      whileInView="show"
      viewport={MOBILE_SAFE_VIEWPORT}
      className="flex flex-col lg:flex-row lg:items-start"
    >
      {steps.map((step, i) => (
        <Fragment key={step}>
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 22, scale: 0.9 },
              show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
            }}
            className="flex flex-1 items-start gap-3 py-2.5 lg:flex-col lg:items-center lg:py-0 lg:text-center"
          >
            <motion.span
              whileHover={{ scale: 1.12 }}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-gradient text-base font-extrabold text-brand-dark shadow-lg shadow-black/30 lg:h-11 lg:w-11"
            >
              {i + 1}
            </motion.span>
            <p className="pt-1.5 text-lg font-semibold leading-snug text-white/90 lg:pt-3 lg:text-lg">
              <SplitWords text={step} stagger={0.02} />
            </p>
          </motion.div>

          {i < steps.length - 1 && (
            <motion.div
              variants={{
                hidden: { opacity: 0, scaleX: 0 },
                show: { opacity: 1, scaleX: 1, transition: { duration: 0.3, ease: "easeOut" } },
              }}
              className="flex shrink-0 items-center justify-center py-1 text-brand-green/40 lg:w-10 lg:py-0 lg:pt-5"
            >
              <span className="h-6 w-px origin-top bg-white/10 lg:hidden" />
              <FiArrowRight className="hidden lg:block" size={18} />
            </motion.div>
          )}
        </Fragment>
      ))}
    </motion.div>
  );
}

function RelatedServiceCard({ s }) {
  const [failed, setFailed] = useState(false);
  const showImage = s.image && !failed;

  return (
    <motion.div variants={gridVariants} initial="hidden" whileInView="show" viewport={MOBILE_SAFE_VIEWPORT}>
      <motion.div variants={cardVariants} whileHover={{ y: -4 }}>
        <Link to={`/services/${s.slug}`} className={`${glowCardClass} block`}>
          <ShineSweep />
          <motion.div variants={imageDropIn} className="relative aspect-[16/9] overflow-hidden bg-brand-dark2">
            {showImage ? (
              <KenBurnsImage src={s.image} alt={s.title} className="h-full w-full object-cover" onError={() => setFailed(true)} />
            ) : (
              <div
                className="flex h-full w-full items-center justify-center text-3xl text-white/80"
                style={{ background: "linear-gradient(135deg, #22c55e 0%, #0d1b2a 80%)" }}
              >
                <Icon name={s.icon} />
              </div>
            )}
          </motion.div>
          <motion.div variants={textLiftIn} className="p-5">
            <h3 className="mb-1.5 text-lg font-bold text-white">
              <SplitWords text={s.title} stagger={0.03} />
            </h3>
            <p className="mb-3 text-base text-brand-gray/60">{s.tagline}</p>
            <span className="inline-flex items-center gap-1.5 text-base font-semibold text-brand-green">
              View Details <FiArrowRight className="transition-transform group-hover:translate-x-1" />
            </span>
          </motion.div>
        </Link>
      </motion.div>
    </motion.div>
  );
}

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = getServiceBySlug(slug);

  if (!service) return <Navigate to="/services" replace />;

  const related = services.filter((s) => s.slug !== slug).slice(0, 3);

  return (
    // key={slug} forces a full remount when navigating from one service
    // detail page to another (React Router reuses the same instance
    // otherwise), so whileInView={{ once: true }} animations — and the
    // slider's internal state — reset and play correctly without a
    // manual page refresh.
    <Fragment key={slug}>
      {/* ============ HERO ============ */}
      {/* Spacing tightened (pt-28/pb-8 → pt-20/pb-5, md equivalents down too)
          to cut the excess whitespace above/below the hero. */}
      <section className="relative isolate overflow-hidden bg-brand-dark pt-20 pb-5 md:pt-24 md:pb-6">
        <div className="pointer-events-none absolute inset-0 opacity-[0.04] [background-image:radial-gradient(circle,white_1px,transparent_1px)] [background-size:26px_26px]" />

        <div className="container-x relative grid items-center gap-8 lg:grid-cols-2">
          <div className="flex flex-col justify-center">
            <motion.nav
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="mb-4 flex items-center gap-1.5 text-sm font-medium text-brand-gray/50"
            >
              <Link to="/" className="flex items-center gap-1 hover:text-brand-green">
                <FiHome size={13} /> Home
              </Link>
              <FiChevronRight size={13} />
              <Link to="/services" className="hover:text-brand-green">
                Services
              </Link>
              <FiChevronRight size={13} />
              <span className="text-brand-gray/80">{service.title}</span>
            </motion.nav>

            <motion.span
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: "easeOut", delay: 0.1 }}
              className="mb-4 inline-flex w-fit items-center gap-2 rounded-full border border-brand-green/25 bg-brand-green/10 px-4 py-1.5 text-sm font-bold uppercase tracking-widest text-brand-green"
            >
              {service.tagline}
            </motion.span>

            <h1 className="mb-4 text-4xl font-extrabold leading-[1.1] text-white md:text-5xl lg:text-6xl">
              <SplitWords text={service.title} trigger="mount" delay={0.3} />
            </h1>

            {/* Hero copy expanded: description + summary combined (instead
                of just the short two-line description) so the hero actually
                explains what this specific service covers before the fold. */}
            <p className="mb-3 max-w-xl text-lg leading-relaxed text-brand-gray/75 md:text-xl">
              <SplitWords text={service.description} trigger="mount" delay={0.55} stagger={0.02} />
            </p>
            {service.summary && service.summary !== service.description && (
              <p className="mb-6 max-w-xl text-base leading-relaxed text-brand-gray/60 md:text-lg">
                <SplitWords text={service.summary} trigger="mount" delay={0.75} stagger={0.015} />
              </p>
            )}

            <HeroQuickFacts service={service} />

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: "easeOut", delay: 1.1 }}
              className="flex flex-wrap items-center gap-4"
            >
              <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                <Link to="/contact" className="btn-primary inline-flex w-fit items-center gap-2 text-base">
                  Get Free Consultation <FiArrowRight />
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-base font-semibold text-white/90 transition-colors hover:border-brand-green hover:text-brand-green"
                >
                  <FiArrowLeft /> All Services
                </Link>
              </motion.div>
            </motion.div>
          </div>

          <ServiceHeroSlider service={service} />
        </div>
      </section>

      {/* ============ INTRO ============ */}
      <section className="bg-brand-dark py-6 md:py-8">
        <div className="container-x grid gap-8 lg:grid-cols-3">
          <div className="space-y-8 lg:col-span-2">
            <Reveal>
              <h2 className="mb-3.5 text-2xl font-bold text-white">
                <SplitWords text="Key Features" />
              </h2>
              <FeatureList features={service.features} />
            </Reveal>

            <Reveal delay={0.1}>
              <h2 className="mb-5 text-2xl font-bold text-white">
                <SplitWords text="Our Process" />
              </h2>
              <ProcessTimeline steps={service.process} />
            </Reveal>
          </div>

          <div>
            <Reveal direction="right">
              <div className="sticky top-24 rounded-2xl border border-white/8 bg-brand-dark2 p-6">
                <h3 className="mb-4 text-xl font-bold text-white">Benefits</h3>
                <ul className="mb-6 space-y-3">
                  {service.benefits.map((b, i) => (
                    <motion.li
                      key={b}
                      initial={{ opacity: 0, x: 12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ delay: i * 0.08, duration: 0.4 }}
                      className="flex items-start gap-2.5 text-lg text-brand-gray/90"
                    >
                      <FiCheck className="mt-0.5 shrink-0 text-brand-green" /> {b}
                    </motion.li>
                  ))}
                </ul>
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Link to="/contact" className="btn-primary w-full justify-center text-base">
                    Get Free Consultation <FiArrowRight />
                  </Link>
                </motion.div>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="container-x mt-6">
          <Link to="/services" className="inline-flex items-center gap-2 text-base font-semibold text-brand-gray hover:text-brand-green">
            <FiArrowLeft /> Back to all services
          </Link>
        </div>
      </section>

      {/* ============ RELATED SERVICES ============ */}
      <section className="bg-brand-dark2 py-6 md:py-8">
        <div className="container-x">
          <h2 className="mb-5 text-2xl font-bold text-white">
            <SplitWords text="Related Services" />
          </h2>
          <div className="grid gap-5 sm:grid-cols-3">
            {related.map((s) => (
              <RelatedServiceCard key={s.slug} s={s} />
            ))}
          </div>
        </div>
      </section>

      <ContactCTA />
    </Fragment>
  );
}