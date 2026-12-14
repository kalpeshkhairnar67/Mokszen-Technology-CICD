// import { useState } from "react";
// import { Link } from "react-router-dom";
// import { motion, AnimatePresence } from "framer-motion";
// import {
//   FiArrowRight, FiArrowUpRight, FiLayers, FiCheckCircle, FiCheck, FiUsers,
//   FiZap, FiShield, FiClock, FiUser, FiChevronDown,
// } from "react-icons/fi";
// import Icon from "../components/ui/Icon";
// import ContactCTA from "../components/home/ContactCTA";
// import { products } from "../data/products";

// // Force Times New Roman everywhere on this page, overriding any Tailwind
// // font-family utility classes that might be applied elsewhere in the app.
// const TIMES_FONT = { fontFamily: '"Times New Roman", Times, serif' };

// const fadeUp = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } } };
// const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };
// const cardIn = { hidden: { opacity: 0, y: 28, scale: 0.96 }, show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: "easeOut" } } };
// const gridStagger = { hidden: {}, show: { transition: { staggerChildren: 0.07 } } };

// // Rotating pair of accent colors per card so the grid doesn't feel monotone.
// const ACCENTS = [
//   { from: "#5AAC4C", to: "#1990D1" },
//   { from: "#1990D1", to: "#22D3EE" },
//   { from: "#22D3EE", to: "#5AAC4C" },
// ];
// const getAccent = (i) => ACCENTS[i % ACCENTS.length];

// // Real, on-topic photos per product (Unsplash License — free to use).
// // Reused from the CRM/ERP/LMS hero + section backdrops elsewhere in the app,
// // so the whole product line stays visually consistent.
// const HERO_IMAGE_BY_SLUG = {
//   crm: "https://images.unsplash.com/photo-1752159684779-0639174cdfac?fm=jpg&q=90&w=2000&auto=format&fit=crop",
//   erp: "https://images.unsplash.com/photo-1758873268745-dd2cf0d677b5?fm=jpg&q=90&w=2000&auto=format&fit=crop",
//   lms: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?fm=jpg&q=90&w=2000&auto=format&fit=crop",
// };
// const CARD_IMAGE_BY_SLUG = {
//   crm: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=90",
//   erp: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=90",
//   lms: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=90",
// };
// const PROCESS_BG = "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=2200&q=90";

// const trustStats = [
//   { icon: FiLayers, value: `${products.length}`, label: "Integrated products" },
//   { icon: FiShield, value: "99.9%", label: "Average uptime SLA" },
//   { icon: FiZap, value: "2–3 wks", label: "Typical rollout time" },
//   { icon: FiUsers, value: "40+", label: "Teams running on them" },
// ];

// const CAPABILITY_ROWS = [
//   { label: "Real-time dashboards", crm: true, erp: true, lms: true },
//   { label: "Mobile app access", crm: true, erp: true, lms: true },
//   { label: "Role-based permissions", crm: true, erp: true, lms: false },
//   { label: "Automated workflows", crm: true, erp: true, lms: true },
//   { label: "Certification / compliance tracking", crm: false, erp: false, lms: true },
//   { label: "Multi-branch support", crm: false, erp: true, lms: false },
// ];

// const STEPS = [
//   { title: "Discovery call", desc: "We map your current workflow against the product's modules and flag any gaps before touching a single setting." },
//   { title: "Configure & migrate", desc: "Your data, roles, and permissions are set up for you — nobody starts from a blank slate." },
//   { title: "Go live", desc: "Your team starts working in the product with hands-on support through the entire first sprint." },
// ];

// const TESTIMONIALS = [
//   { slug: "crm", quote: "Our pipeline finally lives in one place. Follow-ups stopped falling through the cracks in the first week.", role: "Head of Sales, distribution company" },
//   { slug: "erp", quote: "Reconciling finance and inventory used to take our team two full days a month. Now it's a live dashboard.", role: "Operations Lead, mid-market manufacturer" },
//   { slug: "lms", quote: "Completion rates on mandatory training went from something we chased to something that just happens.", role: "L&D Manager, services company" },
// ];

// const FAQS = [
//   { q: "Do we need to migrate all our data before going live?", a: "No — most teams start with what matters for day one and migrate the rest in the background during the first sprint." },
//   { q: "Can modules be changed after rollout?", a: "Yes. Modules can be reconfigured, added, or turned off at any point — nothing is locked in during initial setup." },
//   { q: "What support is included?", a: "Every plan includes hands-on onboarding for the first sprint, plus ongoing access to our support team." },
//   { q: "Do the three products work together, or only alone?", a: "Both. Each stands on its own, and they share a login and data layer when run together." },
// ];

// // Subtle pulsing label used next to section headings — a soft glow/scale
// // loop so eyebrow text feels alive without being distracting.
// function PulseLabel({ children, className = "", color }) {
//   return (
//     <motion.span
//       className={className}
//       style={color ? { color } : undefined}
//       animate={{ opacity: [0.7, 1, 0.7], scale: [1, 1.03, 1] }}
//       transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
//     >
//       {children}
//     </motion.span>
//   );
// }

// // Animated glow-border wrapper: cycles a soft box-shadow / border-color
// // between the two accent stops so cards feel alive without stealing focus.
// function GlowBorder({ accent, className = "", children, style = {}, radius = "1rem" }) {
//   return (
//     <motion.div
//       className={className}
//       style={{ borderRadius: radius, ...style }}
//       animate={{
//         boxShadow: [
//           `0 0 0 1px ${accent.from}40, 0 0 22px -8px ${accent.from}55`,
//           `0 0 0 1px ${accent.to}40, 0 0 22px -8px ${accent.to}55`,
//           `0 0 0 1px ${accent.from}40, 0 0 22px -8px ${accent.from}55`,
//         ],
//       }}
//       transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
//     >
//       {children}
//     </motion.div>
//   );
// }

