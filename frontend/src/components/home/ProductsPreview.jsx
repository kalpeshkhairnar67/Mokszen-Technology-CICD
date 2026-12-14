


// // import { Link } from "react-router-dom";
// // import { motion } from "framer-motion";
// // import { FiArrowRight, FiCheck } from "react-icons/fi";
// // import { products } from "../../data/products";
// // import Icon from "../ui/Icon";
// // import SectionHeading from "../ui/SectionHeading";

// // // Drop an image named after the product's slug into src/assets/products
// // // (e.g. crm.jpg, erp.png, crashy.jpg) and it's picked up automatically.
// // const productImageModules = import.meta.glob("../../assets/products/*.{jpg,jpeg,png,webp}", { eager: true });

// // const productImages = Object.entries(productImageModules).reduce((acc, [path, mod]) => {
// //   const slug = path.split("/").pop().replace(/\.(jpg|jpeg|png|webp)$/i, "").toLowerCase();
// //   acc[slug] = mod.default;
// //   return acc;
// // }, {});

// // const PHASES = [
// //   { phase: "Phase 01", verb: "Sell", accent: "#5AAC4C", accentSoft: "rgba(90,172,76,0.14)" },
// //   { phase: "Phase 02", verb: "Operate", accent: "#1990D1", accentSoft: "rgba(25,144,209,0.14)" },
// //   { phase: "Phase 03", verb: "Grow", accent: "#22D3EE", accentSoft: "rgba(34,211,238,0.14)" },
// // ];

// // // Stock fallback photos (Unsplash License — free to use), matched per product.
// // // Real screenshots dropped into src/assets/products/<slug>.* still win over these.
// // const FALLBACK_IMAGE_BY_SLUG = {
// //   crm: "https://images.unsplash.com/photo-1752159684779-0639174cdfac?fm=jpg&q=80&w=1200&auto=format&fit=crop", // deal handshake
// //   erp: "https://images.unsplash.com/photo-1758873268745-dd2cf0d677b5?fm=jpg&q=80&w=1200&auto=format&fit=crop", // team running ops together
// //   lms: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?fm=jpg&q=80&w=1200&auto=format&fit=crop", // open books, study
// // };

// // // Real, product-specific highlight stats shown under the feature list.
// // const STATS_BY_SLUG = {
// //   crm: [
// //     { value: "35%", label: "Faster deal closure" },
// //     { value: "10k+", label: "Leads tracked daily" },
// //     { value: "0", label: "Missed follow-ups" },
// //   ],
// //   erp: [
// //     { value: "6", label: "Modules, one dashboard" },
// //     { value: "40%", label: "Fewer manual entries" },
// //     { value: "Real-time", label: "Stock & finance visibility" },
// //   ],
// //   lms: [
// //     { value: "90%", label: "Course completion rate" },
// //     { value: "5x", label: "Faster onboarding" },
// //     { value: "24/7", label: "Learner access" },
// //   ],
// // };

// // const letterContainer = { hidden: {}, show: { transition: { staggerChildren: 0.03 } } };
// // const letter = {
// //   hidden: { opacity: 0, y: 14, filter: "blur(5px)" },
// //   show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.45 } },
// // };
// // function AnimatedHeading({ text, className }) {
// //   const words = text.split(" ");
// //   return (
// //     <motion.h3 className={className} variants={letterContainer} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.7 }}>
// //       {words.map((w, i) => (
// //         <motion.span key={i} variants={letter} className="inline-block mr-[0.28em]">
// //           {w}
// //         </motion.span>
// //       ))}
// //     </motion.h3>
// //   );
// // }

// // const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: 0.08 } } };
// // const fadeUp = {
// //   hidden: { opacity: 0, y: 14 },
// //   show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
// // };

// // const pillContentStagger = {
// //   hidden: {},
// //   show: { transition: { staggerChildren: 0.12, delayChildren: 0.25 } },
// // };
// // const pillFadeUp = {
// //   hidden: { opacity: 0, y: 18 },
// //   show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
// // };

// // function ProductPill({ product, meta, index }) {
// //   const isEven = index % 2 === 0;
// //   // Prefer a real screenshot dropped into src/assets/products/<slug>.*,
// //   // otherwise fall back to a real stock photo matched to this product.
// //   const image = productImages[product.slug] || FALLBACK_IMAGE_BY_SLUG[product.slug] || FALLBACK_IMAGE_BY_SLUG.crm;

