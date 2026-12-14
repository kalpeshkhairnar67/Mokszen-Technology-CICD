

// import { useRef, useState } from "react";
// import { Link } from "react-router-dom";
// import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";
// import { FiArrowRight, FiCheck, FiTrendingUp, FiUsers, FiAward, FiZap, FiChevronDown } from "react-icons/fi";
// import Icon from "../components/ui/Icon";
// import Reveal from "../components/ui/Reveal";
// import ContactCTA from "../components/home/ContactCTA";
// import { services } from "../data/services";
// import servicesImg from "../assets/logos/services.png";

// const HERO_IMAGE_URL = servicesImg;

// const HERO_BG_IMAGE =
//   "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=2000&q=80";

// const INITIAL_VISIBLE_COUNT = 6;

// const floatIcons = services.slice(0, 5);

// const PANEL_THEMES = [
//   { grad: "linear-gradient(135deg, #22c55e 0%, #0d1b2a 75%)" },
//   { grad: "linear-gradient(135deg, #3b82f6 0%, #0d1b2a 75%)" },
//   { grad: "linear-gradient(135deg, #22c55e 0%, #3b82f6 100%)" },
// ];

// const trustPoints = [
//   {
//     icon: FiUsers,
//     label: "40+ businesses served",
//     sub: "Across CRM, ERP & web",
//     img: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1200&q=90",
//     border: "border-2 border-brand-green/50",
//   },
//   {
//     icon: FiTrendingUp,
//     label: "3–6 week avg. delivery",
//     sub: "For a first working build",
//     img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=90",
//     border: "border border-dashed border-blue-400/50",
//   },
//   {
//     icon: FiAward,
//     label: "Dedicated project lead",
//     sub: "One point of contact, always",
//     img: "https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?auto=format&fit=crop&w=1200&q=90",
//     border: "border-2 border-white/25",
//   },
//   {
//     icon: FiZap,
//     label: "Post-launch support",
//     sub: "Bugs fixed, not billed extra",
//     img: "https://images.unsplash.com/photo-1517430816045-df4b7de11d1d?auto=format&fit=crop&w=1200&q=90",
//     border: "border border-brand-green/30 [border-image:linear-gradient(135deg,#22c55e,#3b82f6)_1]",
//   },
// ];

// const approachSteps = [
//   { n: "01", title: "Understand", desc: "We map your workflow before writing a line of code." },
//   { n: "02", title: "Design", desc: "Wireframes and architecture you sign off on first." },
//   { n: "03", title: "Build", desc: "Iterative sprints with working demos, not silence." },
//   { n: "04", title: "Support", desc: "We stay on after launch — issues get fixed fast." },
// ];

// const gridVariants = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };
// const cardVariants = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } } };

// const imageDropIn = { hidden: { opacity: 0, y: -28, scale: 0.97 }, show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: "easeOut" } } };
// const textLiftIn = { hidden: { opacity: 0, y: 22 }, show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } } };

// /* ================= SplitWords ================= */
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

// /* ================= Animated section heading — text reveals, then a
//    gradient underline draws in left-to-right underneath it. Reused for
//    every h2 on the page so headings all share one animated language. ================= */
// function AnimatedHeading({ text, as = "h2", className = "", underlineWidth = "3.5rem" }) {
//   return (
//     <span className="relative inline-block">
//       <SplitWords as={as} text={text} className={className} />
//       <motion.span
//         initial={{ scaleX: 0 }}
//         whileInView={{ scaleX: 1 }}
//         viewport={{ once: true, amount: 0.6 }}
//         transition={{ duration: 0.6, delay: 0.25, ease: "easeOut" }}
//         style={{ width: underlineWidth, transformOrigin: "left" }}
//         className="mt-2 block h-[3px] rounded-full bg-brand-gradient"
//       />
//     </span>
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
//       whileHover={{ scale: 1.16, filter: "brightness(1.08) saturate(1.15)" }}
//     />
//   );
// }

// /* ================= Hero side image — simple fade + scale entrance on
//    load, gentle hover lift. No continuous spin. ================= */
// function HeroServiceImage({ src, alt, onError }) {
//   return (
//     <motion.img
//       src={src}
//       alt={alt}
//       loading="lazy"
//       onError={onError}
//       className="h-full w-full object-contain p-8"
//       initial={{ opacity: 0, scale: 0.9, y: 12 }}
//       animate={{ opacity: 1, scale: 1, y: 0 }}
//       transition={{ duration: 0.6, ease: "easeOut" }}
//       whileHover={{ scale: 1.04 }}
//     />
//   );
// }

// function ServiceVisual({ service, theme }) {
//   const [failed, setFailed] = useState(false);
//   const showImage = service.image && !failed;

//   return (
//     <motion.div variants={imageDropIn} className="relative h-full w-full overflow-hidden">
//       {showImage ? (
//         <KenBurnsImage
//           src={service.image}
//           alt={service.title}
//           className="h-full w-full object-cover transition-transform duration-500"
//           onError={() => setFailed(true)}
//         />
//       ) : (
//         <div className="relative h-full w-full overflow-hidden" style={{ background: theme.grad }}>
//           <div className="absolute inset-0 opacity-[0.15] [background-image:radial-gradient(circle,white_1px,transparent_1px)] [background-size:18px_18px]" />
//           <motion.div
//             className="absolute -right-6 -top-6 text-[6.5rem] text-white/10"
//             animate={{ rotate: [0, 6, 0] }}
//             transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
//           >
//             <Icon name={service.icon} />
//           </motion.div>
//           <div className="absolute bottom-0 left-0 h-1/2 w-full" style={{ background: "linear-gradient(to top, #0a1420cc, transparent)" }} />
//         </div>
//       )}
//     </motion.div>
//   );
// }