// // ---------- HERO with background image ----------
// function ProductsHero() {
//   return (
//     <section className="relative overflow-hidden bg-brand-dark">
//       <div className="absolute inset-0">
//         <motion.img
//           src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=2400&q=90"
//           alt=""
//           aria-hidden="true"
//           loading="eager"
//           decoding="async"
//           className="h-full w-full object-cover bg-brand-dark2"
//           initial={{ scale: 1.1 }}
//           animate={{ scale: [1.1, 1.18, 1.1] }}
//           transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
//         />
//         <div className="absolute inset-0 bg-gradient-to-b from-brand-dark/55 via-brand-dark/90 to-brand-dark" />
//         <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_20%,rgba(90,172,76,0.18),transparent_45%),radial-gradient(ellipse_at_80%_60%,rgba(25,144,209,0.18),transparent_50%)]" />
//       </div>

//       <div className="container-x relative pt-28 pb-10 sm:pt-24 sm:pb-14">
//         <motion.div variants={stagger} initial="hidden" animate="show">
//           {/* "Our Products" badge — now green (border + text) instead of gray */}
//           <motion.span
//             variants={fadeUp}
//             className="mb-4 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold uppercase tracking-widest relative z-10"
//             style={{ borderColor: "#5AAC4C55", backgroundColor: "#5AAC4C1A", color: "#5AAC4C" }}
//           >
//             <span className="h-1.5 w-1.5 rounded-full bg-[#5AAC4C] animate-pulse" />
//             Our Products
//           </motion.span>
//           <motion.h1 variants={fadeUp} className="max-w-3xl text-3xl sm:text-4xl md:text-5xl font-extrabold leading-[1.1] text-white mb-5">
//             Ready-to-deploy platforms for real operations
//           </motion.h1>
//           <motion.p variants={fadeUp} className="max-w-2xl text-lg leading-relaxed text-brand-gray/75 mb-6">
//             No two operations run the same way, so no two rollouts should either. Every
//             product ships with core modules pre-built, and can be customized to match
//             your exact workflow.
//           </motion.p>
//           <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
//             <a href="#lineup" className="btn-primary inline-flex items-center gap-2 text-base">
//               See the full lineup <FiArrowRight />
//             </a>
//             <Link to="/contact" className="btn-outline inline-flex items-center gap-2 text-base">
//               Talk to us
//             </Link>
//           </motion.div>
//         </motion.div>
//       </div>
//     </section>
//   );
// }

// // ---------- TRUST STATS ----------
// function TrustStats() {
//   return (
//     <section className="bg-brand-dark pt-2 pb-6">
//       <div className="container-x">
//         <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }} className="grid grid-cols-2 gap-3 sm:grid-cols-4 items-stretch">
//           {trustStats.map((s, i) => (
//             <motion.div key={s.label} variants={fadeUp}>
//               <GlowBorder accent={getAccent(i)} className="h-full rounded-xl border border-white/8 bg-white/[0.03] p-5 text-center flex flex-col items-center justify-center">
//                 <s.icon className="mx-auto mb-2 text-brand-green" size={20} />
//                 <div className="text-3xl font-extrabold text-white">{s.value}</div>
//                 <div className="mt-1 text-sm uppercase tracking-wide text-brand-gray/60">{s.label}</div>
//               </GlowBorder>
//             </motion.div>
//           ))}
//         </motion.div>
//       </div>
//     </section>
//   );
// }

// // ---------- PRODUCT GRID ----------
// function ProductGrid() {
//   return (
//     <section id="lineup" className="py-12 sm:py-16 bg-brand-dark relative overflow-hidden">
//       <div className="pointer-events-none absolute top-0 left-1/4 h-96 w-96 rounded-full bg-brand-blue/10 blur-[120px]" />
//       <div className="pointer-events-none absolute bottom-0 right-1/4 h-96 w-96 rounded-full bg-brand-green/10 blur-[120px]" />

//       <div className="container-x relative mb-6">
//         <h2 className="text-2xl font-bold text-white md:text-3xl">The full lineup</h2>
//       </div>

//       <motion.div variants={gridStagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.1 }} className="container-x relative grid sm:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
//         {products.map((p, i) => {
//           const accent = getAccent(i);
//           const img = CARD_IMAGE_BY_SLUG[p.slug];
//           return (
//             <motion.div key={p.slug} variants={cardIn}>
//               <GlowBorder accent={accent} className="h-full">
//                 <motion.div
//                   whileHover={{ y: -8 }}
//                   transition={{ duration: 0.3, ease: "easeOut" }}
//                   className="group h-full rounded-2xl border border-white/8 bg-white/[0.03] overflow-hidden flex flex-col transition-all duration-300 hover:border-white/20"
//                 >
//                   <Link to={`/products/${p.slug}`} className="flex h-full flex-col">
//                     <div className="relative h-40 overflow-hidden">
//                       <img src={img} alt={p.title} loading="lazy" decoding="async" className="h-full w-full object-cover bg-brand-dark2 transition-transform duration-500 group-hover:scale-105" />
//                       <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/20 to-transparent" />
//                       <div
//                         className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-black/40 text-lg backdrop-blur-sm"
//                         style={{ color: accent.from }}
//                       >
//                         <Icon name={p.icon} />
//                       </div>
//                     </div>

//                     <div className="p-6 flex flex-col flex-1">
//                       <h3 className="text-white font-bold text-xl mb-1.5">{p.title}</h3>
//                       <p className="text-base font-semibold mb-2.5" style={{ color: accent.from }}>{p.tagline}</p>
//                       <p className="text-brand-gray/70 text-lg mb-3 flex-1">{p.summary}</p>

//                       <div className="mb-3 flex items-center gap-4 text-xs text-brand-gray/50">
//                         <span className="flex items-center gap-1.5"><FiLayers size={13} /> {p.modules.length} modules</span>
//                         <span className="flex items-center gap-1.5"><FiCheckCircle size={13} /> {p.features.length} features</span>
//                       </div>