// //   return (
// //     <motion.div
// //       initial={{ opacity: 0, x: isEven ? -40 : 40, scale: 0.94 }}
// //       whileInView={{ opacity: 1, x: 0, scale: 1 }}
// //       viewport={{ once: true, amount: 0.5 }}
// //       transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
// //       whileHover={{ scale: 1.02 }}
// //       className="relative mx-auto w-full max-w-[420px] aspect-[4/3] rounded-[999px] overflow-hidden border border-white/10 shadow-2xl"
// //     >
// //       {/* Slow ambient "Ken Burns" drift on the photo itself */}
// //       <motion.img
// //         src={image}
// //         alt={product.title}
// //         loading="lazy"
// //         className="h-full w-full object-cover"
// //         initial={{ scale: 1.12 }}
// //         animate={{ scale: [1.12, 1.22, 1.12] }}
// //         transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
// //       />

// //       {/* Darken bottom for legibility + colored wash tying the photo to the phase accent */}
// //       <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
// //       <div
// //         className="absolute inset-0 mix-blend-overlay"
// //         style={{ background: `linear-gradient(150deg, ${meta.accent}55, transparent 60%)` }}
// //       />
// //       <motion.div
// //         className="absolute inset-3 rounded-full border"
// //         style={{ borderColor: `${meta.accent}45` }}
// //         initial={{ opacity: 0, scale: 0.9 }}
// //         whileInView={{ opacity: 1, scale: 1 }}
// //         viewport={{ once: true, amount: 0.6 }}
// //         transition={{ duration: 0.8, delay: 0.15 }}
// //       />

// //       {/* Floating icon badge — keeps a product-specific mark on top of the photo */}
// //       <motion.div
// //         initial={{ opacity: 0, scale: 0.4, rotate: -20 }}
// //         whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
// //         viewport={{ once: true, amount: 0.6 }}
// //         transition={{ duration: 0.5, delay: 0.3, ease: "backOut" }}
// //         className="absolute right-8 top-8"
// //       >
// //         <motion.div
// //           animate={{ y: [0, -6, 0] }}
// //           transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
// //           className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/25 shadow-lg backdrop-blur-md"
// //           style={{ background: `${meta.accent}35`, color: "#fff" }}
// //         >
// //           <Icon name={product.icon} className="text-2xl" />
// //         </motion.div>
// //       </motion.div>

// //       {/* Caption strip pinned to the bottom of the circle — each line animates in with its own beat */}
// //       <motion.div
// //         variants={pillContentStagger}
// //         initial="hidden"
// //         whileInView="show"
// //         viewport={{ once: true, amount: 0.6 }}
// //         className="absolute inset-x-0 bottom-8 flex flex-col items-center text-center px-10"
// //       >
// //         <motion.span
// //           variants={pillFadeUp}
// //           className="mb-2 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-widest text-white"
// //           style={{ backgroundColor: `${meta.accent}90` }}
// //         >
// //           {meta.verb}
// //         </motion.span>
// //         <motion.span variants={pillFadeUp} className="text-white font-bold text-xl drop-shadow leading-tight">
// //           {product.title}
// //         </motion.span>
// //         <motion.span variants={pillFadeUp} className="mt-1 text-white/75 text-sm font-medium drop-shadow max-w-[85%]">
// //           {product.tagline}
// //         </motion.span>
// //       </motion.div>
// //     </motion.div>
// //   );
// // }

// // function ProductRow({ product, index }) {
// //   const meta = PHASES[index % PHASES.length];
// //   const isEven = index % 2 === 0;

// //   const textSide = (
// //     <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.5 }} className="flex flex-col justify-center">
// //       <motion.span
// //         variants={fadeUp}
// //         className="mb-3 inline-flex w-fit items-center gap-2 rounded-full border px-3 py-1 text-xs font-bold uppercase tracking-widest"
// //         style={{ borderColor: `${meta.accent}40`, color: meta.accent, backgroundColor: meta.accentSoft }}
// //       >
// //         {meta.phase} · {meta.verb}
// //       </motion.span>

// //       <AnimatedHeading text={product.title} className="text-4xl sm:text-5xl font-extrabold text-white mb-2 leading-[1.1]" />

// //       <motion.p variants={fadeUp} className="text-lg sm:text-xl font-semibold mb-3" style={{ color: meta.accent }}>
// //         {product.tagline}
// //       </motion.p>

// //       <motion.p variants={fadeUp} className="text-brand-gray/80 text-lg sm:text-xl leading-relaxed mb-5 max-w-md">
// //         {product.summary}
// //       </motion.p>