// const glowCardClass =
//   "card-glow group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/8 bg-white/[0.03] transition-[border-color,box-shadow] duration-300 hover:border-brand-green/40 hover:shadow-[0_0_40px_-6px_rgba(34,197,94,0.4)]";

// function ShineSweep() {
//   return (
//     <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
//       <div className="absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[250%]" />
//     </div>
//   );
// }

// /* ================= Tilt wrapper — subtle 3D tilt that follows the
//    cursor, on top of the existing y-lift hover, so cards feel physically
//    responsive instead of just floating up. ================= */
// function TiltCard({ children, className = "" }) {
//   const ref = useRef(null);
//   const rotateXRaw = useMotionValue(0);
//   const rotateYRaw = useMotionValue(0);
//   const rotateX = useSpring(rotateXRaw, { stiffness: 220, damping: 20 });
//   const rotateY = useSpring(rotateYRaw, { stiffness: 220, damping: 20 });

//   function handleMouseMove(e) {
//     const el = ref.current;
//     if (!el) return;
//     const rect = el.getBoundingClientRect();
//     const px = (e.clientX - rect.left) / rect.width - 0.5;
//     const py = (e.clientY - rect.top) / rect.height - 0.5;
//     rotateYRaw.set(px * 8);
//     rotateXRaw.set(-py * 8);
//   }

//   function handleMouseLeave() {
//     rotateXRaw.set(0);
//     rotateYRaw.set(0);
//   }

//   return (
//     <motion.div
//       ref={ref}
//       onMouseMove={handleMouseMove}
//       onMouseLeave={handleMouseLeave}
//       style={{ rotateX, rotateY, transformPerspective: 900 }}
//       className={className}
//     >
//       {children}
//     </motion.div>
//   );
// }

// // One service card. Text sizes bumped up throughout; tagline/title/summary/
// // features all read larger than before, per the request.
// function ServiceCard({ s, theme }) {
//   return (
//     <motion.div
//       layout
//       variants={cardVariants}
//       initial="hidden"
//       exit={{ opacity: 0, y: -16, transition: { duration: 0.25 } }}
//     >
//       <TiltCard className="h-full">
//         <motion.div
//           variants={gridVariants}
//           initial="hidden"
//           whileInView="show"
//           viewport={{ once: true, amount: 0.3 }}
//           whileHover={{ y: -8, scale: 1.015 }}
//           transition={{ type: "spring", stiffness: 260, damping: 20 }}
//           className={glowCardClass}
//         >
//           <ShineSweep />

//           {/* pulsing border glow ring, subtle, always-on so cards feel alive
//               even before hover */}
//           <motion.div
//             className="pointer-events-none absolute inset-0 rounded-2xl"
//             animate={{ boxShadow: ["0 0 0px rgba(34,197,94,0)", "0 0 22px rgba(34,197,94,0.12)", "0 0 0px rgba(34,197,94,0)"] }}
//             transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
//           />

//           <div className="relative aspect-[16/10] overflow-hidden bg-brand-dark2">
//             <ServiceVisual service={s} theme={theme} />
//             <motion.div
//               initial={{ scale: 0, rotate: -20 }}
//               whileInView={{ scale: 1, rotate: 0 }}
//               viewport={{ once: true }}
//               transition={{ type: "spring", stiffness: 260, damping: 14, delay: 0.15 }}
//               whileHover={{ scale: 1.12, rotate: 6 }}
//               className="absolute left-4 top-4 flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-brand-dark/70 text-white shadow-lg backdrop-blur"
//             >
//               <Icon name={s.icon} />
//             </motion.div>
//           </div>

//           <motion.div variants={textLiftIn} className="flex flex-1 flex-col p-5">
//             <p className="mb-2.5 text-base font-bold uppercase tracking-widest text-brand-green">
//               <SplitWords text={s.tagline} stagger={0.03} />
//             </p>
//             <h3 className="mb-3 text-2xl font-bold text-white">
//               <SplitWords text={s.title} stagger={0.03} />
//             </h3>
//             <p className="mb-5 text-lg leading-relaxed text-brand-gray/70">
//               <SplitWords text={s.summary} stagger={0.015} />
//             </p>

//             {Array.isArray(s.features) && s.features.length > 0 && (
//               <div className="mb-5 flex-1 rounded-xl border border-white/8 bg-white/[0.03] p-4">
//                 <p className="mb-3 text-sm font-bold uppercase tracking-widest text-white/50">Key Features</p>
//                 <ul className="space-y-2.5">
//                   {s.features.map((f, i) => (
//                     <motion.li
//                       key={f}
//                       initial={{ opacity: 0, x: -14 }}
//                       whileInView={{ opacity: 1, x: 0 }}
//                       viewport={{ once: true, amount: 0.6 }}
//                       transition={{ duration: 0.35, ease: "easeOut", delay: i * 0.05 }}
//                       className="flex items-start gap-2.5 text-base text-brand-gray/90"
//                     >
//                       <motion.span
//                         initial={{ scale: 0 }}
//                         whileInView={{ scale: 1 }}
//                         viewport={{ once: true }}
//                         transition={{ type: "spring", stiffness: 320, damping: 16, delay: i * 0.05 + 0.1 }}
//                         className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-green/20"
//                       >
//                         <FiCheck className="text-brand-green" size={12} />
//                       </motion.span>
//                       {f}
//                     </motion.li>
//                   ))}
//                 </ul>
//               </div>
//             )}

//             <Link
//               to={`/services/${s.slug}`}
//               className="mt-auto inline-flex items-center gap-1.5 text-lg font-semibold text-white"
//             >
//               <motion.span whileHover={{ x: 2 }} className="inline-flex items-center gap-1.5">
//                 View Details
//                 <motion.span animate={{ x: [0, 4, 0] }} transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}>
//                   <FiArrowRight />
//                 </motion.span>
//               </motion.span>
//             </Link>
//           </motion.div>
//         </motion.div>
//       </TiltCard>
//     </motion.div>
//   );
// }