//                       <div className="mb-5 flex flex-wrap gap-1.5">
//                         {p.modules.slice(0, 3).map((m) => (
//                           <span key={m} className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-xs text-brand-gray/60">{m}</span>
//                         ))}
//                         {p.modules.length > 3 && (
//                           <span className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-xs text-brand-gray/40">+{p.modules.length - 3} more</span>
//                         )}
//                       </div>

//                       <span className="inline-flex items-center gap-1.5 text-lg font-semibold text-white">
//                         Explore Product
//                         <FiArrowUpRight className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
//                       </span>
//                     </div>
//                   </Link>
//                 </motion.div>
//               </GlowBorder>
//             </motion.div>
//           );
//         })}
//       </motion.div>
//     </section>
//   );
// }

// // ---------- SPOTLIGHT — alternating image/text rows ----------
// function Spotlight() {
//   return (
//     <section className="py-12 sm:py-16 bg-brand-dark2">
//       <div className="container-x">
//         <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.6 }} className="mb-8 max-w-2xl">
//           <h2 className="text-2xl font-bold text-white md:text-3xl mb-3">A closer look</h2>
//           <p className="text-brand-gray/65 text-xl leading-relaxed">
//             A quick tour of what's actually inside each platform, beyond the summary card.
//           </p>
//         </motion.div>

//         <div className="space-y-10">
//           {products.map((p, i) => {
//             const accent = getAccent(i);
//             const reversed = i % 2 === 1;
//             const img = HERO_IMAGE_BY_SLUG[p.slug];
//             return (
//               <motion.div
//                 key={p.slug}
//                 id={p.slug}
//                 initial={{ opacity: 0, y: 24 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true, amount: 0.3 }}
//                 transition={{ duration: 0.5, ease: "easeOut" }}
//                 className={`grid gap-8 lg:grid-cols-2 lg:items-center scroll-mt-24 ${reversed ? "lg:[&>*:first-child]:order-2" : ""}`}
//               >
//                 <GlowBorder accent={accent} className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/10">
//                   <img src={img} alt={p.title} loading="lazy" decoding="async" className="h-full w-full object-cover bg-brand-dark2" />
//                   <div className="absolute inset-0" style={{ background: `linear-gradient(150deg, ${accent.from}33, transparent 60%)` }} />
//                   <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full border border-white/15 bg-black/40 px-3 py-1.5 backdrop-blur-sm">
//                     <Icon name={p.icon} style={{ color: accent.from }} />
//                     <span className="text-sm font-semibold text-white">{p.title}</span>
//                   </div>
//                 </GlowBorder>

//                 <div>
//                   <p className="mb-2 text-base font-bold uppercase tracking-widest" style={{ color: accent.from }}>{p.tagline}</p>
//                   <h3 className="mb-3 text-2xl font-bold text-white">{p.title}</h3>
//                   <p className="mb-4 text-brand-gray/75 text-xl leading-relaxed">{p.summary}</p>

//                   <ul className="mb-5 space-y-2.5">
//                     {p.benefits.slice(0, 4).map((b) => (
//                       <li key={b} className="flex items-start gap-2.5 text-lg text-brand-gray/90">
//                         <FiCheckCircle className="mt-0.5 shrink-0 text-brand-green" size={16} /> {b}
//                       </li>
//                     ))}
//                   </ul>

//                   <Link to={`/products/${p.slug}`} className="inline-flex items-center gap-1.5 text-lg font-semibold text-white hover:text-brand-green transition-colors">
//                     See full breakdown <FiArrowRight />
//                   </Link>
//                 </div>
//               </motion.div>
//             );
//           })}
//         </div>
//       </div>
//     </section>
//   );
// }

// // ---------- CAPABILITY COMPARISON ----------
// // Desktop/tablet: real table. Mobile (<sm): stacked cards, one per capability,
// // so nothing gets pushed off-screen or requires horizontal scrolling to see.
// function CapabilityTable() {
//   return (
//     <section className="py-12 sm:py-16 bg-brand-dark">
//       <div className="container-x max-w-5xl">
//         <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }} className="mb-6 max-w-xl">
//           <PulseLabel className="text-base font-mono uppercase tracking-widest text-brand-blue">Side by side</PulseLabel>
//           <h2 className="text-2xl sm:text-3xl font-bold mt-2 text-white">What each product covers</h2>
//           <p className="mt-3 text-xl text-brand-gray/70">
//             Where capabilities overlap, and where each product does its own specialized job.
//           </p>
//         </motion.div>

//         {/* Mobile: stacked cards (visible below sm, hidden at sm and up) */}
//         <motion.div variants={gridStagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} className="sm:hidden space-y-3">
//           {CAPABILITY_ROWS.map((row) => (
//             <motion.div key={row.label} variants={fadeUp}>
//               <GlowBorder accent={ACCENTS[0]} className="rounded-xl border border-white/8 bg-white/[0.03] p-4">
//                 <div className="font-semibold text-white text-base mb-3">{row.label}</div>
//                 <div className="grid grid-cols-3 gap-2 text-center">
//                   {["crm", "erp", "lms"].map((key, i) => {
//                     const p = products.find((x) => x.slug === key);
//                     return (
//                       <div key={key} className="rounded-lg border border-white/8 bg-white/[0.02] py-2">
//                         <div className="text-xs mb-1" style={{ color: getAccent(i).from }}>
//                           {p?.title.split(" ").slice(-1)}
//                         </div>
//                         {row[key] ? (
//                           <FiCheck className="inline text-brand-green" size={18} />
//                         ) : (
//                           <span className="text-brand-gray/30">—</span>
//                         )}
//                       </div>
//                     );
//                   })}
//                 </div>
//               </GlowBorder>
//             </motion.div>
//           ))}
//         </motion.div>