// //       {product.modules && product.modules.length > 0 && (
// //         <motion.div variants={fadeUp} className="mb-5 flex flex-wrap gap-2 max-w-md">
// //           {product.modules.map((m) => (
// //             <span
// //               key={m}
// //               className="rounded-full border px-3 py-1 text-xs font-medium"
// //               style={{ borderColor: `${meta.accent}35`, color: meta.accent, backgroundColor: meta.accentSoft }}
// //             >
// //               {m}
// //             </span>
// //           ))}
// //         </motion.div>
// //       )}

// //       <motion.ul variants={stagger} className="mb-6 space-y-2.5">
// //         {product.features.slice(0, 5).map((f) => (
// //           <motion.li key={f} variants={fadeUp} whileHover={{ x: 4 }} className="flex items-start gap-2.5 text-lg text-brand-gray/90">
// //             <FiCheck className="mt-1.5 shrink-0" style={{ color: meta.accent }} />
// //             {f}
// //           </motion.li>
// //         ))}
// //       </motion.ul>

// //       {STATS_BY_SLUG[product.slug] && (
// //         <motion.div variants={fadeUp} className="mb-6 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/10 pt-5">
// //           {STATS_BY_SLUG[product.slug].map((s) => (
// //             <div key={s.label}>
// //               <div className="text-2xl sm:text-3xl font-extrabold" style={{ color: meta.accent }}>
// //                 {s.value}
// //               </div>
// //               <div className="text-sm text-brand-gray/60">{s.label}</div>
// //             </div>
// //           ))}
// //         </motion.div>
// //       )}

// //       <motion.div variants={fadeUp}>
// //         <Link
// //           to={`/products/${product.slug}`}
// //           className="group inline-flex w-fit items-center gap-2 rounded-full px-7 py-3.5 text-base font-semibold text-brand-dark transition-transform hover:-translate-y-0.5"
// //           style={{ background: `linear-gradient(120deg, ${meta.accent}, ${PHASES[(index + 1) % PHASES.length].accent})` }}
// //         >
// //           Learn More
// //           <FiArrowRight className="transition-transform group-hover:translate-x-1" />
// //         </Link>
// //       </motion.div>
// //     </motion.div>
// //   );

// //   const visualSide = <ProductPill product={product} meta={meta} index={index} />;

// //   return (
// //     <div className="relative grid items-center gap-8 sm:gap-10 lg:grid-cols-2 lg:gap-16">
// //       {isEven ? (
// //         <>
// //           {visualSide}
// //           {textSide}
// //         </>
// //       ) : (
// //         <>
// //           <div className="lg:order-2">{visualSide}</div>
// //           <div className="lg:order-1">{textSide}</div>
// //         </>
// //       )}
// //     </div>
// //   );
// // }

// // export default function ProductsPreview() {
// //   return (
// //     <section className="section-y bg-brand-dark2 relative overflow-hidden">
// //       <div className="container-x">
// //         <SectionHeading
// //           eyebrow="Our Products"
// //           title="Three products. One way of running your business."
// //           subtitle="Sell smarter, run operations from one place, then bring your team up to speed — each product stands on its own, or works as one connected system."
// //         />

// //         <div className="relative mt-4">
// //           <div className="flex flex-col gap-12 sm:gap-14 lg:gap-16">
// //             {products.map((p, i) => (
// //               <ProductRow key={p.slug} product={p} index={i} />
// //             ))}
// //           </div>
// //         </div>
// //       </div>
// //     </section>
// //   );
// // }



// import { Link } from "react-router-dom";
// import { motion } from "framer-motion";
// import { FiArrowRight, FiCheck } from "react-icons/fi";
// import { products } from "../../data/products";
// import Icon from "../ui/Icon";
// import SectionHeading from "../ui/SectionHeading";

// // Drop an image named after the product's slug into src/assets/products
// // (e.g. crm.jpg, erp.png, crashy.jpg) and it's picked up automatically.
// const productImageModules = import.meta.glob("../../assets/products/*.{jpg,jpeg,png,webp}", { eager: true });

// const productImages = Object.entries(productImageModules).reduce((acc, [path, mod]) => {
//   const slug = path.split("/").pop().replace(/\.(jpg|jpeg|png|webp)$/i, "").toLowerCase();
//   acc[slug] = mod.default;
//   return acc;
// }, {});

// const PHASES = [
//   { phase: "Phase 01", verb: "Sell", accent: "#5AAC4C", accentSoft: "rgba(90,172,76,0.14)" },
//   { phase: "Phase 02", verb: "Operate", accent: "#1990D1", accentSoft: "rgba(25,144,209,0.14)" },
//   { phase: "Phase 03", verb: "Grow", accent: "#22D3EE", accentSoft: "rgba(34,211,238,0.14)" },
// ];