// export default function Services() {
//   const [heroImgFailed, setHeroImgFailed] = useState(false);
//   const [showAll, setShowAll] = useState(false);

//   const visibleServices = showAll ? services : services.slice(0, INITIAL_VISIBLE_COUNT);
//   const hasMore = services.length > INITIAL_VISIBLE_COUNT;

//   return (
//     <>
//       {/* ============ HERO ============ */}
//       <section className="relative isolate overflow-hidden bg-brand-dark pt-32 pb-10 md:pt-40 md:pb-12">
//         <motion.div
//           className="absolute inset-0 bg-cover bg-center opacity-[0.16]"
//           style={{ backgroundImage: `url(${HERO_BG_IMAGE})` }}
//           initial={{ scale: 1.1 }}
//           animate={{ scale: 1 }}
//           transition={{ duration: 1.4, ease: "easeOut" }}
//         />
//         <div className="absolute inset-0 bg-gradient-to-b from-brand-dark via-brand-dark/95 to-brand-dark" />
//         <div className="pointer-events-none absolute inset-0 opacity-[0.04] [background-image:radial-gradient(circle,white_1px,transparent_1px)] [background-size:26px_26px]" />

//         <div className="container-x relative grid items-stretch gap-8 lg:grid-cols-2">
//           <div className="flex flex-col justify-center">
//             <motion.span
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.4, ease: "easeOut" }}
//               whileHover={{ scale: 1.04 }}
//               className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-brand-green/25 bg-brand-green/10 px-4 py-1.5 text-sm font-bold uppercase tracking-widest text-brand-green"
//             >
//               <span className="relative flex h-1.5 w-1.5">
//                 <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-green opacity-75" />
//                 <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-brand-green" />
//               </span>
//               What We Offer
//             </motion.span>

//             <h1 className="mb-5 text-5xl font-extrabold leading-[1.08] text-white md:text-6xl lg:text-[4.25rem]">
//               <SplitWords text="Services built for" trigger="mount" delay={0.1} />{" "}
//               <motion.span
//                 className="bg-clip-text text-transparent"
//                 style={{ backgroundImage: "linear-gradient(90deg,#22c55e,#3b82f6,#22c55e)", backgroundSize: "200% auto" }}
//                 initial={{ opacity: 0, y: 14 }}
//                 animate={{ opacity: 1, y: 0, backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
//                 transition={{
//                   opacity: { duration: 0.4, delay: 0.45 },
//                   y: { duration: 0.4, delay: 0.45 },
//                   backgroundPosition: { duration: 6, repeat: Infinity, ease: "linear" },
//                 }}
//               >
//                 modern enterprises
//               </motion.span>
//             </h1>

//             <p className="mb-7 max-w-xl text-lg leading-relaxed text-brand-gray/75 md:text-xl">
//               <SplitWords
//                 text="From custom CRM and ERP platforms to mobile apps and cloud infrastructure — every engagement starts with understanding your workflow."
//                 trigger="mount"
//                 delay={0.55}
//                 stagger={0.02}
//               />
//             </p>

//             <motion.div
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.4, ease: "easeOut", delay: 1.1 }}
//               className="flex flex-wrap items-center gap-4"
//             >
//               <motion.a
//                 href="#service-grid"
//                 whileHover={{ scale: 1.05 }}
//                 whileTap={{ scale: 0.97 }}
//                 className="btn-primary relative inline-flex w-fit items-center gap-2 overflow-hidden text-base"
//               >
//                 <span className="pointer-events-none absolute inset-0 -translate-x-full bg-white/25 [mask-image:linear-gradient(75deg,transparent_40%,white_50%,transparent_60%)] transition-transform duration-700 hover:translate-x-full" />
//                 Explore Services <FiArrowRight />
//               </motion.a>
//               <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
//                 <Link
//                   to="/contact"
//                   className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-base font-semibold text-white/90 transition-colors hover:border-brand-green hover:text-brand-green"
//                 >
//                   Talk to Us
//                 </Link>
//               </motion.div>
//             </motion.div>
//           </div>