//         {/* Tablet/desktop: real table (hidden below sm) */}
//         <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} className="hidden sm:block">
//           <GlowBorder accent={ACCENTS[0]} className="overflow-x-auto rounded-2xl border border-white/8">
//             <table className="w-full text-lg min-w-[520px]">
//               <thead>
//                 <tr className="bg-white/[0.03]">
//                   <th className="text-left px-6 py-4 font-semibold text-white">Capability</th>
//                   {products.map((p, i) => (
//                     <th key={p.slug} className="px-4 py-4 font-semibold text-center" style={{ color: getAccent(i).from }}>{p.title.split(" ").slice(-1)}</th>
//                   ))}
//                 </tr>
//               </thead>
//               <tbody>
//                 {CAPABILITY_ROWS.map((row, i) => (
//                   <tr key={row.label} className={`border-t border-white/8 ${i % 2 === 0 ? "" : "bg-white/[0.015]"}`}>
//                     <td className="px-6 py-4 text-brand-gray/70">{row.label}</td>
//                     {["crm", "erp", "lms"].map((key) => (
//                       <td key={key} className="px-4 py-4 text-center">
//                         {row[key] ? <FiCheck className="inline text-brand-green" size={18} /> : <span className="text-brand-gray/30">—</span>}
//                       </td>
//                     ))}
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </GlowBorder>
//         </motion.div>
//       </div>
//     </section>
//   );
// }

// // ---------- PROCESS / ROLLOUT ----------
// function Process() {
//   return (
//     <section className="py-12 sm:py-16 bg-brand-dark relative overflow-hidden">
//       <img src={PROCESS_BG} alt="" aria-hidden="true" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover opacity-[0.12] bg-brand-dark2" />
//       <div className="absolute inset-0 bg-gradient-to-b from-brand-dark via-brand-dark/95 to-brand-dark" />
//       <div className="container-x relative max-w-5xl">
//         <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }} className="mb-8 max-w-xl">
//           <PulseLabel className="text-base font-mono uppercase tracking-widest" color="#22D3EE">Rollout</PulseLabel>
//           <h2 className="text-2xl sm:text-3xl font-bold mt-2 text-white">How teams go live</h2>
//         </motion.div>

//         <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} className="grid sm:grid-cols-3 gap-6 items-stretch">
//           {STEPS.map((s, i) => (
//             <motion.div key={s.title} variants={fadeUp} className="h-full">
//               <GlowBorder accent={getAccent(i)} className="h-full rounded-2xl border border-white/8 bg-white/[0.03] p-6 flex flex-col">
//                 <div className="h-9 w-9 rounded-full border border-white/15 flex items-center justify-center text-sm font-bold mb-4 text-white">{i + 1}</div>
//                 <h3 className="font-bold text-xl mb-2 text-white">{s.title}</h3>
//                 <p className="text-lg leading-relaxed text-brand-gray/70">{s.desc}</p>
//               </GlowBorder>
//             </motion.div>
//           ))}
//         </motion.div>
//       </div>
//     </section>
//   );
// }

// // ---------- TESTIMONIALS ----------
// function Testimonials() {
//   return (
//     <section className="py-12 sm:py-16 bg-brand-dark2">
//       <div className="container-x">
//         <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }} className="mb-8 max-w-xl">
//           <PulseLabel className="text-base font-mono uppercase tracking-widest text-brand-green">From teams running live</PulseLabel>
//           <h2 className="text-2xl sm:text-3xl font-bold mt-2 text-white">What changed after rollout</h2>
//         </motion.div>

//         <motion.div variants={gridStagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} className="grid sm:grid-cols-3 gap-5 items-stretch">
//           {TESTIMONIALS.map((t, i) => {
//             const p = products.find((x) => x.slug === t.slug);
//             const accent = getAccent(i);
//             return (
//               <motion.div key={t.slug} variants={fadeUp} className="h-full">
//                 <GlowBorder accent={accent} className="rounded-2xl border border-white/8 bg-white/[0.03] p-6 flex flex-col h-full">
//                   <p className="text-lg leading-relaxed mb-5 flex-1 text-brand-gray/90">“{t.quote}”</p>
//                   <div className="flex items-center gap-3 border-t border-white/8 pt-4">
//                     <div className="flex h-9 w-9 items-center justify-center rounded-full" style={{ backgroundColor: `${accent.from}22`, color: accent.from }}>
//                       <FiUser />
//                     </div>
//                     <div>
//                       <div className="text-base font-semibold text-white">{p?.title}</div>
//                       <div className="text-sm text-brand-gray/50">{t.role}</div>
//                     </div>
//                   </div>
//                 </GlowBorder>
//               </motion.div>
//             );
//           })}
//         </motion.div>
//       </div>
//     </section>
//   );
// }

// // ---------- FAQ ----------
// function FaqItem({ item, isOpen, onToggle }) {
//   return (
//     <div className="border-b border-white/8">
//       <button onClick={onToggle} className="flex w-full items-center justify-between gap-4 py-4 text-left">
//         <span className="text-lg font-semibold text-white">{item.q}</span>
//         <motion.span animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.25 }} className="shrink-0 text-brand-gray/60">
//           <FiChevronDown size={18} />
//         </motion.span>
//       </button>
//       <AnimatePresence initial={false}>
//         {isOpen && (
//           <motion.div
//             initial={{ height: 0, opacity: 0 }}
//             animate={{ height: "auto", opacity: 1 }}
//             exit={{ height: 0, opacity: 0 }}
//             transition={{ duration: 0.25, ease: "easeInOut" }}
//             className="overflow-hidden"
//           >
//             <p className="pb-4 text-lg leading-relaxed text-brand-gray/70">{item.a}</p>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// }