// // Stock fallback photos (Unsplash License — free to use), matched per product.
// // Real screenshots dropped into src/assets/products/<slug>.* still win over these.
// const FALLBACK_IMAGE_BY_SLUG = {
//   crm: "https://images.unsplash.com/photo-1752159684779-0639174cdfac?fm=jpg&q=80&w=1200&auto=format&fit=crop", // deal handshake
//   erp: "https://images.unsplash.com/photo-1758873268745-dd2cf0d677b5?fm=jpg&q=80&w=1200&auto=format&fit=crop", // team running ops together
//   lms: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?fm=jpg&q=80&w=1200&auto=format&fit=crop", // open books, study
// };

// // Real, product-specific highlight stats shown under the feature list.
// const STATS_BY_SLUG = {
//   crm: [
//     { value: "35%", label: "Faster deal closure" },
//     { value: "10k+", label: "Leads tracked daily" },
//     { value: "0", label: "Missed follow-ups" },
//   ],
//   erp: [
//     { value: "6", label: "Modules, one dashboard" },
//     { value: "40%", label: "Fewer manual entries" },
//     { value: "Real-time", label: "Stock & finance visibility" },
//   ],
//   lms: [
//     { value: "90%", label: "Course completion rate" },
//     { value: "5x", label: "Faster onboarding" },
//     { value: "24/7", label: "Learner access" },
//   ],
// };

// const letterContainer = { hidden: {}, show: { transition: { staggerChildren: 0.03 } } };
// const letter = {
//   hidden: { opacity: 0, y: 14, filter: "blur(5px)" },
//   show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.45 } },
// };
// function AnimatedHeading({ text, className }) {
//   const words = text.split(" ");
//   return (
//     <motion.h3 className={className} variants={letterContainer} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.7 }}>
//       {words.map((w, i) => (
//         <motion.span key={i} variants={letter} className="inline-block mr-[0.28em]">
//           {w}
//         </motion.span>
//       ))}
//     </motion.h3>
//   );
// }

// const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: 0.08 } } };
// const fadeUp = {
//   hidden: { opacity: 0, y: 14 },
//   show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
// };

// const pillContentStagger = {
//   hidden: {},
//   show: { transition: { staggerChildren: 0.12, delayChildren: 0.25 } },
// };
// const pillFadeUp = {
//   hidden: { opacity: 0, y: 18 },
//   show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
// };

// function ProductPill({ product, meta, index }) {
//   const isEven = index % 2 === 0;
//   // Prefer a real screenshot dropped into src/assets/products/<slug>.*,
//   // otherwise fall back to a real stock photo matched to this product.
//   const image = productImages[product.slug] || FALLBACK_IMAGE_BY_SLUG[product.slug] || FALLBACK_IMAGE_BY_SLUG.crm;

//   return (
//     <motion.div
//       initial={{ opacity: 0, x: isEven ? -40 : 40, scale: 0.94 }}
//       whileInView={{ opacity: 1, x: 0, scale: 1 }}
//       viewport={{ once: true, amount: 0.5 }}
//       transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
//       whileHover={{ scale: 1.02 }}
//       className="relative mx-auto w-full max-w-[420px] aspect-[4/3] rounded-[999px] overflow-hidden shadow-2xl"
//       style={{
//         // side border accent, matching the reference image's colored edge
//         border: `3px solid ${meta.accent}`,
//         boxShadow: `0 0 0 1px ${meta.accent}25, 0 20px 45px -15px ${meta.accent}55`,
//       }}
//     >
//       {/* Slow ambient "Ken Burns" drift on the photo itself */}
//       <motion.img
//         src={image}
//         alt={product.title}
//         loading="lazy"
//         className="h-full w-full object-cover"
//         initial={{ scale: 1.12 }}
//         animate={{ scale: [1.12, 1.22, 1.12] }}
//         transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
//       />

//       {/* Darken bottom for legibility + colored wash tying the photo to the phase accent */}
//       <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
//       <div
//         className="absolute inset-0 mix-blend-overlay"
//         style={{ background: `linear-gradient(150deg, ${meta.accent}55, transparent 60%)` }}
//       />
//       <motion.div
//         className="absolute inset-3 rounded-full border"
//         style={{ borderColor: `${meta.accent}45` }}
//         initial={{ opacity: 0, scale: 0.9 }}
//         whileInView={{ opacity: 1, scale: 1 }}
//         viewport={{ once: true, amount: 0.6 }}
//         transition={{ duration: 0.8, delay: 0.15 }}
//       />