//           <motion.div
//             initial={{ opacity: 0, y: -40, scale: 0.94 }}
//             animate={{ opacity: 1, y: 0, scale: 1 }}
//             transition={{ duration: 0.65, ease: "easeOut", delay: 0.15 }}
//             whileHover={{ scale: 1.015 }}
//             className="relative z-0 mx-auto aspect-[4/3] w-full max-w-md overflow-hidden rounded-3xl border border-white/10 bg-brand-dark2 shadow-2xl shadow-black/40 lg:aspect-auto lg:h-full lg:max-w-none lg:min-h-[420px]"
//           >
//             {HERO_IMAGE_URL && !heroImgFailed ? (
//               <HeroServiceImage
//                 src={HERO_IMAGE_URL}
//                 alt="Our services"
//                 onError={() => setHeroImgFailed(true)}
//               />
//             ) : (
//               <div
//                 className="relative h-full w-full overflow-hidden"
//                 style={{ background: "linear-gradient(150deg, #0a1420 0%, #0d1b2a 55%, #0a1420 100%)" }}
//               >
//                 <div className="absolute inset-0 opacity-[0.05] [background-image:radial-gradient(circle,white_1px,transparent_1px)] [background-size:22px_22px]" />
//                 <motion.div
//                   className="absolute top-1/2 left-1/2 h-[65%] aspect-square rounded-full blur-3xl"
//                   style={{ backgroundColor: "#22c55e28", transform: "translate(-50%, -50%)" }}
//                   animate={{ scale: [1, 1.15, 1], opacity: [0.45, 0.75, 0.45] }}
//                   transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
//                 />
//                 <div className="absolute inset-0 flex items-center justify-center">
//                   <motion.div
//                     animate={{ rotate: [0, 8, -8, 0] }}
//                     transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
//                     className="flex h-20 w-20 items-center justify-center rounded-2xl bg-brand-gradient text-2xl text-brand-dark shadow-xl md:h-24 md:w-24"
//                   >
//                     <FiZap />
//                   </motion.div>
//                 </div>
//                 {floatIcons.map((s, i) => {
//                   const positions = [
//                     "left-[10%] top-[16%]",
//                     "right-[12%] top-[12%]",
//                     "left-[8%] bottom-[14%]",
//                     "right-[10%] bottom-[18%]",
//                     "left-1/2 top-[6%] -translate-x-1/2",
//                   ];
//                   return (
//                     <motion.div
//                       key={s.slug}
//                       className={`absolute ${positions[i % positions.length]}`}
//                       initial={{ opacity: 0, scale: 0 }}
//                       animate={{ opacity: 1, scale: 1 }}
//                       transition={{ duration: 0.4, ease: "easeOut", delay: 0.6 + i * 0.15 }}
//                     >
//                       <motion.div
//                         className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/15 bg-brand-dark/80 text-lg text-white shadow-lg backdrop-blur md:h-14 md:w-14"
//                         animate={{ y: [0, -10, 0] }}
//                         whileHover={{ scale: 1.2 }}
//                         transition={{ duration: 4 + i * 0.6, repeat: Infinity, ease: "easeInOut", delay: 1 + i * 0.3 }}
//                       >
//                         <Icon name={s.icon} />
//                       </motion.div>
//                     </motion.div>
//                   );
//                 })}
//               </div>
//             )}
//           </motion.div>
//         </div>
//       </section>

//       {/* ============ TRUST STRIP ============ */}
//       <section className="border-b border-white/5 bg-brand-dark py-5">
//         <div className="container-x">
//           <motion.div
//             variants={gridVariants}
//             initial="hidden"
//             whileInView="show"
//             viewport={{ once: true, amount: 0.4 }}
//             className="grid grid-cols-2 gap-4 sm:grid-cols-4"
//           >
//             {trustPoints.map((t) => (
//               <motion.div
//                 key={t.label}
//                 variants={cardVariants}
//                 whileHover={{ y: -6, scale: 1.02 }}
//                 transition={{ type: "spring", stiffness: 260, damping: 20 }}
//                 className={`group relative h-40 overflow-hidden rounded-2xl ${t.border}`}
//               >
//                 <motion.img
//                   src={t.img}
//                   alt=""
//                   aria-hidden="true"
//                   loading="lazy"
//                   className="absolute inset-0 h-full w-full scale-105 object-cover object-center"
//                   whileHover={{ scale: 1.22, filter: "brightness(1.1)" }}
//                   transition={{ duration: 0.5, ease: "easeOut" }}
//                 />
//                 <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/70 to-brand-dark/20" />

//                 <div className="relative flex h-full flex-col justify-end gap-1.5 p-4">
//                   <motion.div
//                     whileHover={{ rotate: 12, scale: 1.15 }}
//                     transition={{ type: "spring", stiffness: 300, damping: 14 }}
//                     className="mb-1 flex h-9 w-9 items-center justify-center rounded-lg bg-brand-gradient-soft text-brand-green backdrop-blur"
//                   >
//                     <t.icon size={16} />
//                   </motion.div>
//                   <p className="text-base font-bold leading-snug text-white">
//                     <SplitWords text={t.label} stagger={0.03} />
//                   </p>
//                   <p className="text-sm text-brand-gray/70">{t.sub}</p>
//                 </div>
//               </motion.div>
//             ))}
//           </motion.div>
//         </div>
//       </section>

//       {/* ============ SERVICES GRID ============ */}
//       <section id="service-grid" className="scroll-mt-28 bg-brand-dark py-10 md:py-14">
//         <div className="container-x">
//           <Reveal>
//             <div className="mb-8 max-w-2xl">
//               <AnimatedHeading text="Pick a starting point" className="mb-3 text-3xl font-bold text-white md:text-4xl" />
//               <p className="mt-4 text-base leading-relaxed text-brand-gray/65 md:text-lg">
//                 <SplitWords
//                   text={`Every service below is delivered by the same team, end to end — no handoffs between "the people who design it" and "the people who build it."`}
//                   stagger={0.02}
//                 />
//               </p>
//             </div>
//           </Reveal>

//           <motion.div
//             layout
//             variants={gridVariants}
//             initial="hidden"
//             whileInView="show"
//             viewport={{ once: true, amount: 0.1 }}
//             className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
//           >
//             <AnimatePresence initial={false}>
//               {visibleServices.map((s, i) => (
//                 <ServiceCard key={s.slug} s={s} theme={PANEL_THEMES[i % PANEL_THEMES.length]} />
//               ))}
//             </AnimatePresence>
//           </motion.div>

//           {hasMore && (
//             <div className="mt-8 flex justify-center">
//               <motion.button
//                 type="button"
//                 onClick={() => setShowAll((v) => !v)}
//                 whileHover={{ scale: 1.05 }}
//                 whileTap={{ scale: 0.97 }}
//                 className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-7 py-3 text-base font-semibold text-white transition-colors hover:border-brand-green hover:text-brand-green"
//               >
//                 {showAll ? "Show Less" : `Show All ${services.length} Services`}
//                 <motion.span animate={{ rotate: showAll ? 180 : 0 }} transition={{ duration: 0.3 }}>
//                   <FiChevronDown />
//                 </motion.span>
//               </motion.button>
//             </div>
//           )}
//         </div>
//       </section>