// function Faq() {
//   const [open, setOpen] = useState(0);
//   return (
//     <section className="py-12 sm:py-16 bg-brand-dark">
//       <div className="container-x max-w-3xl">
//         <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }} className="mb-6">
//           <PulseLabel className="text-base font-mono uppercase tracking-widest text-brand-blue">FAQ</PulseLabel>
//           <h2 className="text-2xl sm:text-3xl font-bold mt-2 text-white">Frequently asked questions</h2>
//         </motion.div>
//         <div>
//           {FAQS.map((item, i) => (
//             <FaqItem key={item.q} item={item} isOpen={open === i} onToggle={() => setOpen(open === i ? -1 : i)} />
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

// export default function Products() {
//   return (
//     <div style={TIMES_FONT} className="font-serif">
//       <style>{`
//         * { scrollbar-width: thin; scrollbar-color: rgba(255,255,255,0.18) transparent; }
//         ::-webkit-scrollbar { width: 8px; height: 8px; }
//         ::-webkit-scrollbar-track { background: transparent; }
//         ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.18); border-radius: 9999px; }
//         ::-webkit-scrollbar-thumb:hover { background: rgba(255,255,255,0.3); }
//         @media (max-width: 768px) {
//           * { scrollbar-width: thin; }
//           ::-webkit-scrollbar { width: 3px; height: 3px; }
//           ::-webkit-scrollbar-thumb { border-radius: 9999px; }
//         }
//       `}</style>
//       <ProductsHero />
//       <TrustStats />
//       <ProductGrid />
//       <Spotlight />
//       <CapabilityTable />
//       <Process />
//       <Testimonials />
//       <Faq />

//       <section className="bg-brand-dark py-10 text-center">
//         <div className="container-x">
//           <Link to="/contact" className="btn-outline inline-flex items-center gap-2 text-base">
//             Don't see what you need? Let's talk <FiArrowRight />
//           </Link>
//         </div>
//       </section>

//       <ContactCTA />
//     </div>
//   );
// }




import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiArrowRight, FiArrowUpRight, FiLayers, FiCheckCircle, FiCheck, FiUsers,
  FiZap, FiShield, FiClock, FiUser, FiChevronDown,
} from "react-icons/fi";
import Icon from "../components/ui/Icon";
import ContactCTA from "../components/home/ContactCTA";
import { products } from "../data/products";

// Force Times New Roman everywhere on this page, overriding any Tailwind
// font-family utility classes that might be applied elsewhere in the app.
const TIMES_FONT = { fontFamily: '"Times New Roman", Times, serif' };

const fadeUp = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } } };
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };
const cardIn = { hidden: { opacity: 0, y: 28, scale: 0.96 }, show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: "easeOut" } } };
const gridStagger = { hidden: {}, show: { transition: { staggerChildren: 0.07 } } };

// Rotating pair of accent colors per card so the grid doesn't feel monotone.
const ACCENTS = [
  { from: "#5AAC4C", to: "#1990D1" },
  { from: "#1990D1", to: "#22D3EE" },
  { from: "#22D3EE", to: "#5AAC4C" },
];
const getAccent = (i) => ACCENTS[i % ACCENTS.length];

// Real, on-topic photos per product (Unsplash License — free to use).
// Reused from the CRM/ERP/LMS hero + section backdrops elsewhere in the app,
// so the whole product line stays visually consistent.
const HERO_IMAGE_BY_SLUG = {
  crm: "https://images.unsplash.com/photo-1752159684779-0639174cdfac?fm=jpg&q=90&w=2000&auto=format&fit=crop",
  erp: "https://images.unsplash.com/photo-1758873268745-dd2cf0d677b5?fm=jpg&q=90&w=2000&auto=format&fit=crop",
  lms: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?fm=jpg&q=90&w=2000&auto=format&fit=crop",
};
const CARD_IMAGE_BY_SLUG = {
  crm: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=90",
  erp: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=90",
  lms: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=90",
};
const PROCESS_BG = "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=2200&q=90";

const trustStats = [
  { icon: FiLayers, value: `${products.length}`, label: "Integrated products" },
  { icon: FiShield, value: "99.9%", label: "Average uptime SLA" },
  { icon: FiZap, value: "2–3 wks", label: "Typical rollout time" },
  { icon: FiUsers, value: "40+", label: "Teams running on them" },
];

const CAPABILITY_ROWS = [
  { label: "Real-time dashboards", crm: true, erp: true, lms: true },
  { label: "Mobile app access", crm: true, erp: true, lms: true },
  { label: "Role-based permissions", crm: true, erp: true, lms: false },
  { label: "Automated workflows", crm: true, erp: true, lms: true },
  { label: "Certification / compliance tracking", crm: false, erp: false, lms: true },
  { label: "Multi-branch support", crm: false, erp: true, lms: false },
];

const STEPS = [
  { title: "Discovery call", desc: "We map your current workflow against the product's modules and flag any gaps before touching a single setting." },
  { title: "Configure & migrate", desc: "Your data, roles, and permissions are set up for you — nobody starts from a blank slate." },
  { title: "Go live", desc: "Your team starts working in the product with hands-on support through the entire first sprint." },
];

const TESTIMONIALS = [
  { slug: "crm", quote: "Our pipeline finally lives in one place. Follow-ups stopped falling through the cracks in the first week.", role: "Head of Sales, distribution company" },
  { slug: "erp", quote: "Reconciling finance and inventory used to take our team two full days a month. Now it's a live dashboard.", role: "Operations Lead, mid-market manufacturer" },
  { slug: "lms", quote: "Completion rates on mandatory training went from something we chased to something that just happens.", role: "L&D Manager, services company" },
];

const FAQS = [
  { q: "Do we need to migrate all our data before going live?", a: "No — most teams start with what matters for day one and migrate the rest in the background during the first sprint." },
  { q: "Can modules be changed after rollout?", a: "Yes. Modules can be reconfigured, added, or turned off at any point — nothing is locked in during initial setup." },
  { q: "What support is included?", a: "Every plan includes hands-on onboarding for the first sprint, plus ongoing access to our support team." },
  { q: "Do the three products work together, or only alone?", a: "Both. Each stands on its own, and they share a login and data layer when run together." },
];