//       {/* Floating icon badge — keeps a product-specific mark on top of the photo */}
//       <motion.div
//         initial={{ opacity: 0, scale: 0.4, rotate: -20 }}
//         whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
//         viewport={{ once: true, amount: 0.6 }}
//         transition={{ duration: 0.5, delay: 0.3, ease: "backOut" }}
//         className="absolute right-8 top-8"
//       >
//         <motion.div
//           animate={{ y: [0, -6, 0] }}
//           transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
//           className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/25 shadow-lg backdrop-blur-md"
//           style={{ background: `${meta.accent}35`, color: "#fff" }}
//         >
//           <Icon name={product.icon} className="text-2xl" />
//         </motion.div>
//       </motion.div>

//       {/* Caption strip pinned to the bottom of the circle — each line animates in with its own beat */}
//       <motion.div
//         variants={pillContentStagger}
//         initial="hidden"
//         whileInView="show"
//         viewport={{ once: true, amount: 0.6 }}
//         className="absolute inset-x-0 bottom-8 flex flex-col items-center text-center px-10"
//       >
//         <motion.span
//           variants={pillFadeUp}
//           className="mb-2 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-widest text-white"
//           style={{ backgroundColor: `${meta.accent}90` }}
//         >
//           {meta.verb}
//         </motion.span>
//         <motion.span variants={pillFadeUp} className="text-white font-bold text-xl drop-shadow leading-tight">
//           {product.title}
//         </motion.span>
//         <motion.span variants={pillFadeUp} className="mt-1 text-white/75 text-sm font-medium drop-shadow max-w-[85%]">
//           {product.tagline}
//         </motion.span>
//       </motion.div>
//     </motion.div>
//   );
// }

// function ProductRow({ product, index }) {
//   const meta = PHASES[index % PHASES.length];
//   const isEven = index % 2 === 0;

//   const textSide = (
//     <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.5 }} className="flex flex-col justify-center">
//       <motion.span
//         variants={fadeUp}
//         className="mb-3 inline-flex w-fit items-center gap-2 rounded-full border px-3 py-1 text-xs font-bold uppercase tracking-widest"
//         style={{ borderColor: `${meta.accent}40`, color: meta.accent, backgroundColor: meta.accentSoft }}
//       >
//         {meta.phase} · {meta.verb}
//       </motion.span>

//       <AnimatedHeading text={product.title} className="text-4xl sm:text-5xl font-extrabold text-white mb-2 leading-[1.1]" />

//       <motion.p variants={fadeUp} className="text-lg sm:text-xl font-semibold mb-3" style={{ color: meta.accent }}>
//         {product.tagline}
//       </motion.p>

//       <motion.p variants={fadeUp} className="text-brand-gray/80 text-lg sm:text-xl leading-relaxed mb-5 max-w-md">
//         {product.summary}
//       </motion.p>

//       {product.modules && product.modules.length > 0 && (
//         <motion.div variants={fadeUp} className="mb-5 flex flex-wrap gap-2 max-w-md">
//           {product.modules.map((m) => (
//             <span
//               key={m}
//               className="rounded-full border px-3 py-1 text-xs font-medium"
//               style={{ borderColor: `${meta.accent}35`, color: meta.accent, backgroundColor: meta.accentSoft }}
//             >
//               {m}
//             </span>
//           ))}
//         </motion.div>
//       )}

//       <motion.ul variants={stagger} className="mb-6 space-y-2.5">
//         {product.features.slice(0, 5).map((f) => (
//           <motion.li key={f} variants={fadeUp} whileHover={{ x: 4 }} className="flex items-start gap-2.5 text-lg text-brand-gray/90">
//             <FiCheck className="mt-1.5 shrink-0" style={{ color: meta.accent }} />
//             {f}
//           </motion.li>
//         ))}
//       </motion.ul>

//       {STATS_BY_SLUG[product.slug] && (
//         <motion.div variants={fadeUp} className="mb-6 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/10 pt-5">
//           {STATS_BY_SLUG[product.slug].map((s) => (
//             <div key={s.label}>
//               <div className="text-2xl sm:text-3xl font-extrabold" style={{ color: meta.accent }}>
//                 {s.value}
//               </div>
//               <div className="text-sm text-brand-gray/60">{s.label}</div>
//             </div>
//           ))}
//         </motion.div>
//       )}