//       {/* ============ APPROACH TEASER ============ */}
//       <section className="border-t border-white/5 bg-brand-dark2 py-10 md:py-14">
//         <div className="container-x">
//           <Reveal>
//             <div className="mb-8 text-center">
//               <p className="mb-3 text-sm font-bold uppercase tracking-widest text-brand-green">How We Work</p>
//               <span className="inline-flex flex-col items-center">
//                 <AnimatedHeading text="The same process, every time" className="text-3xl font-bold text-white md:text-4xl" />
//               </span>
//             </div>
//           </Reveal>

//           <div className="relative grid gap-6 sm:grid-cols-4">
//             <motion.div
//               initial={{ scaleX: 0 }}
//               whileInView={{ scaleX: 1 }}
//               viewport={{ once: true, amount: 0.6 }}
//               transition={{ duration: 1, ease: "easeOut" }}
//               style={{ transformOrigin: "left" }}
//               className="absolute left-0 right-0 top-[22px] hidden h-px bg-gradient-to-r from-transparent via-white/15 to-transparent sm:block"
//             />
//             {approachSteps.map((step, i) => (
//               <Reveal key={step.n} delay={i * 0.08}>
//                 <div className="relative flex flex-col items-center text-center sm:items-start sm:text-left">
//                   <motion.span
//                     initial={{ scale: 0, rotate: -30 }}
//                     whileInView={{ scale: 1, rotate: 0 }}
//                     viewport={{ once: true }}
//                     whileHover={{ scale: 1.15, rotate: 8 }}
//                     transition={{ type: "spring", stiffness: 260, damping: 14, delay: i * 0.08 }}
//                     className="relative z-10 mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-brand-gradient text-sm font-extrabold text-brand-dark"
//                   >
//                     {step.n}
//                   </motion.span>
//                   <h3 className="mb-1.5 text-base font-bold text-white">
//                     <SplitWords text={step.title} stagger={0.05} />
//                   </h3>
//                   <p className="text-sm leading-relaxed text-brand-gray/60">
//                     <SplitWords text={step.desc} stagger={0.02} />
//                   </p>
//                 </div>
//               </Reveal>
//             ))}
//           </div>
//         </div>
//       </section>

//       <ContactCTA />
//     </>
//   );
// }


import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";
import { FiArrowRight, FiCheck, FiTrendingUp, FiUsers, FiAward, FiZap, FiChevronDown } from "react-icons/fi";
import Icon from "../components/ui/Icon";
import Reveal from "../components/ui/Reveal";
import ContactCTA from "../components/home/ContactCTA";
import { services } from "../data/services";
import servicesImg from "../assets/logos/services.png";

const HERO_IMAGE_URL = servicesImg;

const HERO_BG_IMAGE =
  "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=2000&q=80";

const INITIAL_VISIBLE_COUNT = 6;

const floatIcons = services.slice(0, 5);

const PANEL_THEMES = [
  { grad: "linear-gradient(135deg, #22c55e 0%, #0d1b2a 75%)" },
  { grad: "linear-gradient(135deg, #3b82f6 0%, #0d1b2a 75%)" },
  { grad: "linear-gradient(135deg, #22c55e 0%, #3b82f6 100%)" },
];

const trustPoints = [
  {
    icon: FiUsers,
    label: "40+ businesses served",
    sub: "Across CRM, ERP & web",
    img: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1200&q=90",
    border: "border-2 border-brand-green/50",
  },
  {
    icon: FiTrendingUp,
    label: "3–6 week avg. delivery",
    sub: "For a first working build",
    img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=90",
    border: "border border-dashed border-blue-400/50",
  },
  {
    icon: FiAward,
    label: "Dedicated project lead",
    sub: "One point of contact, always",
    img: "https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?auto=format&fit=crop&w=1200&q=90",
    border: "border-2 border-white/25",
  },
  {
    icon: FiZap,
    label: "Post-launch support",
    sub: "Bugs fixed, not billed extra",
    img: "https://images.unsplash.com/photo-1517430816045-df4b7de11d1d?auto=format&fit=crop&w=1200&q=90",
    border: "border border-brand-green/30 [border-image:linear-gradient(135deg,#22c55e,#3b82f6)_1]",
  },
];

const approachSteps = [
  { n: "01", title: "Understand", desc: "We map your workflow before writing a line of code." },
  { n: "02", title: "Design", desc: "Wireframes and architecture you sign off on first." },
  { n: "03", title: "Build", desc: "Iterative sprints with working demos, not silence." },
  { n: "04", title: "Support", desc: "We stay on after launch — issues get fixed fast." },
];

const gridVariants = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };
const cardVariants = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } } };

const imageDropIn = { hidden: { opacity: 0, y: -28, scale: 0.97 }, show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: "easeOut" } } };
const textLiftIn = { hidden: { opacity: 0, y: 22 }, show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } } };

// NOTE: viewport `amount` was previously 0.3–0.6 on several elements below.
// On small/mobile screens a tall section can never fill 30-60% of the
// (short) viewport, so `whileInView` never fired and content sat at
// opacity: 0 forever — this is why cards/sections appeared to "not show"
// on mobile. Lowered to 0.1–0.2 and added a bottom-biased `margin` so
// things reveal reliably on small screens too.
const MOBILE_SAFE_VIEWPORT = { once: true, amount: 0.15, margin: "0px 0px -80px 0px" };

/* ================= SplitWords ================= */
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

/* ================= Animated section heading — text reveals, then a
   gradient underline draws in left-to-right underneath it. Reused for
   every h2 on the page so headings all share one animated language. ================= */