// Subtle pulsing label used next to section headings — a soft glow/scale
// loop so eyebrow text feels alive without being distracting.
function PulseLabel({ children, className = "", color }) {
  return (
    <motion.span
      className={className}
      style={color ? { color } : undefined}
      animate={{ opacity: [0.7, 1, 0.7], scale: [1, 1.03, 1] }}
      transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
    >
      {children}
    </motion.span>
  );
}

// Animated glow-border wrapper: cycles a soft box-shadow / border-color
// between the two accent stops so cards feel alive without stealing focus.
function GlowBorder({ accent, className = "", children, style = {}, radius = "1rem" }) {
  return (
    <motion.div
      className={className}
      style={{ borderRadius: radius, ...style }}
      animate={{
        boxShadow: [
          `0 0 0 1px ${accent.from}40, 0 0 22px -8px ${accent.from}55`,
          `0 0 0 1px ${accent.to}40, 0 0 22px -8px ${accent.to}55`,
          `0 0 0 1px ${accent.from}40, 0 0 22px -8px ${accent.from}55`,
        ],
      }}
      transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
    >
      {children}
    </motion.div>
  );
}

// ---------- HERO with background image ----------
function ProductsHero() {
  return (
    <section className="relative overflow-hidden bg-brand-dark">
      <div className="absolute inset-0">
        <motion.img
          src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=2400&q=90"
          alt=""
          aria-hidden="true"
          loading="eager"
          decoding="async"
          className="h-full w-full object-cover bg-brand-dark2"
          initial={{ scale: 1.1 }}
          animate={{ scale: [1.1, 1.18, 1.1] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-dark/55 via-brand-dark/90 to-brand-dark" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_20%,rgba(90,172,76,0.18),transparent_45%),radial-gradient(ellipse_at_80%_60%,rgba(25,144,209,0.18),transparent_50%)]" />
      </div>

      <div className="container-x relative pt-24 pb-6 sm:pt-20 sm:pb-8">
        <motion.div variants={stagger} initial="hidden" animate="show">
          {/* "Our Products" badge — now green (border + text) instead of gray */}
          <motion.span
            variants={fadeUp}
            className="mb-3 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold uppercase tracking-widest relative z-10"
            style={{ borderColor: "#5AAC4C55", backgroundColor: "#5AAC4C1A", color: "#5AAC4C" }}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#5AAC4C] animate-pulse" />
            Our Products
          </motion.span>
          <motion.h1 variants={fadeUp} className="max-w-3xl text-3xl sm:text-4xl md:text-5xl font-extrabold leading-[1.1] text-white mb-3">
            Ready-to-deploy platforms for real operations
          </motion.h1>
          <motion.p variants={fadeUp} className="max-w-2xl text-lg leading-relaxed text-brand-gray/75 mb-4">
            No two operations run the same way, so no two rollouts should either. Every
            product ships with core modules pre-built, and can be customized to match
            your exact workflow.
          </motion.p>
          <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
            <a href="#lineup" className="btn-primary inline-flex items-center gap-2 text-base">
              See the full lineup <FiArrowRight />
            </a>
            <Link to="/contact" className="btn-outline inline-flex items-center gap-2 text-base">
              Talk to us
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

// ---------- TRUST STATS ----------
function TrustStats() {
  return (
    <section className="bg-brand-dark pt-0 pb-4">
      <div className="container-x">
        <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }} className="grid grid-cols-2 gap-3 sm:grid-cols-4 items-stretch">
          {trustStats.map((s, i) => (
            <motion.div key={s.label} variants={fadeUp}>
              <GlowBorder accent={getAccent(i)} className="h-full rounded-xl border border-white/8 bg-white/[0.03] p-5 text-center flex flex-col items-center justify-center">
                <s.icon className="mx-auto mb-2 text-brand-green" size={20} />
                <div className="text-3xl font-extrabold text-white">{s.value}</div>
                <div className="mt-1 text-sm uppercase tracking-wide text-brand-gray/60">{s.label}</div>
              </GlowBorder>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// ---------- PRODUCT GRID ----------
function ProductGrid() {
  return (
    <section id="lineup" className="py-8 sm:py-10 bg-brand-dark relative overflow-hidden">
      <div className="pointer-events-none absolute top-0 left-1/4 h-96 w-96 rounded-full bg-brand-blue/10 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 right-1/4 h-96 w-96 rounded-full bg-brand-green/10 blur-[120px]" />

      <div className="container-x relative mb-4">
        <h2 className="text-2xl font-bold text-white md:text-3xl">The full lineup</h2>
      </div>

      <motion.div variants={gridStagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.1 }} className="container-x relative grid sm:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
        {products.map((p, i) => {
          const accent = getAccent(i);
          const img = CARD_IMAGE_BY_SLUG[p.slug];
          return (
            <motion.div key={p.slug} variants={cardIn}>
              <GlowBorder accent={accent} className="h-full">
                <motion.div
                  whileHover={{ y: -8 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="group h-full rounded-2xl border border-white/8 bg-white/[0.03] overflow-hidden flex flex-col transition-all duration-300 hover:border-white/20"
                >
                  <Link to={`/products/${p.slug}`} className="flex h-full flex-col">
                    <div className="relative h-40 overflow-hidden">
                      <img src={img} alt={p.title} loading="lazy" decoding="async" className="h-full w-full object-cover bg-brand-dark2 transition-transform duration-500 group-hover:scale-105" />
                      <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/20 to-transparent" />
                      <div
                        className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-black/40 text-lg backdrop-blur-sm"
                        style={{ color: accent.from }}
                      >
                        <Icon name={p.icon} />
                      </div>
                    </div>

                    <div className="p-6 flex flex-col flex-1">
                      <h3 className="text-white font-bold text-xl mb-1.5">{p.title}</h3>
                      <p className="text-base font-semibold mb-2.5" style={{ color: accent.from }}>{p.tagline}</p>
                      <p className="text-brand-gray/70 text-lg mb-3 flex-1">{p.summary}</p>

                      <div className="mb-3 flex items-center gap-4 text-xs text-brand-gray/50">
                        <span className="flex items-center gap-1.5"><FiLayers size={13} /> {p.modules.length} modules</span>
                        <span className="flex items-center gap-1.5"><FiCheckCircle size={13} /> {p.features.length} features</span>
                      </div>

                      <div className="mb-5 flex flex-wrap gap-1.5">
                        {p.modules.slice(0, 3).map((m) => (
                          <span key={m} className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-xs text-brand-gray/60">{m}</span>
                        ))}
                        {p.modules.length > 3 && (
                          <span className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-xs text-brand-gray/40">+{p.modules.length - 3} more</span>
                        )}
                      </div>

                      <span className="inline-flex items-center gap-1.5 text-lg font-semibold text-white">
                        Explore Product
                        <FiArrowUpRight className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                      </span>
                    </div>
                  </Link>
                </motion.div>
              </GlowBorder>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}

// ---------- SPOTLIGHT — alternating image/text rows ----------
function Spotlight() {
  return (
    <section className="py-8 sm:py-10 bg-brand-dark2">
      <div className="container-x">
        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.6 }} className="mb-6 max-w-2xl">
          <h2 className="text-2xl font-bold text-white md:text-3xl mb-2">A closer look</h2>
          <p className="text-brand-gray/65 text-xl leading-relaxed">
            A quick tour of what's actually inside each platform, beyond the summary card.
          </p>
        </motion.div>

        <div className="space-y-6">
          {products.map((p, i) => {
            const accent = getAccent(i);
            const reversed = i % 2 === 1;
            const img = HERO_IMAGE_BY_SLUG[p.slug];
            return (
              <motion.div
                key={p.slug}
                id={p.slug}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className={`grid gap-8 lg:grid-cols-2 lg:items-center scroll-mt-24 ${reversed ? "lg:[&>*:first-child]:order-2" : ""}`}
              >
                <GlowBorder accent={accent} className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/10">
                  <img src={img} alt={p.title} loading="lazy" decoding="async" className="h-full w-full object-cover bg-brand-dark2" />
                  <div className="absolute inset-0" style={{ background: `linear-gradient(150deg, ${accent.from}33, transparent 60%)` }} />
                  <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full border border-white/15 bg-black/40 px-3 py-1.5 backdrop-blur-sm">
                    <Icon name={p.icon} style={{ color: accent.from }} />
                    <span className="text-sm font-semibold text-white">{p.title}</span>
                  </div>
                </GlowBorder>

                <div>
                  <p className="mb-2 text-base font-bold uppercase tracking-widest" style={{ color: accent.from }}>{p.tagline}</p>
                  <h3 className="mb-3 text-2xl font-bold text-white">{p.title}</h3>
                  <p className="mb-4 text-brand-gray/75 text-xl leading-relaxed">{p.summary}</p>

                  <ul className="mb-5 space-y-2.5">
                    {p.benefits.slice(0, 4).map((b) => (
                      <li key={b} className="flex items-start gap-2.5 text-lg text-brand-gray/90">
                        <FiCheckCircle className="mt-0.5 shrink-0 text-brand-green" size={16} /> {b}
                      </li>
                    ))}
                  </ul>

                  <Link to={`/products/${p.slug}`} className="inline-flex items-center gap-1.5 text-lg font-semibold text-white hover:text-brand-green transition-colors">
                    See full breakdown <FiArrowRight />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ---------- CAPABILITY COMPARISON ----------
// Desktop/tablet: real table. Mobile (<sm): stacked cards, one per capability,
// so nothing gets pushed off-screen or requires horizontal scrolling to see.
function CapabilityTable() {
  return (
    <section className="py-8 sm:py-10 bg-brand-dark">
      <div className="container-x max-w-5xl">
        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }} className="mb-4 max-w-xl">
          <PulseLabel className="text-base uppercase tracking-widest text-brand-blue">Side by side</PulseLabel>
          <h2 className="text-2xl sm:text-3xl font-bold mt-2 text-white">What each product covers</h2>
          <p className="mt-3 text-xl text-brand-gray/70">
            Where capabilities overlap, and where each product does its own specialized job.
          </p>
        </motion.div>

        {/* Mobile: stacked cards (visible below sm, hidden at sm and up) */}
        <motion.div variants={gridStagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} className="sm:hidden space-y-3">
          {CAPABILITY_ROWS.map((row) => (
            <motion.div key={row.label} variants={fadeUp}>
              <GlowBorder accent={ACCENTS[0]} className="rounded-xl border border-white/8 bg-white/[0.03] p-4">
                <div className="font-semibold text-white text-base mb-3">{row.label}</div>
                <div className="grid grid-cols-3 gap-2 text-center">
                  {["crm", "erp", "lms"].map((key, i) => {
                    const p = products.find((x) => x.slug === key);
                    return (
                      <div key={key} className="rounded-lg border border-white/8 bg-white/[0.02] py-2">
                        <div className="text-xs mb-1" style={{ color: getAccent(i).from }}>
                          {p?.title.split(" ").slice(-1)}
                        </div>
                        {row[key] ? (
                          <FiCheck className="inline text-brand-green" size={18} />
                        ) : (
                          <span className="text-brand-gray/30">—</span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </GlowBorder>
            </motion.div>
          ))}
        </motion.div>

        {/* Tablet/desktop: real table (hidden below sm) */}
        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} className="hidden sm:block">
          <GlowBorder accent={ACCENTS[0]} className="overflow-x-auto rounded-2xl border border-white/8">
            <table className="w-full text-lg min-w-[520px]">
              <thead>
                <tr className="bg-white/[0.03]">
                  <th className="text-left px-6 py-4 font-semibold text-white">Capability</th>
                  {products.map((p, i) => (
                    <th key={p.slug} className="px-4 py-4 font-semibold text-center" style={{ color: getAccent(i).from }}>{p.title.split(" ").slice(-1)}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {CAPABILITY_ROWS.map((row, i) => (
                  <tr key={row.label} className={`border-t border-white/8 ${i % 2 === 0 ? "" : "bg-white/[0.015]"}`}>
                    <td className="px-6 py-4 text-brand-gray/70">{row.label}</td>
                    {["crm", "erp", "lms"].map((key) => (
                      <td key={key} className="px-4 py-4 text-center">
                        {row[key] ? <FiCheck className="inline text-brand-green" size={18} /> : <span className="text-brand-gray/30">—</span>}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </GlowBorder>
        </motion.div>
      </div>
    </section>
  );
}

// ---------- PROCESS / ROLLOUT ----------
function Process() {
  return (
    <section className="py-8 sm:py-10 bg-brand-dark relative overflow-hidden">
      <img src={PROCESS_BG} alt="" aria-hidden="true" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover opacity-[0.12] bg-brand-dark2" />
      <div className="absolute inset-0 bg-gradient-to-b from-brand-dark via-brand-dark/95 to-brand-dark" />
      <div className="container-x relative max-w-5xl">
        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }} className="mb-6 max-w-xl">
          <PulseLabel className="text-base uppercase tracking-widest" color="#22D3EE">Rollout</PulseLabel>
          <h2 className="text-2xl sm:text-3xl font-bold mt-2 text-white">How teams go live</h2>
        </motion.div>

        <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} className="grid sm:grid-cols-3 gap-6 items-stretch">
          {STEPS.map((s, i) => (
            <motion.div key={s.title} variants={fadeUp} className="h-full">
              <GlowBorder accent={getAccent(i)} className="h-full rounded-2xl border border-white/8 bg-white/[0.03] p-6 flex flex-col">
                <div className="h-9 w-9 rounded-full border border-white/15 flex items-center justify-center text-sm font-bold mb-4 text-white">{i + 1}</div>
                <h3 className="font-bold text-xl mb-2 text-white">{s.title}</h3>
                <p className="text-lg leading-relaxed text-brand-gray/70">{s.desc}</p>
              </GlowBorder>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// ---------- TESTIMONIALS ----------
function Testimonials() {
  return (
    <section className="py-8 sm:py-10 bg-brand-dark2">
      <div className="container-x">
        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }} className="mb-6 max-w-xl">
          <PulseLabel className="text-base uppercase tracking-widest text-brand-green">From teams running live</PulseLabel>
          <h2 className="text-2xl sm:text-3xl font-bold mt-2 text-white">What changed after rollout</h2>
        </motion.div>

        <motion.div variants={gridStagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} className="grid sm:grid-cols-3 gap-5 items-stretch">
          {TESTIMONIALS.map((t, i) => {
            const p = products.find((x) => x.slug === t.slug);
            const accent = getAccent(i);
            return (
              <motion.div key={t.slug} variants={fadeUp} className="h-full">
                <GlowBorder accent={accent} className="rounded-2xl border border-white/8 bg-white/[0.03] p-6 flex flex-col h-full">
                  <p className="text-lg leading-relaxed mb-5 flex-1 text-brand-gray/90">“{t.quote}”</p>
                  <div className="flex items-center gap-3 border-t border-white/8 pt-4">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full" style={{ backgroundColor: `${accent.from}22`, color: accent.from }}>
                      <FiUser />
                    </div>
                    <div>
                      <div className="text-base font-semibold text-white">{p?.title}</div>
                      <div className="text-sm text-brand-gray/50">{t.role}</div>
                    </div>
                  </div>
                </GlowBorder>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

// ---------- FAQ ----------
function FaqItem({ item, isOpen, onToggle }) {
  return (
    <div className="border-b border-white/8">
      <button onClick={onToggle} className="flex w-full items-center justify-between gap-4 py-4 text-left">
        <span className="text-lg font-semibold text-white">{item.q}</span>
        <motion.span animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.25 }} className="shrink-0 text-brand-gray/60">
          <FiChevronDown size={18} />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="pb-4 text-lg leading-relaxed text-brand-gray/70">{item.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section className="py-8 sm:py-10 bg-brand-dark">
      <div className="container-x max-w-3xl">
        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }} className="mb-4">
          <PulseLabel className="text-base uppercase tracking-widest text-brand-blue">FAQ</PulseLabel>
          <h2 className="text-2xl sm:text-3xl font-bold mt-2 text-white">Frequently asked questions</h2>
        </motion.div>
        <div>
          {FAQS.map((item, i) => (
            <FaqItem key={item.q} item={item} isOpen={open === i} onToggle={() => setOpen(open === i ? -1 : i)} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Products() {
  return (
    <div style={TIMES_FONT}>
      <style>{`
        * { scrollbar-width: thin; scrollbar-color: rgba(255,255,255,0.18) transparent; }
        ::-webkit-scrollbar { width: 8px; height: 8px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.18); border-radius: 9999px; }
        ::-webkit-scrollbar-thumb:hover { background: rgba(255,255,255,0.3); }
        @media (max-width: 768px) {
          * { scrollbar-width: thin; }
          ::-webkit-scrollbar { width: 3px; height: 3px; }
          ::-webkit-scrollbar-thumb { border-radius: 9999px; }
        }
      `}</style>
      <ProductsHero />
      <TrustStats />
      <ProductGrid />
      <Spotlight />
      <CapabilityTable />
      <Process />
      <Testimonials />
      <Faq />

      <section className="bg-brand-dark py-6 text-center">
        <div className="container-x">
          <Link to="/contact" className="btn-outline inline-flex items-center gap-2 text-base">
            Don't see what you need? Let's talk <FiArrowRight />
          </Link>
        </div>
      </section>

      <ContactCTA />
    </div>
  );
}