//       <motion.div variants={fadeUp}>
//         <Link
//           to={`/products/${product.slug}`}
//           className="group inline-flex w-fit items-center gap-2 rounded-full px-7 py-3.5 text-base font-semibold text-brand-dark transition-transform hover:-translate-y-0.5"
//           style={{ background: `linear-gradient(120deg, ${meta.accent}, ${PHASES[(index + 1) % PHASES.length].accent})` }}
//         >
//           Learn More
//           <FiArrowRight className="transition-transform group-hover:translate-x-1" />
//         </Link>
//       </motion.div>
//     </motion.div>
//   );

//   const visualSide = <ProductPill product={product} meta={meta} index={index} />;

//   return (
//     <div className="relative grid items-center gap-8 sm:gap-10 lg:grid-cols-2 lg:gap-16">
//       {isEven ? (
//         <>
//           {visualSide}
//           {textSide}
//         </>
//       ) : (
//         <>
//           <div className="lg:order-2">{visualSide}</div>
//           <div className="lg:order-1">{textSide}</div>
//         </>
//       )}
//     </div>
//   );
// }

// export default function ProductsPreview() {
//   return (
//     <section className="section-y bg-brand-dark2 relative overflow-hidden">
//       <div className="container-x">
//         <SectionHeading
//           eyebrow="Our Products"
//           title="Three products. One way of running your business."
//           subtitle="Sell smarter, run operations from one place, then bring your team up to speed — each product stands on its own, or works as one connected system."
//         />

//         <div className="relative mt-4">
//           <div className="flex flex-col gap-12 sm:gap-14 lg:gap-16">
//             {products.map((p, i) => (
//               <ProductRow key={p.slug} product={p} index={i} />
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }



import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiArrowRight, FiCheck } from "react-icons/fi";
import { products } from "../../data/products";
import Icon from "../ui/Icon";
import SectionHeading from "../ui/SectionHeading";

// Drop an image named after the product's slug into src/assets/products
// (e.g. crm.jpg, erp.png, crashy.jpg) and it's picked up automatically.
const productImageModules = import.meta.glob("../../assets/products/*.{jpg,jpeg,png,webp}", { eager: true });

const productImages = Object.entries(productImageModules).reduce((acc, [path, mod]) => {
  const slug = path.split("/").pop().replace(/\.(jpg|jpeg|png|webp)$/i, "").toLowerCase();
  acc[slug] = mod.default;
  return acc;
}, {});

const PHASES = [
  { phase: "Phase 01", verb: "Sell", accent: "#5AAC4C", accentSoft: "rgba(90,172,76,0.14)" },
  { phase: "Phase 02", verb: "Operate", accent: "#1990D1", accentSoft: "rgba(25,144,209,0.14)" },
  { phase: "Phase 03", verb: "Grow", accent: "#22D3EE", accentSoft: "rgba(34,211,238,0.14)" },
];

// Stock fallback photos (Unsplash License — free to use), matched per product.
// Real screenshots dropped into src/assets/products/<slug>.* still win over these.
// Reverted back to the original photo set (not the hotel/education-specific
// swap) per request — only the copy/stats below stay retargeted.
const FALLBACK_IMAGE_BY_SLUG = {
  crm: "https://images.unsplash.com/photo-1752159684779-0639174cdfac?fm=jpg&q=80&w=1200&auto=format&fit=crop", // deal handshake
  erp: "https://images.unsplash.com/photo-1758873268745-dd2cf0d677b5?fm=jpg&q=80&w=1200&auto=format&fit=crop", // team running ops together
  lms: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?fm=jpg&q=80&w=1200&auto=format&fit=crop", // open books, study
};

// Which industry each product is purpose-built for — shown as a small
// badge under the tagline so the section says plainly who each product
// is for, instead of reading as generic CRM/ERP software.
const INDUSTRY_BY_SLUG = {
  crm: "Purpose-built for hotels & hospitality teams",
  erp: "Purpose-built for schools, colleges & training institutes",
};

// Real, product-specific highlight stats shown under the feature list.
const STATS_BY_SLUG = {
  crm: [
    { value: "35%", label: "Faster booking conversions" },
    { value: "10k+", label: "Guest inquiries tracked daily" },
    { value: "0", label: "Missed guest follow-ups" },
  ],
  erp: [
    { value: "6", label: "Admissions, fees & exams — one dashboard" },
    { value: "40%", label: "Less manual paperwork" },
    { value: "Real-time", label: "Attendance & fee visibility" },
  ],
  lms: [
    { value: "90%", label: "Course completion rate" },
    { value: "5x", label: "Faster onboarding" },
    { value: "24/7", label: "Learner access" },
  ],
};