function AnimatedHeading({ text, as = "h2", className = "", underlineWidth = "3.5rem" }) {
  return (
    <span className="relative inline-block">
      <SplitWords as={as} text={text} className={className} />
      <motion.span
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={MOBILE_SAFE_VIEWPORT}
        transition={{ duration: 0.6, delay: 0.25, ease: "easeOut" }}
        style={{ width: underlineWidth, transformOrigin: "left" }}
        className="mt-2 block h-[3px] rounded-full bg-brand-gradient"
      />
    </span>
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
      whileHover={{ scale: 1.16, filter: "brightness(1.08) saturate(1.15)" }}
    />
  );
}

/* ================= Hero side image — simple fade + scale entrance on
   load, gentle hover lift. No continuous spin. ================= */
function HeroServiceImage({ src, alt, onError }) {
  return (
    <motion.img
      src={src}
      alt={alt}
      loading="lazy"
      onError={onError}
      className="h-full w-full object-contain p-8"
      initial={{ opacity: 0, scale: 0.9, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      whileHover={{ scale: 1.04 }}
    />
  );
}

function ServiceVisual({ service, theme }) {
  const [failed, setFailed] = useState(false);
  const showImage = service.image && !failed;

  return (
    <motion.div variants={imageDropIn} className="relative h-full w-full overflow-hidden">
      {showImage ? (
        <KenBurnsImage
          src={service.image}
          alt={service.title}
          className="h-full w-full object-cover transition-transform duration-500"
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="relative h-full w-full overflow-hidden" style={{ background: theme.grad }}>
          <div className="absolute inset-0 opacity-[0.15] [background-image:radial-gradient(circle,white_1px,transparent_1px)] [background-size:18px_18px]" />
          <motion.div
            className="absolute -right-6 -top-6 text-[6.5rem] text-white/10"
            animate={{ rotate: [0, 6, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          >
            <Icon name={service.icon} />
          </motion.div>
          <div className="absolute bottom-0 left-0 h-1/2 w-full" style={{ background: "linear-gradient(to top, #0a1420cc, transparent)" }} />
        </div>
      )}
    </motion.div>
  );
}

const glowCardClass =
  "card-glow group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/8 bg-white/[0.03] transition-[border-color,box-shadow] duration-300 hover:border-brand-green/40 hover:shadow-[0_0_40px_-6px_rgba(34,197,94,0.4)]";

function ShineSweep() {
  return (
    <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
      <div className="absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[250%]" />
    </div>
  );
}

/* ================= Tilt wrapper — subtle 3D tilt that follows the
   cursor, on top of the existing y-lift hover, so cards feel physically
   responsive instead of just floating up. ================= */
function TiltCard({ children, className = "" }) {
  const ref = useRef(null);
  const rotateXRaw = useMotionValue(0);
  const rotateYRaw = useMotionValue(0);
  const rotateX = useSpring(rotateXRaw, { stiffness: 220, damping: 20 });
  const rotateY = useSpring(rotateYRaw, { stiffness: 220, damping: 20 });

  function handleMouseMove(e) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rotateYRaw.set(px * 8);
    rotateXRaw.set(-py * 8);
  }

  function handleMouseLeave() {
    rotateXRaw.set(0);
    rotateYRaw.set(0);
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// One service card. Text sizes bumped up further per request — tagline,
// title, summary and the feature list all read a size larger than before.
function ServiceCard({ s, theme }) {
  return (
    <motion.div
      layout
      variants={cardVariants}
      initial="hidden"
      exit={{ opacity: 0, y: -16, transition: { duration: 0.25 } }}
    >
      <TiltCard className="h-full">
        <motion.div
          variants={gridVariants}
          initial="hidden"
          whileInView="show"
          viewport={MOBILE_SAFE_VIEWPORT}
          whileHover={{ y: -8, scale: 1.015 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className={glowCardClass}
        >
          <ShineSweep />

          {/* pulsing border glow ring, subtle, always-on so cards feel alive
              even before hover */}
          <motion.div
            className="pointer-events-none absolute inset-0 rounded-2xl"
            animate={{ boxShadow: ["0 0 0px rgba(34,197,94,0)", "0 0 22px rgba(34,197,94,0.12)", "0 0 0px rgba(34,197,94,0)"] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          />

          <div className="relative aspect-[16/10] overflow-hidden bg-brand-dark2">
            <ServiceVisual service={s} theme={theme} />
            <motion.div
              initial={{ scale: 0, rotate: -20 }}
              whileInView={{ scale: 1, rotate: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ type: "spring", stiffness: 260, damping: 14, delay: 0.15 }}
              whileHover={{ scale: 1.12, rotate: 6 }}
              className="absolute left-4 top-4 flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-brand-dark/70 text-white shadow-lg backdrop-blur"
            >
              <Icon name={s.icon} />
            </motion.div>
          </div>

          <motion.div variants={textLiftIn} className="flex flex-1 flex-col p-5">
            <p className="mb-2.5 text-lg font-bold uppercase tracking-widest text-brand-green">
              <SplitWords text={s.tagline} stagger={0.03} />
            </p>
            <h3 className="mb-3 text-3xl font-bold text-white">
              <SplitWords text={s.title} stagger={0.03} />
            </h3>
            <p className="mb-5 text-xl leading-relaxed text-brand-gray/70">
              <SplitWords text={s.summary} stagger={0.015} />
            </p>

            {Array.isArray(s.features) && s.features.length > 0 && (
              <div className="mb-5 flex-1 rounded-xl border border-white/8 bg-white/[0.03] p-4">
                <p className="mb-3 text-base font-bold uppercase tracking-widest text-white/50">Key Features</p>
                <ul className="space-y-2.5">
                  {s.features.map((f, i) => (
                    <motion.li
                      key={f}
                      initial={{ opacity: 0, x: -14 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 0.35, ease: "easeOut", delay: i * 0.05 }}
                      className="flex items-start gap-2.5 text-lg text-brand-gray/90"
                    >
                      <motion.span
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ type: "spring", stiffness: 320, damping: 16, delay: i * 0.05 + 0.1 }}
                        className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-green/20"
                      >
                        <FiCheck className="text-brand-green" size={12} />
                      </motion.span>
                      {f}
                    </motion.li>
                  ))}
                </ul>
              </div>
            )}

            <Link
              to={`/services/${s.slug}`}
              className="mt-auto inline-flex items-center gap-1.5 text-xl font-semibold text-white"
            >
              <motion.span whileHover={{ x: 2 }} className="inline-flex items-center gap-1.5">
                View Details
                <motion.span animate={{ x: [0, 4, 0] }} transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}>
                  <FiArrowRight />
                </motion.span>
              </motion.span>
            </Link>
          </motion.div>
        </motion.div>
      </TiltCard>
    </motion.div>
  );
}

export default function Services() {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [showAll, setShowAll] = useState(false);

  const visibleServices = showAll ? services : services.slice(0, INITIAL_VISIBLE_COUNT);
  const hasMore = services.length > INITIAL_VISIBLE_COUNT;

  return (
    <>
      {/* ============ HERO ============ */}
      {/* Spacing tightened: pt-32/pb-10 → pt-20/pb-6 (and md equivalents) to
          remove the excess whitespace above/below the hero on all screens. */}
      <section className="relative isolate overflow-hidden bg-brand-dark pt-20 pb-6 md:pt-28 md:pb-8">
        <motion.div
          className="absolute inset-0 bg-cover bg-center opacity-[0.16]"
          style={{ backgroundImage: `url(${HERO_BG_IMAGE})` }}
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.4, ease: "easeOut" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-dark via-brand-dark/95 to-brand-dark" />
        <div className="pointer-events-none absolute inset-0 opacity-[0.04] [background-image:radial-gradient(circle,white_1px,transparent_1px)] [background-size:26px_26px]" />

        <div className="container-x relative grid items-stretch gap-8 lg:grid-cols-2">
          <div className="flex flex-col justify-center">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              whileHover={{ scale: 1.04 }}
              className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-brand-green/25 bg-brand-green/10 px-4 py-1.5 text-sm font-bold uppercase tracking-widest text-brand-green"
            >
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-green opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-brand-green" />
              </span>
              What We Offer
            </motion.span>

            <h1 className="mb-5 text-5xl font-extrabold leading-[1.08] text-white md:text-6xl lg:text-[4.25rem]">
              <SplitWords text="Services built for" trigger="mount" delay={0.1} />{" "}
              <motion.span
                className="bg-clip-text text-transparent"
                style={{ backgroundImage: "linear-gradient(90deg,#22c55e,#3b82f6,#22c55e)", backgroundSize: "200% auto" }}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0, backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
                transition={{
                  opacity: { duration: 0.4, delay: 0.45 },
                  y: { duration: 0.4, delay: 0.45 },
                  backgroundPosition: { duration: 6, repeat: Infinity, ease: "linear" },
                }}
              >
                modern enterprises
              </motion.span>
            </h1>

            <p className="mb-7 max-w-xl text-lg leading-relaxed text-brand-gray/75 md:text-xl">
              <SplitWords
                text="From custom CRM and ERP platforms to mobile apps and cloud infrastructure — every engagement starts with understanding your workflow."
                trigger="mount"
                delay={0.55}
                stagger={0.02}
              />
            </p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: "easeOut", delay: 1.1 }}
              className="flex flex-wrap items-center gap-4"
            >
              <motion.a
                href="#service-grid"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                className="btn-primary relative inline-flex w-fit items-center gap-2 overflow-hidden text-base"
              >
                <span className="pointer-events-none absolute inset-0 -translate-x-full bg-white/25 [mask-image:linear-gradient(75deg,transparent_40%,white_50%,transparent_60%)] transition-transform duration-700 hover:translate-x-full" />
                Explore Services <FiArrowRight />
              </motion.a>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-base font-semibold text-white/90 transition-colors hover:border-brand-green hover:text-brand-green"
                >
                  Talk to Us
                </Link>
              </motion.div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: -40, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, ease: "easeOut", delay: 0.15 }}
            whileHover={{ scale: 1.015 }}
            className="relative z-0 mx-auto aspect-[4/3] w-full max-w-md overflow-hidden rounded-3xl border border-white/10 bg-brand-dark2 shadow-2xl shadow-black/40 lg:aspect-auto lg:h-full lg:max-w-none lg:min-h-[420px]"
          >
            {HERO_IMAGE_URL && !heroImgFailed ? (
              <HeroServiceImage
                src={HERO_IMAGE_URL}
                alt="Our services"
                onError={() => setHeroImgFailed(true)}
              />
            ) : (
              <div
                className="relative h-full w-full overflow-hidden"
                style={{ background: "linear-gradient(150deg, #0a1420 0%, #0d1b2a 55%, #0a1420 100%)" }}
              >
                <div className="absolute inset-0 opacity-[0.05] [background-image:radial-gradient(circle,white_1px,transparent_1px)] [background-size:22px_22px]" />
                <motion.div
                  className="absolute top-1/2 left-1/2 h-[65%] aspect-square rounded-full blur-3xl"
                  style={{ backgroundColor: "#22c55e28", transform: "translate(-50%, -50%)" }}
                  animate={{ scale: [1, 1.15, 1], opacity: [0.45, 0.75, 0.45] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    animate={{ rotate: [0, 8, -8, 0] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                    className="flex h-20 w-20 items-center justify-center rounded-2xl bg-brand-gradient text-2xl text-brand-dark shadow-xl md:h-24 md:w-24"
                  >
                    <FiZap />
                  </motion.div>
                </div>
                {floatIcons.map((s, i) => {
                  const positions = [
                    "left-[10%] top-[16%]",
                    "right-[12%] top-[12%]",
                    "left-[8%] bottom-[14%]",
                    "right-[10%] bottom-[18%]",
                    "left-1/2 top-[6%] -translate-x-1/2",
                  ];
                  return (
                    <motion.div
                      key={s.slug}
                      className={`absolute ${positions[i % positions.length]}`}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.4, ease: "easeOut", delay: 0.6 + i * 0.15 }}
                    >
                      <motion.div
                        className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/15 bg-brand-dark/80 text-lg text-white shadow-lg backdrop-blur md:h-14 md:w-14"
                        animate={{ y: [0, -10, 0] }}
                        whileHover={{ scale: 1.2 }}
                        transition={{ duration: 4 + i * 0.6, repeat: Infinity, ease: "easeInOut", delay: 1 + i * 0.3 }}
                      >
                        <Icon name={s.icon} />
                      </motion.div>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </motion.div>
        </div>
      </section>

      {/* ============ TRUST STRIP ============ */}
      <section className="border-b border-white/5 bg-brand-dark py-4">
        <div className="container-x">
          <motion.div
            variants={gridVariants}
            initial="hidden"
            whileInView="show"
            viewport={MOBILE_SAFE_VIEWPORT}
            className="grid grid-cols-2 gap-4 sm:grid-cols-4"
          >
            {trustPoints.map((t) => (
              <motion.div
                key={t.label}
                variants={cardVariants}
                whileHover={{ y: -6, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className={`group relative h-40 overflow-hidden rounded-2xl ${t.border}`}
              >
                <motion.img
                  src={t.img}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  className="absolute inset-0 h-full w-full scale-105 object-cover object-center"
                  whileHover={{ scale: 1.22, filter: "brightness(1.1)" }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/70 to-brand-dark/20" />

                <div className="relative flex h-full flex-col justify-end gap-1.5 p-4">
                  <motion.div
                    whileHover={{ rotate: 12, scale: 1.15 }}
                    transition={{ type: "spring", stiffness: 300, damping: 14 }}
                    className="mb-1 flex h-9 w-9 items-center justify-center rounded-lg bg-brand-gradient-soft text-brand-green backdrop-blur"
                  >
                    <t.icon size={16} />
                  </motion.div>
                  <p className="text-base font-bold leading-snug text-white">
                    <SplitWords text={t.label} stagger={0.03} />
                  </p>
                  <p className="text-sm text-brand-gray/70">{t.sub}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ============ SERVICES GRID ============ */}
      <section id="service-grid" className="scroll-mt-28 bg-brand-dark py-8 md:py-10">
        <div className="container-x">
          <Reveal>
            <div className="mb-8 max-w-2xl">
              <AnimatedHeading text="Pick a starting point" className="mb-3 text-3xl font-bold text-white md:text-4xl" />
              <p className="mt-4 text-base leading-relaxed text-brand-gray/65 md:text-lg">
                <SplitWords
                  text={`Every service below is delivered by the same team, end to end — no handoffs between "the people who design it" and "the people who build it."`}
                  stagger={0.02}
                />
              </p>
            </div>
          </Reveal>

          <motion.div
            layout
            variants={gridVariants}
            initial="hidden"
            whileInView="show"
            viewport={MOBILE_SAFE_VIEWPORT}
            className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence initial={false}>
              {visibleServices.map((s, i) => (
                <ServiceCard key={s.slug} s={s} theme={PANEL_THEMES[i % PANEL_THEMES.length]} />
              ))}
            </AnimatePresence>
          </motion.div>

          {hasMore && (
            <div className="mt-8 flex justify-center">
              <motion.button
                type="button"
                onClick={() => setShowAll((v) => !v)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-7 py-3 text-base font-semibold text-white transition-colors hover:border-brand-green hover:text-brand-green"
              >
                {showAll ? "Show Less" : `Show All ${services.length} Services`}
                <motion.span animate={{ rotate: showAll ? 180 : 0 }} transition={{ duration: 0.3 }}>
                  <FiChevronDown />
                </motion.span>
              </motion.button>
            </div>
          )}
        </div>
      </section>

      {/* ============ APPROACH TEASER ============ */}
      <section className="border-t border-white/5 bg-brand-dark2 py-8 md:py-10">
        <div className="container-x">
          <Reveal>
            <div className="mb-8 text-center">
              <p className="mb-3 text-sm font-bold uppercase tracking-widest text-brand-green">How We Work</p>
              <span className="inline-flex flex-col items-center">
                <AnimatedHeading text="The same process, every time" className="text-3xl font-bold text-white md:text-4xl" />
              </span>
            </div>
          </Reveal>

          <div className="relative grid gap-6 sm:grid-cols-4">
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={MOBILE_SAFE_VIEWPORT}
              transition={{ duration: 1, ease: "easeOut" }}
              style={{ transformOrigin: "left" }}
              className="absolute left-0 right-0 top-[22px] hidden h-px bg-gradient-to-r from-transparent via-white/15 to-transparent sm:block"
            />
            {approachSteps.map((step, i) => (
              <Reveal key={step.n} delay={i * 0.08}>
                <div className="relative flex flex-col items-center text-center sm:items-start sm:text-left">
                  <motion.span
                    initial={{ scale: 0, rotate: -30 }}
                    whileInView={{ scale: 1, rotate: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    whileHover={{ scale: 1.15, rotate: 8 }}
                    transition={{ type: "spring", stiffness: 260, damping: 14, delay: i * 0.08 }}
                    className="relative z-10 mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-brand-gradient text-sm font-extrabold text-brand-dark"
                  >
                    {step.n}
                  </motion.span>
                  <h3 className="mb-1.5 text-base font-bold text-white">
                    <SplitWords text={step.title} stagger={0.05} />
                  </h3>
                  <p className="text-sm leading-relaxed text-brand-gray/60">
                    <SplitWords text={step.desc} stagger={0.02} />
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}