const letterContainer = { hidden: {}, show: { transition: { staggerChildren: 0.03 } } };
const letter = {
  hidden: { opacity: 0, y: 14, filter: "blur(5px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.45 } },
};
// FIX: this used to be `whileInView` (only plays once scroll/IntersectionObserver
// confirms the element is in the viewport). On first paint that check can
// land before layout settles, so the heading would sit at opacity: 0 and
// only actually show up after a refresh re-triggered the observer. Switched
// to `animate` so it always plays right on mount, no scroll/refresh needed.
function AnimatedHeading({ text, className, delay = 0 }) {
  const words = text.split(" ");
  return (
    <motion.h3
      className={className}
      variants={letterContainer}
      initial="hidden"
      animate="show"
      transition={{ delayChildren: delay }}
    >
      {words.map((w, i) => (
        <motion.span key={i} variants={letter} className="inline-block mr-[0.28em]">
          {w}
        </motion.span>
      ))}
    </motion.h3>
  );
}

const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: 0.08 } } };
const fadeUp = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const pillContentStagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.25 } },
};
const pillFadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

function ProductPill({ product, meta, index }) {
  const isEven = index % 2 === 0;
  // Prefer a real screenshot dropped into src/assets/products/<slug>.*,
  // otherwise fall back to a real stock photo matched to this product.
  const image = productImages[product.slug] || FALLBACK_IMAGE_BY_SLUG[product.slug] || FALLBACK_IMAGE_BY_SLUG.crm;

  return (
    <motion.div
      initial={{ opacity: 0, x: isEven ? -40 : 40, scale: 0.94 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.02 }}
      // Sized up: max-w-[420px] → responsive 380 / 460 / 540px so the
      // product visual reads noticeably larger, especially on desktop.
      className="relative mx-auto w-full max-w-[380px] sm:max-w-[460px] lg:max-w-[540px] aspect-[4/3] rounded-[999px] overflow-hidden shadow-2xl"
      style={{
        // side border accent, matching the reference image's colored edge
        border: `3px solid ${meta.accent}`,
        boxShadow: `0 0 0 1px ${meta.accent}25, 0 20px 45px -15px ${meta.accent}55`,
      }}
    >
      {/* Slow ambient "Ken Burns" drift on the photo itself */}
      <motion.img
        src={image}
        alt={product.title}
        loading="lazy"
        className="h-full w-full object-cover"
        initial={{ scale: 1.12 }}
        animate={{ scale: [1.12, 1.22, 1.12] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Darken bottom for legibility + colored wash tying the photo to the phase accent */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
      <div
        className="absolute inset-0 mix-blend-overlay"
        style={{ background: `linear-gradient(150deg, ${meta.accent}55, transparent 60%)` }}
      />
      <motion.div
        className="absolute inset-3 rounded-full border"
        style={{ borderColor: `${meta.accent}45` }}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.15 }}
      />

      {/* Floating icon badge — keeps a product-specific mark on top of the photo */}
      <motion.div
        initial={{ opacity: 0, scale: 0.4, rotate: -20 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 0.5, delay: 0.3, ease: "backOut" }}
        className="absolute right-8 top-8"
      >
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/25 shadow-lg backdrop-blur-md"
          style={{ background: `${meta.accent}35`, color: "#fff" }}
        >
          <Icon name={product.icon} className="text-3xl" />
        </motion.div>
      </motion.div>

      {/* Caption strip pinned to the bottom of the circle — each line animates in with its own beat */}
      <motion.div
        variants={pillContentStagger}
        initial="hidden"
        animate="show"
        className="absolute inset-x-0 bottom-8 flex flex-col items-center text-center px-10"
      >
        <motion.span
          variants={pillFadeUp}
          className="mb-2 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-widest text-white"
          style={{ backgroundColor: `${meta.accent}90` }}
        >
          {meta.verb}
        </motion.span>
        <motion.span variants={pillFadeUp} className="text-white font-bold text-2xl drop-shadow leading-tight">
          {product.title}
        </motion.span>
        <motion.span variants={pillFadeUp} className="mt-1 text-white/75 text-base font-medium drop-shadow max-w-[85%]">
          {product.tagline}
        </motion.span>
      </motion.div>
    </motion.div>
  );
}

function ProductRow({ product, index }) {
  const meta = PHASES[index % PHASES.length];
  const isEven = index % 2 === 0;
  const industry = INDUSTRY_BY_SLUG[product.slug];

  const textSide = (
    <motion.div variants={stagger} initial="hidden" animate="show" className="flex flex-col justify-center">
      <motion.span
        variants={fadeUp}
        className="mb-3 inline-flex w-fit items-center gap-2 rounded-full border px-3 py-1 text-xs font-bold uppercase tracking-widest"
        style={{ borderColor: `${meta.accent}40`, color: meta.accent, backgroundColor: meta.accentSoft }}
      >
        {meta.phase} · {meta.verb}
      </motion.span>

      <AnimatedHeading text={product.title} className="text-4xl sm:text-5xl font-extrabold text-white mb-2 leading-[1.1]" />

      <motion.p variants={fadeUp} className="text-lg sm:text-xl font-semibold mb-1" style={{ color: meta.accent }}>
        {product.tagline}
      </motion.p>

      {/* Industry focus badge — makes it explicit this CRM is built for
          hotels & hospitality, and this ERP for schools/colleges, rather
          than reading as generic, one-size-fits-all software. */}
      {industry && (
        <motion.p variants={fadeUp} className="mb-3 text-sm font-medium text-brand-gray/60">
          {industry}
        </motion.p>
      )}

      <motion.p variants={fadeUp} className="text-brand-gray/80 text-lg sm:text-xl leading-relaxed mb-4 max-w-md">
        {product.summary}
      </motion.p>

      {product.modules && product.modules.length > 0 && (
        <motion.div variants={fadeUp} className="mb-4 flex flex-wrap gap-2 max-w-md">
          {product.modules.map((m) => (
            <span
              key={m}
              className="rounded-full border px-3 py-1 text-xs font-medium"
              style={{ borderColor: `${meta.accent}35`, color: meta.accent, backgroundColor: meta.accentSoft }}
            >
              {m}
            </span>
          ))}
        </motion.div>
      )}

      <motion.ul variants={stagger} className="mb-5 space-y-2">
        {product.features.slice(0, 5).map((f) => (
          <motion.li key={f} variants={fadeUp} whileHover={{ x: 4 }} className="flex items-start gap-2.5 text-lg text-brand-gray/90">
            <FiCheck className="mt-1.5 shrink-0" style={{ color: meta.accent }} />
            {f}
          </motion.li>
        ))}
      </motion.ul>

      {STATS_BY_SLUG[product.slug] && (
        <motion.div variants={fadeUp} className="mb-5 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/10 pt-4">
          {STATS_BY_SLUG[product.slug].map((s) => (
            <div key={s.label}>
              <div className="text-2xl sm:text-3xl font-extrabold" style={{ color: meta.accent }}>
                {s.value}
              </div>
              <div className="text-sm text-brand-gray/60">{s.label}</div>
            </div>
          ))}
        </motion.div>
      )}

      <motion.div variants={fadeUp}>
        <Link
          to={`/products/${product.slug}`}
          className="group inline-flex w-fit items-center gap-2 rounded-full px-7 py-3.5 text-base font-semibold text-brand-dark transition-transform hover:-translate-y-0.5"
          style={{ background: `linear-gradient(120deg, ${meta.accent}, ${PHASES[(index + 1) % PHASES.length].accent})` }}
        >
          Learn More
          <FiArrowRight className="transition-transform group-hover:translate-x-1" />
        </Link>
      </motion.div>
    </motion.div>
  );

  const visualSide = <ProductPill product={product} meta={meta} index={index} />;

  return (
    <div className="relative grid items-center gap-8 sm:gap-8 lg:grid-cols-2 lg:gap-14">
      {isEven ? (
        <>
          {visualSide}
          {textSide}
        </>
      ) : (
        <>
          <div className="lg:order-2">{visualSide}</div>
          <div className="lg:order-1">{textSide}</div>
        </>
      )}
    </div>
  );
}

export default function ProductsPreview() {
  return (
    // Spacing tightened: the shared `section-y` utility was adding a large
    // block of top/bottom whitespace around this whole section — replaced
    // with an explicit, smaller py-12 md:py-16 so the section doesn't add
    // so much empty space above/below it on the page.
    <section className="py-12 md:py-16 bg-brand-dark2 relative overflow-hidden">
      <div className="container-x">
        <SectionHeading
          eyebrow="Our Products"
          title="Three products. One way of running your business."
          subtitle="A CRM built for hotels & hospitality, an ERP built for schools & institutes, and an LMS to bring your team up to speed — each stands on its own, or works as one connected system."
        />

        {/* Row-to-row gap reduced (gap-12/14/16 → gap-10/12/14) to close up
            the excess vertical space between products down the page. */}
        <div className="relative mt-3">
          <div className="flex flex-col gap-10 sm:gap-12 lg:gap-14">
            {products.map((p, i) => (
              <ProductRow key={p.slug} product={p} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}