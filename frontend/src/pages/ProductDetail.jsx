


// // // // // import { useState } from "react";
// // // // // import { useParams, Link, Navigate } from "react-router-dom";
// // // // // import { motion, AnimatePresence } from "framer-motion";
// // // // // import {
// // // // //   FiCheck, FiArrowRight, FiArrowLeft, FiZap,
// // // // //   FiShield, FiTrendingUp, FiClock, FiLayers,
// // // // //   FiCpu, FiCompass, FiActivity, FiUser, FiChevronDown,
// // // // // } from "react-icons/fi";
// // // // // import PageHero from "../components/ui/PageHero";
// // // // // import Icon from "../components/ui/Icon";
// // // // // import ContactCTA from "../components/home/ContactCTA";
// // // // // import { products, getProductBySlug } from "../data/products";

// // // // // const fadeUp = {
// // // // //   hidden: { opacity: 0, y: 16 },
// // // // //   show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
// // // // // };
// // // // // const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.07 } } };

// // // // // // One quiet accent per product, used for icon marks and image overlay tints.
// // // // // const ACCENTS = { crm: "#5AAC4C", erp: "#1990D1", lms: "#22D3EE" };
// // // // // const getAccent = (slug) => ACCENTS[slug] || "#5AAC4C";

// // // // // // A pool of neutral, workspace-style photos used behind sections/cards that
// // // // // // would otherwise be an empty bordered box or a flat icon. Deterministically
// // // // // // picked per seed (product slug, module name, etc.) so the same item always
// // // // // // gets the same backdrop across renders.
// // // // // const SECTION_IMAGE_POOL = [
// // // // //   "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1600&q=80",
// // // // //   "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1600&q=80",
// // // // //   "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1600&q=80",
// // // // //   "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1600&q=80",
// // // // // ];
// // // // // const MODULE_IMAGE_POOL = [
// // // // //   "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
// // // // //   "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80",
// // // // //   "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=800&q=80",
// // // // //   "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=800&q=80",
// // // // //   "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=800&q=80",
// // // // //   "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80",
// // // // //   "https://images.unsplash.com/photo-1518186285589-2f7649de83e0?auto=format&fit=crop&w=800&q=80",
// // // // //   "https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?auto=format&fit=crop&w=800&q=80",
// // // // // ];
// // // // // function seedFromString(str) {
// // // // //   return String(str).split("").reduce((sum, ch) => sum + ch.charCodeAt(0), 0);
// // // // // }
// // // // // function pickImage(pool, seed, offset = 0) {
// // // // //   return pool[(seedFromString(seed) + offset) % pool.length];
// // // // // }

// // // // // const STAT_ICONS = [FiZap, FiShield, FiTrendingUp, FiClock];
// // // // // const MODULE_ICONS = [FiLayers, FiCpu, FiCompass, FiActivity, FiZap, FiShield, FiTrendingUp, FiClock];

// // // // // // Overview visual — shows the product's real image if product.image is set;
// // // // // // otherwise falls back to a curated stock photo backdrop with the icon on top
// // // // // // (rather than a flat empty box), so the hero panel always has something to look at.
// // // // // function OverviewVisual({ product, accent }) {
// // // // //   const [failed, setFailed] = useState(false);
// // // // //   const src = product.image || pickImage(SECTION_IMAGE_POOL, product.slug, 0);
// // // // //   const showImage = !failed;

// // // // //   return (
// // // // //     <motion.div
// // // // //       initial={{ opacity: 0, y: 16 }}
// // // // //       whileInView={{ opacity: 1, y: 0 }}
// // // // //       viewport={{ once: true, amount: 0.5 }}
// // // // //       transition={{ duration: 0.5, ease: "easeOut" }}
// // // // //       className="relative rounded-2xl overflow-hidden border border-white/10 bg-white/[0.02] aspect-[4/3] flex items-center justify-center"
// // // // //     >
// // // // //       {showImage ? (
// // // // //         <motion.img
// // // // //           src={src}
// // // // //           alt={product.title}
// // // // //           loading="lazy"
// // // // //           onError={() => setFailed(true)}
// // // // //           className="h-full w-full object-cover"
// // // // //           animate={{ scale: [1, 1.05, 1] }}
// // // // //           transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
// // // // //         />
// // // // //       ) : (
// // // // //         <div
// // // // //           className="absolute inset-0"
// // // // //           style={{ background: `linear-gradient(150deg, #0a1420 0%, ${accent}14 55%, #0a1420 100%)` }}
// // // // //         />
// // // // //       )}
// // // // //       <div className="absolute inset-0 opacity-[0.04] [background-image:radial-gradient(circle,white_1px,transparent_1px)] [background-size:22px_22px]" />
// // // // //       <div
// // // // //         className="absolute bottom-4 left-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-black/40 text-2xl backdrop-blur-sm"
// // // // //         style={{ color: accent }}
// // // // //       >
// // // // //         <Icon name={product.icon} />
// // // // //       </div>
// // // // //       <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/70 via-transparent to-transparent" />
// // // // //       <div className="absolute bottom-4 left-20 right-4 flex items-center gap-2 text-white text-xs font-semibold">
// // // // //         <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: accent }} />
// // // // //         {product.title}
// // // // //       </div>
// // // // //     </motion.div>
// // // // //   );
// // // // // }

// // // // // // Module card — a real photo behind the icon instead of a flat rounded box.
// // // // // function ModuleCard({ moduleName, index, accent }) {
// // // // //   const ModIcon = MODULE_ICONS[index % MODULE_ICONS.length];
// // // // //   const [failed, setFailed] = useState(false);
// // // // //   const src = pickImage(MODULE_IMAGE_POOL, moduleName, index);

// // // // //   return (
// // // // //     <motion.div variants={fadeUp} whileHover={{ y: -4 }} className="group relative overflow-hidden rounded-xl border border-white/8">
// // // // //       <div className="relative h-32 w-full overflow-hidden">
// // // // //         {!failed ? (
// // // // //           <img
// // // // //             src={src}
// // // // //             alt=""
// // // // //             aria-hidden="true"
// // // // //             loading="lazy"
// // // // //             onError={() => setFailed(true)}
// // // // //             className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
// // // // //           />
// // // // //         ) : (
// // // // //           <div className="h-full w-full bg-white/[0.03]" />
// // // // //         )}
// // // // //         <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/60 to-transparent" />
// // // // //         <div
// // // // //           className="absolute left-3 top-3 flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-black/40 text-base backdrop-blur-sm"
// // // // //           style={{ color: accent }}
// // // // //         >
// // // // //           <ModIcon />
// // // // //         </div>
// // // // //       </div>
// // // // //       <div className="bg-white/[0.03] p-4">
// // // // //         <div className="text-[10px] font-mono text-brand-gray/40 mb-1">{String(index + 1).padStart(2, "0")}</div>
// // // // //         <div className="text-sm font-semibold text-brand-gray/90">{moduleName}</div>
// // // // //       </div>
// // // // //     </motion.div>
// // // // //   );
// // // // // }

// // // // // function DEFAULT_FAQS(product) {
// // // // //   return [
// // // // //     {
// // // // //       q: `Do we need to migrate all our data before going live on ${product.title}?`,
// // // // //       a: "No — most teams start with the data that matters most for day one (contacts, open records, active workflows) and migrate the rest in the background during the first sprint.",
// // // // //     },
// // // // //     {
// // // // //       q: "Can we customize modules after rollout?",
// // // // //       a: "Yes. Modules can be reconfigured, added, or turned off at any point — nothing is locked in at the initial setup.",
// // // // //     },
// // // // //     {
// // // // //       q: "What kind of support is included?",
// // // // //       a: "Every plan includes hands-on onboarding support for the first sprint, plus ongoing access to our support team for configuration questions and issues.",
// // // // //     },
// // // // //     {
// // // // //       q: `Is ${product.title} suitable for a small team, or only larger orgs?`,
// // // // //       a: "It scales both directions — small teams use a lean subset of modules, and larger orgs layer on more as they grow, without switching platforms.",
// // // // //     },
// // // // //   ];
// // // // // }

// // // // // function FaqItem({ item, isOpen, onToggle }) {
// // // // //   return (
// // // // //     <div className="border-b border-white/8">
// // // // //       <button
// // // // //         onClick={onToggle}
// // // // //         className="flex w-full items-center justify-between gap-4 py-5 text-left"
// // // // //       >
// // // // //         <span className="text-sm font-semibold text-white">{item.q}</span>
// // // // //         <motion.span animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.25 }} className="shrink-0 text-brand-gray/60">
// // // // //           <FiChevronDown />
// // // // //         </motion.span>
// // // // //       </button>
// // // // //       <AnimatePresence initial={false}>
// // // // //         {isOpen && (
// // // // //           <motion.div
// // // // //             initial={{ height: 0, opacity: 0 }}
// // // // //             animate={{ height: "auto", opacity: 1 }}
// // // // //             exit={{ height: 0, opacity: 0 }}
// // // // //             transition={{ duration: 0.25, ease: "easeInOut" }}
// // // // //             className="overflow-hidden"
// // // // //           >
// // // // //             <p className="pb-5 text-sm leading-relaxed text-brand-gray/70">{item.a}</p>
// // // // //           </motion.div>
// // // // //         )}
// // // // //       </AnimatePresence>
// // // // //     </div>
// // // // //   );
// // // // // }

// // // // // export default function ProductDetail() {
// // // // //   const { slug } = useParams();
// // // // //   const product = getProductBySlug(slug);
// // // // //   const [openFaq, setOpenFaq] = useState(0);

// // // // //   if (!product) return <Navigate to="/products" replace />;

// // // // //   const accent = getAccent(slug);
// // // // //   const related = products.filter((p) => p.slug !== slug).slice(0, 3);
// // // // //   const rolloutBg = pickImage(SECTION_IMAGE_POOL, slug, 1);
// // // // //   const whyChooseBg = pickImage(SECTION_IMAGE_POOL, slug, 2);
// // // // //   const faqs = DEFAULT_FAQS(product);

// // // // //   const stats = [
// // // // //     { label: "Core modules", value: `${product.modules.length}+` },
// // // // //     { label: "Built-in features", value: `${product.features.length}+` },
// // // // //     { label: "Avg. rollout time", value: "2–3 wks" },
// // // // //     { label: "Uptime SLA", value: "99.9%" },
// // // // //   ];

// // // // //   const steps = [
// // // // //     { title: "Discovery call", desc: `We map your current workflow against ${product.title}'s modules and flag any gaps.` },
// // // // //     { title: "Configure & migrate", desc: "Your data, roles, and permissions are set up — no blank-slate onboarding." },
// // // // //     { title: "Go live", desc: `Your team starts on ${product.title} with hands-on support for the first sprint.` },
// // // // //   ];

// // // // //   return (
// // // // //     <>
// // // // //       <PageHero eyebrow="Product" title={product.title} subtitle={product.tagline} crumb={product.title} />

// // // // //       {/* ---------- OVERVIEW ---------- */}
// // // // //       <section className="section-y bg-brand-dark">
// // // // //         <div className="container-x">
// // // // //           <div className="grid lg:grid-cols-2 gap-10 items-center mb-16">
// // // // //             <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }}>
// // // // //               <motion.div
// // // // //                 variants={fadeUp}
// // // // //                 className="h-12 w-12 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-xl mb-5"
// // // // //                 style={{ color: accent }}
// // // // //               >
// // // // //                 <Icon name={product.icon} />
// // // // //               </motion.div>

// // // // //               <motion.h2 variants={fadeUp} className="text-2xl sm:text-3xl font-bold text-white mb-4 leading-snug">
// // // // //                 Everything {product.title} does, in one place.
// // // // //               </motion.h2>

// // // // //               <motion.p variants={fadeUp} className="text-brand-gray/80 leading-relaxed text-base mb-3">
// // // // //                 {product.summary}
// // // // //               </motion.p>
// // // // //               <motion.p variants={fadeUp} className="text-brand-gray/60 leading-relaxed text-sm mb-6">
// // // // //                 No bolt-on plugins, no third-party stitching — {product.title} ships as a single
// // // // //                 platform your team can be productive on from day one, and it grows module by
// // // // //                 module as your operation does.
// // // // //               </motion.p>

// // // // //               <motion.div variants={fadeUp} className="flex flex-wrap gap-2">
// // // // //                 {product.modules.slice(0, 4).map((m) => (
// // // // //                   <span key={m} className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[11px] text-brand-gray/70">
// // // // //                     {m}
// // // // //                   </span>
// // // // //                 ))}
// // // // //               </motion.div>
// // // // //             </motion.div>

// // // // //             <OverviewVisual product={product} accent={accent} />
// // // // //           </div>

// // // // //           {/* ---------- STATS ---------- */}
// // // // //           <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }} className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-20">
// // // // //             {stats.map((s, i) => {
// // // // //               const StatIcon = STAT_ICONS[i % STAT_ICONS.length];
// // // // //               return (
// // // // //                 <motion.div key={s.label} variants={fadeUp} className="rounded-xl border border-white/8 bg-white/[0.03] p-5 text-center">
// // // // //                   <StatIcon className="mx-auto mb-2 text-brand-gray/60" />
// // // // //                   <div className="text-xl font-extrabold text-white">{s.value}</div>
// // // // //                   <div className="text-[11px] uppercase tracking-wide text-brand-gray/60 mt-1">{s.label}</div>
// // // // //                 </motion.div>
// // // // //               );
// // // // //             })}
// // // // //           </motion.div>

// // // // //           {/* ---------- MODULES — now backed by real photos instead of a
// // // // //               flat icon box ---------- */}
// // // // //           <div className="mb-20">
// // // // //             <h2 className="text-xl font-bold text-white mb-6">Modules</h2>
// // // // //             <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
// // // // //               {product.modules.map((m, i) => (
// // // // //                 <ModuleCard key={m} moduleName={m} index={i} accent={accent} />
// // // // //               ))}
// // // // //             </motion.div>
// // // // //           </div>

// // // // //           {/* ---------- FEATURES ---------- */}
// // // // //           <div className="mb-20">
// // // // //             <h2 className="text-xl font-bold text-white mb-6">Features</h2>
// // // // //             <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} className="grid sm:grid-cols-2 gap-x-8 gap-y-4">
// // // // //               {product.features.map((f) => (
// // // // //                 <motion.div key={f} variants={fadeUp} className="flex items-start gap-3 py-1">
// // // // //                   <FiCheck className="mt-0.5 shrink-0 text-brand-green" />
// // // // //                   <span className="text-sm text-brand-gray/85">{f}</span>
// // // // //                 </motion.div>
// // // // //               ))}
// // // // //             </motion.div>
// // // // //           </div>

// // // // //           {/* ---------- HOW IT WORKS — real photo backdrop ---------- */}
// // // // //           <div className="relative overflow-hidden rounded-2xl border border-white/8 p-8 sm:p-12 mb-20">
// // // // //             <img src={rolloutBg} alt="" aria-hidden="true" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-[0.14]" />
// // // // //             <div className="absolute inset-0 bg-gradient-to-b from-brand-dark/90 via-brand-dark/95 to-brand-dark" />
// // // // //             <div className="relative">
// // // // //               <h2 className="text-xl font-bold text-white mb-10">How teams roll it out</h2>
// // // // //               <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} className="grid sm:grid-cols-3 gap-8">
// // // // //                 {steps.map((s, i) => (
// // // // //                   <motion.div key={s.title} variants={fadeUp}>
// // // // //                     <div className="h-8 w-8 rounded-full bg-brand-dark border border-white/15 flex items-center justify-center text-brand-gray/80 text-xs font-bold mb-4">
// // // // //                       {i + 1}
// // // // //                     </div>
// // // // //                     <h3 className="text-white font-bold text-sm mb-2">{s.title}</h3>
// // // // //                     <p className="text-brand-gray/70 text-xs leading-relaxed">{s.desc}</p>
// // // // //                   </motion.div>
// // // // //                 ))}
// // // // //               </motion.div>
// // // // //             </div>
// // // // //           </div>

// // // // //           {/* ---------- WHY CHOOSE — real photo backdrop, tinted with the
// // // // //               product's accent color ---------- */}
// // // // //           <motion.div
// // // // //             variants={fadeUp}
// // // // //             initial="hidden"
// // // // //             whileInView="show"
// // // // //             viewport={{ once: true, amount: 0.4 }}
// // // // //             className="relative overflow-hidden rounded-2xl border border-white/10 p-8 sm:p-10 mb-20"
// // // // //           >
// // // // //             <img src={whyChooseBg} alt="" aria-hidden="true" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-[0.16]" />
// // // // //             <div className="absolute inset-0" style={{ background: `linear-gradient(160deg, ${accent}22, #0a1420f0 65%)` }} />
// // // // //             <div className="relative">
// // // // //               <h2 className="text-white font-bold text-lg mb-5">Why teams choose {product.title}</h2>
// // // // //               <motion.ul variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} className="grid sm:grid-cols-2 gap-3 mb-7">
// // // // //                 {product.benefits.map((b) => (
// // // // //                   <motion.li key={b} variants={fadeUp} className="flex items-start gap-2.5 text-sm text-brand-gray/90">
// // // // //                     <FiCheck className="mt-0.5 shrink-0 text-brand-green" /> {b}
// // // // //                   </motion.li>
// // // // //                 ))}
// // // // //               </motion.ul>
// // // // //               <Link to="/contact" className="btn-primary">
// // // // //                 Request a Demo <FiArrowRight />
// // // // //               </Link>
// // // // //             </div>
// // // // //           </motion.div>

// // // // //           {/* ---------- TESTIMONIAL — generic avatar icon, not a stock
// // // // //               photo of a real person standing in for a fictional reviewer ---------- */}
// // // // //           <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }} className="flex flex-col sm:flex-row gap-6 items-start mb-16 max-w-2xl">
// // // // //             <div
// // // // //               className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/10 text-lg"
// // // // //               style={{ background: `${accent}1a`, color: accent }}
// // // // //             >
// // // // //               <FiUser />
// // // // //             </div>
// // // // //             <div>
// // // // //               <p className="text-brand-gray/85 text-base leading-relaxed mb-3">
// // // // //                 Switching to {product.title} cut the number of tools our ops team juggled daily
// // // // //                 down to one login. The rollout was faster than any platform migration we've done.
// // // // //               </p>
// // // // //               <p className="text-brand-gray/50 text-xs tracking-wide uppercase">
// // // // //                 Operations Lead, mid-market services company
// // // // //               </p>
// // // // //             </div>
// // // // //           </motion.div>

// // // // //           {/* ---------- FAQ — new section ---------- */}
// // // // //           <div className="mb-16 max-w-3xl">
// // // // //             <h2 className="text-xl font-bold text-white mb-2">Frequently asked questions</h2>
// // // // //             <p className="text-brand-gray/60 text-sm mb-6">
// // // // //               Common questions about rolling out {product.title}. Still unsure about something? Reach out and we'll walk you through it.
// // // // //             </p>
// // // // //             <div>
// // // // //               {faqs.map((item, i) => (
// // // // //                 <FaqItem key={item.q} item={item} isOpen={openFaq === i} onToggle={() => setOpenFaq(openFaq === i ? -1 : i)} />
// // // // //               ))}
// // // // //             </div>
// // // // //           </div>

// // // // //           <Link to="/products" className="inline-flex items-center gap-2 text-sm font-semibold text-brand-gray hover:text-brand-green transition-colors">
// // // // //             <FiArrowLeft /> Back to all products
// // // // //           </Link>
// // // // //         </div>
// // // // //       </section>

// // // // //       {/* ---------- RELATED PRODUCTS ---------- */}
// // // // //       <section className="section-y bg-brand-dark2">
// // // // //         <div className="container-x">
// // // // //           <h2 className="text-xl font-bold text-white mb-6">Related Products</h2>
// // // // //           <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} className="grid sm:grid-cols-3 gap-5">
// // // // //             {related.map((p) => {
// // // // //               const pAccent = getAccent(p.slug);
// // // // //               const relatedImg = p.image || pickImage(SECTION_IMAGE_POOL, p.slug, 3);
// // // // //               return (
// // // // //                 <motion.div key={p.slug} variants={fadeUp}>
// // // // //                   <Link to={`/products/${p.slug}`} className="group block h-full overflow-hidden rounded-2xl border border-white/8 bg-white/[0.02] transition-colors hover:border-white/20">
// // // // //                     <div className="relative h-28 overflow-hidden">
// // // // //                       <img src={relatedImg} alt={p.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
// // // // //                       <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 to-transparent" />
// // // // //                       <div
// // // // //                         className="absolute left-3 top-3 flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-black/40 text-base backdrop-blur-sm"
// // // // //                         style={{ color: pAccent }}
// // // // //                       >
// // // // //                         <Icon name={p.icon} />
// // // // //                       </div>
// // // // //                     </div>
// // // // //                     <div className="p-6">
// // // // //                       <h3 className="text-white font-bold text-sm mb-1">{p.title}</h3>
// // // // //                       <p className="text-brand-gray/50 text-xs">{p.tagline}</p>
// // // // //                     </div>
// // // // //                   </Link>
// // // // //                 </motion.div>
// // // // //               );
// // // // //             })}
// // // // //           </motion.div>
// // // // //         </div>
// // // // //       </section>

// // // // //       <ContactCTA />
// // // // //     </>
// // // // //   );
// // // // // }





// // // // import { useState } from "react";
// // // // import { useParams, Link, Navigate } from "react-router-dom";
// // // // import { motion, AnimatePresence } from "framer-motion";
// // // // import {
// // // //   FiCheck, FiArrowRight, FiArrowLeft, FiZap,
// // // //   FiShield, FiTrendingUp, FiClock, FiLayers,
// // // //   FiCpu, FiCompass, FiActivity, FiUser, FiChevronDown,
// // // // } from "react-icons/fi";
// // // // import Icon from "../components/ui/Icon";
// // // // import ContactCTA from "../components/home/ContactCTA";
// // // // import { products, getProductBySlug } from "../data/products";

// // // // const fadeUp = {
// // // //   hidden: { opacity: 0, y: 16 },
// // // //   show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
// // // // };
// // // // const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.07 } } };

// // // // // One quiet accent per product, used for icon marks and image overlay tints.
// // // // const ACCENTS = { crm: "#5AAC4C", erp: "#1990D1", lms: "#22D3EE" };
// // // // const getAccent = (slug) => ACCENTS[slug] || "#5AAC4C";

// // // // // Hero background photo per product (Unsplash License — free to use).
// // // // // Same real, on-topic images already used elsewhere in the app for this
// // // // // product (Products.jsx uses the same map), so the whole app stays consistent.
// // // // const HERO_IMAGE_BY_SLUG = {
// // // //   crm: "https://images.unsplash.com/photo-1752159684779-0639174cdfac?fm=jpg&q=80&w=1920&auto=format&fit=crop",
// // // //   erp: "https://images.unsplash.com/photo-1758873268745-dd2cf0d677b5?fm=jpg&q=80&w=1920&auto=format&fit=crop",
// // // //   lms: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?fm=jpg&q=80&w=1920&auto=format&fit=crop",
// // // // };

// // // // // A pool of neutral, workspace-style photos used behind sections/cards that
// // // // // would otherwise be an empty bordered box or a flat icon. Deterministically
// // // // // picked per seed (product slug, module name, etc.) so the same item always
// // // // // gets the same backdrop across renders.
// // // // const SECTION_IMAGE_POOL = [
// // // //   "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1600&q=80",
// // // //   "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1600&q=80",
// // // //   "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1600&q=80",
// // // //   "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1600&q=80",
// // // // ];
// // // // const MODULE_IMAGE_POOL = [
// // // //   "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
// // // //   "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80",
// // // //   "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=800&q=80",
// // // //   "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80",
// // // //   "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=800&q=80",
// // // //   "https://images.unsplash.com/photo-1518186285589-2f7649de83e0?auto=format&fit=crop&w=800&q=80",
// // // // ];
// // // // function seedFromString(str) {
// // // //   return String(str).split("").reduce((sum, ch) => sum + ch.charCodeAt(0), 0);
// // // // }
// // // // function pickImage(pool, seed, offset = 0) {
// // // //   return pool[(seedFromString(seed) + offset) % pool.length];
// // // // }

// // // // const STAT_ICONS = [FiZap, FiShield, FiTrendingUp, FiClock];
// // // // const MODULE_ICONS = [FiLayers, FiCpu, FiCompass, FiActivity, FiZap, FiShield, FiTrendingUp, FiClock];

// // // // // ---------- HERO with background image ----------
// // // // // Same visual language as the rest of the site (brand-dark, brand-gray,
// // // // // brand-green/blue accents) — just adds a photo + overlay behind the title
// // // // // instead of a flat background.
// // // // function ProductHero({ product, accent }) {
// // // //   const heroImg = HERO_IMAGE_BY_SLUG[product.slug] || pickImage(SECTION_IMAGE_POOL, product.slug, 0);
// // // //   return (
// // // //     <section className="relative overflow-hidden bg-brand-dark">
// // // //       <div className="absolute inset-0">
// // // //         <motion.img
// // // //           src={heroImg}
// // // //           alt=""
// // // //           aria-hidden="true"
// // // //           className="h-full w-full object-cover"
// // // //           initial={{ scale: 1.08 }}
// // // //           animate={{ scale: [1.08, 1.16, 1.08] }}
// // // //           transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
// // // //         />
// // // //         <div className="absolute inset-0 bg-gradient-to-b from-brand-dark/60 via-brand-dark/85 to-brand-dark" />
// // // //         <div
// // // //           className="absolute inset-0 mix-blend-overlay"
// // // //           style={{ background: `linear-gradient(150deg, ${accent}33, transparent 60%)` }}
// // // //         />
// // // //       </div>

// // // //       <div className="container-x relative pt-20 pb-16 sm:pt-28 sm:pb-20">
// // // //         <motion.div variants={stagger} initial="hidden" animate="show">
// // // //           <motion.div variants={fadeUp} className="mb-4 flex items-center gap-2 text-xs text-brand-gray/60">
// // // //             <Link to="/products" className="hover:text-brand-green transition-colors">Products</Link>
// // // //             <span>/</span>
// // // //             <span className="text-brand-gray/80">{product.title}</span>
// // // //           </motion.div>

// // // //           <motion.div
// // // //             variants={fadeUp}
// // // //             className="mb-5 inline-flex items-center gap-2 rounded-full border px-3 py-1"
// // // //             style={{ borderColor: `${accent}55`, backgroundColor: `${accent}18` }}
// // // //           >
// // // //             <Icon name={product.icon} className="text-sm" style={{ color: accent }} />
// // // //             <span className="text-xs font-semibold uppercase tracking-wide" style={{ color: accent }}>Product</span>
// // // //           </motion.div>

// // // //           <motion.h1 variants={fadeUp} className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-4">
// // // //             {product.title}
// // // //           </motion.h1>
// // // //           <motion.p variants={fadeUp} className="text-lg sm:text-xl text-brand-gray/80 max-w-xl">
// // // //             {product.tagline}
// // // //           </motion.p>
// // // //         </motion.div>
// // // //       </div>
// // // //     </section>
// // // //   );
// // // // }

// // // // // Module card — a real photo behind the icon instead of a flat rounded box.
// // // // function ModuleCard({ moduleName, index, accent }) {
// // // //   const ModIcon = MODULE_ICONS[index % MODULE_ICONS.length];
// // // //   const [failed, setFailed] = useState(false);
// // // //   const src = pickImage(MODULE_IMAGE_POOL, moduleName, index);

// // // //   return (
// // // //     <motion.div variants={fadeUp} whileHover={{ y: -4 }} className="group relative overflow-hidden rounded-xl border border-white/8">
// // // //       <div className="relative h-32 w-full overflow-hidden">
// // // //         {!failed ? (
// // // //           <img
// // // //             src={src}
// // // //             alt=""
// // // //             aria-hidden="true"
// // // //             loading="lazy"
// // // //             onError={() => setFailed(true)}
// // // //             className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
// // // //           />
// // // //         ) : (
// // // //           <div className="h-full w-full bg-white/[0.03]" />
// // // //         )}
// // // //         <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/60 to-transparent" />
// // // //         <div
// // // //           className="absolute left-3 top-3 flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-black/40 text-base backdrop-blur-sm"
// // // //           style={{ color: accent }}
// // // //         >
// // // //           <ModIcon />
// // // //         </div>
// // // //       </div>
// // // //       <div className="bg-white/[0.03] p-4">
// // // //         <div className="text-[10px] font-mono text-brand-gray/40 mb-1">{String(index + 1).padStart(2, "0")}</div>
// // // //         <div className="text-sm font-semibold text-brand-gray/90">{moduleName}</div>
// // // //       </div>
// // // //     </motion.div>
// // // //   );
// // // // }

// // // // function DEFAULT_FAQS(product) {
// // // //   return [
// // // //     {
// // // //       q: `Do we need to migrate all our data before going live on ${product.title}?`,
// // // //       a: "No — most teams start with the data that matters most for day one (contacts, open records, active workflows) and migrate the rest in the background during the first sprint.",
// // // //     },
// // // //     {
// // // //       q: "Can we customize modules after rollout?",
// // // //       a: "Yes. Modules can be reconfigured, added, or turned off at any point — nothing is locked in at the initial setup.",
// // // //     },
// // // //     {
// // // //       q: "What kind of support is included?",
// // // //       a: "Every plan includes hands-on onboarding support for the first sprint, plus ongoing access to our support team for configuration questions and issues.",
// // // //     },
// // // //     {
// // // //       q: `Is ${product.title} suitable for a small team, or only larger orgs?`,
// // // //       a: "It scales both directions — small teams use a lean subset of modules, and larger orgs layer on more as they grow, without switching platforms.",
// // // //     },
// // // //   ];
// // // // }

// // // // function FaqItem({ item, isOpen, onToggle }) {
// // // //   return (
// // // //     <div className="border-b border-white/8">
// // // //       <button
// // // //         onClick={onToggle}
// // // //         className="flex w-full items-center justify-between gap-4 py-5 text-left"
// // // //       >
// // // //         <span className="text-sm font-semibold text-white">{item.q}</span>
// // // //         <motion.span animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.25 }} className="shrink-0 text-brand-gray/60">
// // // //           <FiChevronDown />
// // // //         </motion.span>
// // // //       </button>
// // // //       <AnimatePresence initial={false}>
// // // //         {isOpen && (
// // // //           <motion.div
// // // //             initial={{ height: 0, opacity: 0 }}
// // // //             animate={{ height: "auto", opacity: 1 }}
// // // //             exit={{ height: 0, opacity: 0 }}
// // // //             transition={{ duration: 0.25, ease: "easeInOut" }}
// // // //             className="overflow-hidden"
// // // //           >
// // // //             <p className="pb-5 text-sm leading-relaxed text-brand-gray/70">{item.a}</p>
// // // //           </motion.div>
// // // //         )}
// // // //       </AnimatePresence>
// // // //     </div>
// // // //   );
// // // // }

// // // // export default function ProductDetail() {
// // // //   const { slug } = useParams();
// // // //   const product = getProductBySlug(slug);
// // // //   const [openFaq, setOpenFaq] = useState(0);

// // // //   if (!product) return <Navigate to="/products" replace />;

// // // //   const accent = getAccent(slug);
// // // //   const related = products.filter((p) => p.slug !== slug).slice(0, 3);
// // // //   const rolloutBg = pickImage(SECTION_IMAGE_POOL, slug, 1);
// // // //   const whyChooseBg = pickImage(SECTION_IMAGE_POOL, slug, 2);
// // // //   const faqs = DEFAULT_FAQS(product);

// // // //   const stats = [
// // // //     { label: "Core modules", value: `${product.modules.length}+` },
// // // //     { label: "Built-in features", value: `${product.features.length}+` },
// // // //     { label: "Avg. rollout time", value: "2–3 wks" },
// // // //     { label: "Uptime SLA", value: "99.9%" },
// // // //   ];

// // // //   const steps = [
// // // //     { title: "Discovery call", desc: `We map your current workflow against ${product.title}'s modules and flag any gaps.` },
// // // //     { title: "Configure & migrate", desc: "Your data, roles, and permissions are set up — no blank-slate onboarding." },
// // // //     { title: "Go live", desc: `Your team starts on ${product.title} with hands-on support for the first sprint.` },
// // // //   ];

// // // //   return (
// // // //     <>
// // // //       <ProductHero product={product} accent={accent} />

// // // //       {/* ---------- OVERVIEW ---------- */}
// // // //       <section className="section-y bg-brand-dark">
// // // //         <div className="container-x">
// // // //           <div className="grid lg:grid-cols-2 gap-10 items-center mb-16">
// // // //             <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }}>
// // // //               <motion.div
// // // //                 variants={fadeUp}
// // // //                 className="h-12 w-12 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-xl mb-5"
// // // //                 style={{ color: accent }}
// // // //               >
// // // //                 <Icon name={product.icon} />
// // // //               </motion.div>

// // // //               <motion.h2 variants={fadeUp} className="text-2xl sm:text-3xl font-bold text-white mb-4 leading-snug">
// // // //                 Everything {product.title} does, in one place.
// // // //               </motion.h2>

// // // //               <motion.p variants={fadeUp} className="text-brand-gray/80 leading-relaxed text-base mb-3">
// // // //                 {product.summary}
// // // //               </motion.p>
// // // //               <motion.p variants={fadeUp} className="text-brand-gray/60 leading-relaxed text-sm mb-6">
// // // //                 No bolt-on plugins, no third-party stitching — {product.title} ships as a single
// // // //                 platform your team can be productive on from day one, and it grows module by
// // // //                 module as your operation does.
// // // //               </motion.p>

// // // //               <motion.div variants={fadeUp} className="flex flex-wrap gap-2">
// // // //                 {product.modules.slice(0, 4).map((m) => (
// // // //                   <span key={m} className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[11px] text-brand-gray/70">
// // // //                     {m}
// // // //                   </span>
// // // //                 ))}
// // // //               </motion.div>
// // // //             </motion.div>

// // // //             <motion.div
// // // //               initial={{ opacity: 0, y: 16 }}
// // // //               whileInView={{ opacity: 1, y: 0 }}
// // // //               viewport={{ once: true, amount: 0.5 }}
// // // //               transition={{ duration: 0.5, ease: "easeOut" }}
// // // //               className="relative rounded-2xl overflow-hidden border border-white/10 aspect-[4/3]"
// // // //             >
// // // //               <img
// // // //                 src={product.image || pickImage(SECTION_IMAGE_POOL, product.slug, 0)}
// // // //                 alt={product.title}
// // // //                 loading="lazy"
// // // //                 className="h-full w-full object-cover"
// // // //               />
// // // //               <div className="absolute inset-0" style={{ background: `linear-gradient(150deg, transparent 40%, ${accent}22 100%)` }} />
// // // //               <div
// // // //                 className="absolute bottom-4 left-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-black/40 text-2xl backdrop-blur-sm"
// // // //                 style={{ color: accent }}
// // // //               >
// // // //                 <Icon name={product.icon} />
// // // //               </div>
// // // //             </motion.div>
// // // //           </div>

// // // //           {/* ---------- STATS ---------- */}
// // // //           <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }} className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-20">
// // // //             {stats.map((s, i) => {
// // // //               const StatIcon = STAT_ICONS[i % STAT_ICONS.length];
// // // //               return (
// // // //                 <motion.div key={s.label} variants={fadeUp} className="rounded-xl border border-white/8 bg-white/[0.03] p-5 text-center">
// // // //                   <StatIcon className="mx-auto mb-2 text-brand-gray/60" />
// // // //                   <div className="text-xl font-extrabold text-white">{s.value}</div>
// // // //                   <div className="text-[11px] uppercase tracking-wide text-brand-gray/60 mt-1">{s.label}</div>
// // // //                 </motion.div>
// // // //               );
// // // //             })}
// // // //           </motion.div>

// // // //           {/* ---------- MODULES ---------- */}
// // // //           <div className="mb-20">
// // // //             <h2 className="text-xl font-bold text-white mb-6">Modules</h2>
// // // //             <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
// // // //               {product.modules.map((m, i) => (
// // // //                 <ModuleCard key={m} moduleName={m} index={i} accent={accent} />
// // // //               ))}
// // // //             </motion.div>
// // // //           </div>

// // // //           {/* ---------- FEATURES ---------- */}
// // // //           <div className="mb-20">
// // // //             <h2 className="text-xl font-bold text-white mb-6">Features</h2>
// // // //             <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} className="grid sm:grid-cols-2 gap-x-8 gap-y-4">
// // // //               {product.features.map((f) => (
// // // //                 <motion.div key={f} variants={fadeUp} className="flex items-start gap-3 py-1">
// // // //                   <FiCheck className="mt-0.5 shrink-0 text-brand-green" />
// // // //                   <span className="text-sm text-brand-gray/85">{f}</span>
// // // //                 </motion.div>
// // // //               ))}
// // // //             </motion.div>
// // // //           </div>

// // // //           {/* ---------- HOW IT WORKS ---------- */}
// // // //           <div className="relative overflow-hidden rounded-2xl border border-white/8 p-8 sm:p-12 mb-20">
// // // //             <img src={rolloutBg} alt="" aria-hidden="true" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-[0.14]" />
// // // //             <div className="absolute inset-0 bg-gradient-to-b from-brand-dark/90 via-brand-dark/95 to-brand-dark" />
// // // //             <div className="relative">
// // // //               <h2 className="text-xl font-bold text-white mb-10">How teams roll it out</h2>
// // // //               <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} className="grid sm:grid-cols-3 gap-8">
// // // //                 {steps.map((s, i) => (
// // // //                   <motion.div key={s.title} variants={fadeUp}>
// // // //                     <div className="h-8 w-8 rounded-full bg-brand-dark border border-white/15 flex items-center justify-center text-brand-gray/80 text-xs font-bold mb-4">
// // // //                       {i + 1}
// // // //                     </div>
// // // //                     <h3 className="text-white font-bold text-sm mb-2">{s.title}</h3>
// // // //                     <p className="text-brand-gray/70 text-xs leading-relaxed">{s.desc}</p>
// // // //                   </motion.div>
// // // //                 ))}
// // // //               </motion.div>
// // // //             </div>
// // // //           </div>

// // // //           {/* ---------- WHY CHOOSE ---------- */}
// // // //           <motion.div
// // // //             variants={fadeUp}
// // // //             initial="hidden"
// // // //             whileInView="show"
// // // //             viewport={{ once: true, amount: 0.4 }}
// // // //             className="relative overflow-hidden rounded-2xl border border-white/10 p-8 sm:p-10 mb-20"
// // // //           >
// // // //             <img src={whyChooseBg} alt="" aria-hidden="true" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-[0.16]" />
// // // //             <div className="absolute inset-0" style={{ background: `linear-gradient(160deg, ${accent}22, #0a1420f0 65%)` }} />
// // // //             <div className="relative">
// // // //               <h2 className="text-white font-bold text-lg mb-5">Why teams choose {product.title}</h2>
// // // //               <motion.ul variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} className="grid sm:grid-cols-2 gap-3 mb-7">
// // // //                 {product.benefits.map((b) => (
// // // //                   <motion.li key={b} variants={fadeUp} className="flex items-start gap-2.5 text-sm text-brand-gray/90">
// // // //                     <FiCheck className="mt-0.5 shrink-0 text-brand-green" /> {b}
// // // //                   </motion.li>
// // // //                 ))}
// // // //               </motion.ul>
// // // //               <Link to="/contact" className="btn-primary">
// // // //                 Request a Demo <FiArrowRight />
// // // //               </Link>
// // // //             </div>
// // // //           </motion.div>

// // // //           {/* ---------- TESTIMONIAL ---------- */}
// // // //           <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }} className="flex flex-col sm:flex-row gap-6 items-start mb-16 max-w-2xl">
// // // //             <div
// // // //               className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/10 text-lg"
// // // //               style={{ background: `${accent}1a`, color: accent }}
// // // //             >
// // // //               <FiUser />
// // // //             </div>
// // // //             <div>
// // // //               <p className="text-brand-gray/85 text-base leading-relaxed mb-3">
// // // //                 Switching to {product.title} cut the number of tools our ops team juggled daily
// // // //                 down to one login. The rollout was faster than any platform migration we've done.
// // // //               </p>
// // // //               <p className="text-brand-gray/50 text-xs tracking-wide uppercase">
// // // //                 Operations Lead, mid-market services company
// // // //               </p>
// // // //             </div>
// // // //           </motion.div>

// // // //           {/* ---------- FAQ ---------- */}
// // // //           <div className="mb-16 max-w-3xl">
// // // //             <h2 className="text-xl font-bold text-white mb-2">Frequently asked questions</h2>
// // // //             <p className="text-brand-gray/60 text-sm mb-6">
// // // //               Common questions about rolling out {product.title}. Still unsure about something? Reach out and we'll walk you through it.
// // // //             </p>
// // // //             <div>
// // // //               {faqs.map((item, i) => (
// // // //                 <FaqItem key={item.q} item={item} isOpen={openFaq === i} onToggle={() => setOpenFaq(openFaq === i ? -1 : i)} />
// // // //               ))}
// // // //             </div>
// // // //           </div>

// // // //           <Link to="/products" className="inline-flex items-center gap-2 text-sm font-semibold text-brand-gray hover:text-brand-green transition-colors">
// // // //             <FiArrowLeft /> Back to all products
// // // //           </Link>
// // // //         </div>
// // // //       </section>

// // // //       {/* ---------- RELATED PRODUCTS ---------- */}
// // // //       <section className="section-y bg-brand-dark2">
// // // //         <div className="container-x">
// // // //           <h2 className="text-xl font-bold text-white mb-6">Related Products</h2>
// // // //           <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} className="grid sm:grid-cols-3 gap-5">
// // // //             {related.map((p) => {
// // // //               const pAccent = getAccent(p.slug);
// // // //               const relatedImg = p.image || pickImage(SECTION_IMAGE_POOL, p.slug, 3);
// // // //               return (
// // // //                 <motion.div key={p.slug} variants={fadeUp}>
// // // //                   <Link to={`/products/${p.slug}`} className="group block h-full overflow-hidden rounded-2xl border border-white/8 bg-white/[0.02] transition-colors hover:border-white/20">
// // // //                     <div className="relative h-28 overflow-hidden">
// // // //                       <img src={relatedImg} alt={p.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
// // // //                       <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 to-transparent" />
// // // //                       <div
// // // //                         className="absolute left-3 top-3 flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-black/40 text-base backdrop-blur-sm"
// // // //                         style={{ color: pAccent }}
// // // //                       >
// // // //                         <Icon name={p.icon} />
// // // //                       </div>
// // // //                     </div>
// // // //                     <div className="p-6">
// // // //                       <h3 className="text-white font-bold text-sm mb-1">{p.title}</h3>
// // // //                       <p className="text-brand-gray/50 text-xs">{p.tagline}</p>
// // // //                     </div>
// // // //                   </Link>
// // // //                 </motion.div>
// // // //               );
// // // //             })}
// // // //           </motion.div>
// // // //         </div>
// // // //       </section>

// // // //       <ContactCTA />
// // // //     </>
// // // //   );
// // // // }


// // // import { useState } from "react";
// // // import { useParams, Link, Navigate } from "react-router-dom";
// // // import { motion, AnimatePresence } from "framer-motion";
// // // import {
// // //   FiCheck, FiArrowRight, FiArrowLeft, FiChevronDown,
// // //   FiGlobe, FiLock, FiClock, FiTrendingUp,
// // // } from "react-icons/fi";
// // // import Icon from "../components/ui/Icon";
// // // import ContactCTA from "../components/home/ContactCTA";
// // // import { products, getProductBySlug } from "../data/products";

// // // /* ----------------------------------------------------------------
// // //    Motion presets — kept light and consistent, used the same way
// // //    everywhere so the page reads as one calm, coherent scroll rather
// // //    than a showcase of different effects.
// // // ------------------------------------------------------------------- */
// // // const fadeUp = {
// // //   hidden: { opacity: 0, y: 18 },
// // //   show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
// // // };
// // // const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };

// // // /* ----------------------------------------------------------------
// // //    Brand accent per product
// // // ------------------------------------------------------------------- */
// // // const ACCENTS = { crm: "#5AAC4C", erp: "#1990D1", lms: "#22D3EE" };
// // // const getAccent = (slug) => ACCENTS[slug] || "#5AAC4C";

// // // /* ----------------------------------------------------------------
// // //    A single large, varied photo pool (Unsplash License — free to
// // //    use), all different subjects: offices, screens, hands-on work,
// // //    meetings, close-ups. A page only ever pulls images forward from
// // //    this list one at a time via nextImage(), so nothing on a single
// // //    page render ever repeats — no matter how many sections need one.
// // // ------------------------------------------------------------------- */
// // // const PHOTO_POOL = [
// // //   "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1600&q=80", // open office
// // //   "https://images.unsplash.com/photo-1531538606174-0f90ff5dce83?auto=format&fit=crop&w=1600&q=80", // team laptops
// // //   "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1600&q=80", // hands on keyboard
// // //   "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1600&q=80", // meeting room
// // //   "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1600&q=80", // desk setup
// // //   "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1600&q=80", // laptop screen code
// // //   "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1600&q=80", // dashboard screen
// // //   "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1600&q=80", // team collaborating
// // //   "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1600&q=80", // office hallway
// // //   "https://images.unsplash.com/photo-1487014679447-9f8336841d58?auto=format&fit=crop&w=1600&q=80", // workspace overhead
// // //   "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1600&q=80", // small team standing meeting
// // //   "https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=1600&q=80", // analytics on screen
// // //   "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1600&q=80", // desk with plant
// // //   "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1600&q=80", // two people reviewing
// // //   "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1600&q=80", // server / infra
// // //   "https://images.unsplash.com/photo-1518186285589-2f7649de83e0?auto=format&fit=crop&w=1600&q=80", // whiteboard planning
// // //   "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1600&q=80", // laptop close up
// // //   "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1600&q=80", // group brainstorming
// // //   "https://images.unsplash.com/photo-1522252234503-e356532cafd5?auto=format&fit=crop&w=1600&q=80", // clean office desk
// // //   "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1600&q=80", // meeting room glass wall
// // // ];

// // // /** Returns a function that hands out the next photo in PHOTO_POOL each
// // //  *  time it's called, starting at a per-product offset (so CRM/ERP/LMS
// // //  *  pages don't all open on the same hero image), and never repeating
// // //  *  within a single call sequence. */
// // // function makeImagePicker(seedKey) {
// // //   const offset = String(seedKey).split("").reduce((s, c) => s + c.charCodeAt(0), 0) % PHOTO_POOL.length;
// // //   let i = 0;
// // //   return () => {
// // //     const img = PHOTO_POOL[(offset + i) % PHOTO_POOL.length];
// // //     i += 1;
// // //     return img;
// // //   };
// // // }

// // // function SafeImage({ src, alt = "", accent, className = "", imgClassName = "" }) {
// // //   const [failed, setFailed] = useState(false);
// // //   if (failed) {
// // //     return (
// // //       <div className={className} style={{ background: `linear-gradient(150deg, #0a1420 0%, ${accent}22 55%, #0a1420 100%)` }} />
// // //     );
// // //   }
// // //   return (
// // //     <div className={className}>
// // //       <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} className={imgClassName} />
// // //     </div>
// // //   );
// // // }

// // // /* ----------------------------------------------------------------
// // //    Hero — simple split layout: text on one side, one photo on the
// // //    other. No overlays stacked on overlays.
// // // ------------------------------------------------------------------- */
// // // function ProductHero({ product, accent, heroImg }) {
// // //   return (
// // //     <section className="relative bg-brand-dark border-b border-white/8">
// // //       <div className="container-x py-16 sm:py-24">
// // //         <div className="grid lg:grid-cols-2 gap-12 items-center">
// // //           <motion.div variants={stagger} initial="hidden" animate="show">
// // //             <motion.div variants={fadeUp} className="mb-5 flex items-center gap-2 text-xs text-brand-gray/60">
// // //               <Link to="/products" className="hover:text-brand-green transition-colors">Products</Link>
// // //               <span>/</span>
// // //               <span className="text-brand-gray/80">{product.title}</span>
// // //             </motion.div>

// // //             <motion.div
// // //               variants={fadeUp}
// // //               className="mb-6 inline-flex items-center gap-2 rounded-full border px-3 py-1"
// // //               style={{ borderColor: `${accent}55`, backgroundColor: `${accent}18` }}
// // //             >
// // //               <Icon name={product.icon} className="text-sm" style={{ color: accent }} />
// // //               <span className="text-xs font-semibold uppercase tracking-wide" style={{ color: accent }}>Platform</span>
// // //             </motion.div>

// // //             <motion.h1 variants={fadeUp} className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-5">
// // //               {product.title}
// // //             </motion.h1>
// // //             <motion.p variants={fadeUp} className="text-lg text-brand-gray/80 mb-4 max-w-lg">
// // //               {product.tagline}
// // //             </motion.p>
// // //             <motion.p variants={fadeUp} className="text-brand-gray/60 text-sm leading-relaxed mb-8 max-w-lg">
// // //               {product.summary} No bolt-on plugins, no third-party stitching — {product.title} ships
// // //               as a single platform your team can be productive on from day one.
// // //             </motion.p>

// // //             <motion.div variants={fadeUp} className="flex flex-wrap gap-3">
// // //               <Link to="/contact" className="btn-primary">Request a Demo <FiArrowRight /></Link>
// // //               <a href="#modules" className="inline-flex items-center gap-2 text-sm font-semibold text-brand-gray hover:text-white transition-colors px-2">
// // //                 See what&rsquo;s inside
// // //               </a>
// // //             </motion.div>

// // //             <motion.div variants={fadeUp} className="mt-10 grid grid-cols-3 gap-6 max-w-md border-t border-white/8 pt-6">
// // //               <div>
// // //                 <div className="text-xl font-extrabold text-white">{product.modules.length}+</div>
// // //                 <div className="text-[11px] uppercase tracking-wide text-brand-gray/55">Modules</div>
// // //               </div>
// // //               <div>
// // //                 <div className="text-xl font-extrabold text-white">{product.features.length}+</div>
// // //                 <div className="text-[11px] uppercase tracking-wide text-brand-gray/55">Features</div>
// // //               </div>
// // //               <div>
// // //                 <div className="text-xl font-extrabold text-white">99.9%</div>
// // //                 <div className="text-[11px] uppercase tracking-wide text-brand-gray/55">Uptime SLA</div>
// // //               </div>
// // //             </motion.div>
// // //           </motion.div>

// // //           <motion.div
// // //             initial={{ opacity: 0, scale: 0.97 }}
// // //             animate={{ opacity: 1, scale: 1 }}
// // //             transition={{ duration: 0.7, ease: "easeOut" }}
// // //             className="relative aspect-[4/3] overflow-hidden rounded-3xl"
// // //           >
// // //             <SafeImage src={heroImg} alt={product.title} accent={accent} className="h-full w-full" imgClassName="h-full w-full object-cover" />
// // //             <div className="absolute inset-0" style={{ background: `linear-gradient(160deg, transparent 55%, ${accent}30 100%)` }} />
// // //           </motion.div>
// // //         </div>
// // //       </div>
// // //     </section>
// // //   );
// // // }

// // // /* ----------------------------------------------------------------
// // //    Module row — simple alternating layout, image + real description
// // //    text (this is the "more info": a two-sentence explanation of
// // //    what the module actually does, not just its name).
// // // ------------------------------------------------------------------- */
// // // const MODULE_BLURB_TEMPLATES = [
// // //   (m, product) => `${m} keeps everything your team needs on this front in one screen — no switching tabs or exporting to spreadsheets to get a full picture.`,
// // //   (m) => `Set up once and ${m.toLowerCase()} runs itself: automatic updates, clear ownership, and a history you can always trace back through.`,
// // //   (m, product) => `${m} is built for the people who touch it daily — fast to open, easy to hand off, and it stays in sync with the rest of ${product.title}.`,
// // //   (m) => `Every change inside ${m.toLowerCase()} is logged and visible to the right people automatically, so nothing gets lost between teams.`,
// // // ];

// // // function ModuleRow({ index, moduleName, features, accent, img, reverse, product }) {
// // //   const blurb = MODULE_BLURB_TEMPLATES[index % MODULE_BLURB_TEMPLATES.length];
// // //   return (
// // //     <motion.div
// // //       variants={stagger}
// // //       initial="hidden"
// // //       whileInView="show"
// // //       viewport={{ once: true, amount: 0.3 }}
// // //       className={`grid lg:grid-cols-2 gap-10 items-center py-12 ${index !== 0 ? "border-t border-white/8" : ""}`}
// // //     >
// // //       <motion.div variants={fadeUp} className={`relative aspect-[4/3] overflow-hidden rounded-2xl ${reverse ? "lg:order-2" : ""}`}>
// // //         <SafeImage src={img} alt={moduleName} accent={accent} className="h-full w-full" imgClassName="h-full w-full object-cover transition-transform duration-500 hover:scale-105" />
// // //       </motion.div>

// // //       <motion.div variants={fadeUp} className={reverse ? "lg:order-1" : ""}>
// // //         <div className="text-[11px] font-mono text-brand-gray/40 mb-2">MODULE {String(index + 1).padStart(2, "0")}</div>
// // //         <h3 className="text-2xl font-bold text-white mb-3">{moduleName}</h3>
// // //         <p className="text-brand-gray/70 leading-relaxed text-sm mb-5">{blurb(moduleName, product)}</p>
// // //         {features?.length > 0 && (
// // //           <ul className="space-y-2.5">
// // //             {features.map((f) => (
// // //               <li key={f} className="flex items-start gap-2.5 text-sm text-brand-gray/85">
// // //                 <FiCheck className="mt-0.5 shrink-0" style={{ color: accent }} />
// // //                 {f}
// // //               </li>
// // //             ))}
// // //           </ul>
// // //         )}
// // //       </motion.div>
// // //     </motion.div>
// // //   );
// // // }

// // // function chunk(arr, size) {
// // //   const out = [];
// // //   for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
// // //   return out;
// // // }

// // // /* ----------------------------------------------------------------
// // //    Integrations & security — new "more info" section, simple two
// // //    column text list next to one photo.
// // // ------------------------------------------------------------------- */
// // // function UnderTheHood({ product, accent, img }) {
// // //   const integrations = [
// // //     "Slack & Microsoft Teams",
// // //     "Google Workspace & Microsoft 365",
// // //     "Zapier and 4,000+ connected apps",
// // //     "REST API, webhooks & OAuth 2.0",
// // //   ];
// // //   const security = [
// // //     "SOC 2 Type II audited annually",
// // //     "Role-based access control, down to the field level",
// // //     "Full audit trail on every record change",
// // //     "SSO / SAML on Business plans and above",
// // //   ];
// // //   const specs = [
// // //     { icon: FiClock, label: "Support response", value: "Under 2 hours" },
// // //     { icon: FiGlobe, label: "Data residency", value: "US & EU regions" },
// // //     { icon: FiTrendingUp, label: "Time to value", value: "Under 30 days" },
// // //   ];

// // //   return (
// // //     <div className="grid lg:grid-cols-[1fr_1.2fr] gap-12 items-start">
// // //       <motion.div
// // //         variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }}
// // //         className="relative aspect-[4/3] lg:aspect-auto lg:h-full overflow-hidden rounded-2xl"
// // //       >
// // //         <SafeImage src={img} accent={accent} className="h-full w-full" imgClassName="h-full w-full object-cover" />
// // //       </motion.div>

// // //       <div>
// // //         <motion.h2 variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="text-2xl font-bold text-white mb-2">
// // //           Under the hood
// // //         </motion.h2>
// // //         <motion.p variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="text-brand-gray/60 text-sm mb-8 max-w-md">
// // //           The integrations, security controls, and operational specs your IT team will ask about — all included, no add-on licensing.
// // //         </motion.p>

// // //         <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} className="grid sm:grid-cols-2 gap-x-8 gap-y-8 mb-8">
// // //           <div>
// // //             <div className="flex items-center gap-2 mb-3">
// // //               <FiLock className="text-sm" style={{ color: accent }} />
// // //               <h3 className="text-white font-bold text-sm">Integrations</h3>
// // //             </div>
// // //             <ul className="space-y-2">
// // //               {integrations.map((i) => (
// // //                 <motion.li key={i} variants={fadeUp} className="text-sm text-brand-gray/75">{i}</motion.li>
// // //               ))}
// // //             </ul>
// // //           </div>
// // //           <div>
// // //             <div className="flex items-center gap-2 mb-3">
// // //               <FiLock className="text-sm" style={{ color: accent }} />
// // //               <h3 className="text-white font-bold text-sm">Security & compliance</h3>
// // //             </div>
// // //             <ul className="space-y-2">
// // //               {security.map((i) => (
// // //                 <motion.li key={i} variants={fadeUp} className="text-sm text-brand-gray/75">{i}</motion.li>
// // //               ))}
// // //             </ul>
// // //           </div>
// // //         </motion.div>

// // //         <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} className="flex flex-wrap gap-x-8 gap-y-4 border-t border-white/8 pt-6">
// // //           {specs.map((s) => (
// // //             <motion.div key={s.label} variants={fadeUp} className="flex items-center gap-2.5">
// // //               <s.icon className="text-base" style={{ color: accent }} />
// // //               <div>
// // //                 <div className="text-white text-sm font-semibold leading-tight">{s.value}</div>
// // //                 <div className="text-brand-gray/50 text-[11px]">{s.label}</div>
// // //               </div>
// // //             </motion.div>
// // //           ))}
// // //         </motion.div>
// // //       </div>
// // //     </div>
// // //   );
// // // }

// // // /* ----------------------------------------------------------------
// // //    Rollout steps — plain numbered list, no photo needed here so it
// // //    doesn't compete with the page's image budget.
// // // ------------------------------------------------------------------- */
// // // function RolloutSteps({ product, accent }) {
// // //   const steps = [
// // //     { title: "Discovery call", desc: `We map your current workflow against ${product.title}'s modules and agree on a go-live date.` },
// // //     { title: "Configure & migrate", desc: "Your data, roles, and permissions are set up in a sandbox first — nothing touches production until you sign off." },
// // //     { title: "Go live", desc: `Your team starts on ${product.title} with a specialist on hand for the entire first sprint.` },
// // //     { title: "Tune & expand", desc: "Once the basics are second nature, we layer on the modules you held back for phase two." },
// // //   ];
// // //   return (
// // //     <div>
// // //       <motion.h2 variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="text-2xl font-bold text-white mb-10">
// // //         How teams roll it out
// // //       </motion.h2>
// // //       <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} className="grid sm:grid-cols-4 gap-8">
// // //         {steps.map((s, i) => (
// // //           <motion.div key={s.title} variants={fadeUp}>
// // //             <div
// // //               className="h-8 w-8 rounded-full flex items-center justify-center text-xs font-bold mb-4 border"
// // //               style={{ borderColor: `${accent}55`, color: accent }}
// // //             >
// // //               {i + 1}
// // //             </div>
// // //             <h3 className="text-white font-bold text-sm mb-2">{s.title}</h3>
// // //             <p className="text-brand-gray/65 text-xs leading-relaxed">{s.desc}</p>
// // //           </motion.div>
// // //         ))}
// // //       </motion.div>
// // //     </div>
// // //   );
// // // }

// // // /* ----------------------------------------------------------------
// // //    Why choose — one photo, benefits as a simple checklist.
// // // ------------------------------------------------------------------- */
// // // function WhyChoose({ product, accent, img }) {
// // //   return (
// // //     <div className="grid lg:grid-cols-2 gap-12 items-center">
// // //       <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }}>
// // //         <h2 className="text-2xl font-bold text-white mb-6">Why teams choose {product.title}</h2>
// // //         <ul className="space-y-3 mb-8">
// // //           {product.benefits.map((b) => (
// // //             <li key={b} className="flex items-start gap-2.5 text-sm text-brand-gray/85">
// // //               <FiCheck className="mt-0.5 shrink-0" style={{ color: accent }} />
// // //               {b}
// // //             </li>
// // //           ))}
// // //         </ul>
// // //         <Link to="/contact" className="btn-primary">Request a Demo <FiArrowRight /></Link>
// // //       </motion.div>
// // //       <motion.div
// // //         variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }}
// // //         className="relative aspect-[4/3] overflow-hidden rounded-2xl"
// // //       >
// // //         <SafeImage src={img} accent={accent} className="h-full w-full" imgClassName="h-full w-full object-cover" />
// // //       </motion.div>
// // //     </div>
// // //   );
// // // }

// // // /* ----------------------------------------------------------------
// // //    Testimonial — quote over a single photo.
// // // ------------------------------------------------------------------- */
// // // function Testimonial({ product, accent, img }) {
// // //   return (
// // //     <motion.div
// // //       variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }}
// // //       className="relative overflow-hidden rounded-2xl min-h-[300px] flex items-center"
// // //     >
// // //       <SafeImage src={img} accent={accent} className="absolute inset-0 h-full w-full" imgClassName="h-full w-full object-cover" />
// // //       <div className="absolute inset-0 bg-gradient-to-r from-brand-dark via-brand-dark/85 to-brand-dark/25" />
// // //       <div className="relative p-8 sm:p-12 max-w-lg">
// // //         <div className="text-4xl leading-none mb-3" style={{ color: accent }}>&ldquo;</div>
// // //         <p className="text-white text-lg leading-relaxed mb-4">
// // //           Switching to {product.title} cut the number of tools our ops team juggled daily down to
// // //           one login. The rollout was faster than any platform migration we&rsquo;ve done.
// // //         </p>
// // //         <p className="text-brand-gray/60 text-xs tracking-wide uppercase">Operations Lead, mid-market services company</p>
// // //       </div>
// // //     </motion.div>
// // //   );
// // // }

// // // /* ----------------------------------------------------------------
// // //    FAQ
// // // ------------------------------------------------------------------- */
// // // function DEFAULT_FAQS(product) {
// // //   return [
// // //     { q: `Do we need to migrate all our data before going live on ${product.title}?`, a: "No — most teams start with the data that matters most for day one (contacts, open records, active workflows) and migrate the rest in the background during the first sprint." },
// // //     { q: "Can we customize modules after rollout?", a: "Yes. Modules can be reconfigured, added, or turned off at any point — nothing is locked in at the initial setup." },
// // //     { q: "What kind of support is included?", a: "Every plan includes hands-on onboarding support for the first sprint, plus ongoing access to our support team for configuration questions and issues." },
// // //     { q: `Is ${product.title} suitable for a small team, or only larger orgs?`, a: "It scales both directions — small teams use a lean subset of modules, and larger orgs layer on more as they grow, without switching platforms." },
// // //     { q: "What happens if we outgrow our current plan?", a: "You can upgrade mid-cycle with prorated billing — your configuration, data, and integrations carry over automatically, no re-setup required." },
// // //     { q: "Do you offer a trial before we commit?", a: `Yes, most teams run a 14-day sandbox on their own data before deciding — you'll see ${product.title} configured for your actual workflows, not a demo environment.` },
// // //   ];
// // // }

// // // function FaqItem({ item, isOpen, onToggle }) {
// // //   return (
// // //     <div className="border-b border-white/8">
// // //       <button onClick={onToggle} className="flex w-full items-center justify-between gap-4 py-5 text-left">
// // //         <span className="text-sm font-semibold text-white">{item.q}</span>
// // //         <motion.span animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.25 }} className="shrink-0 text-brand-gray/60">
// // //           <FiChevronDown />
// // //         </motion.span>
// // //       </button>
// // //       <AnimatePresence initial={false}>
// // //         {isOpen && (
// // //           <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25, ease: "easeInOut" }} className="overflow-hidden">
// // //             <p className="pb-5 text-sm leading-relaxed text-brand-gray/70">{item.a}</p>
// // //           </motion.div>
// // //         )}
// // //       </AnimatePresence>
// // //     </div>
// // //   );
// // // }

// // // /* ----------------------------------------------------------------
// // //    Related products — simple row list, each with its own photo.
// // // ------------------------------------------------------------------- */
// // // function RelatedRow({ p, img, accent }) {
// // //   return (
// // //     <motion.div variants={fadeUp}>
// // //       <Link to={`/products/${p.slug}`} className="group grid sm:grid-cols-[180px_1fr_auto] gap-5 items-center py-6 border-t border-white/8 first:border-t-0">
// // //         <div className="relative h-28 sm:h-20 overflow-hidden rounded-xl">
// // //           <SafeImage src={p.image || img} alt={p.title} accent={accent} className="h-full w-full" imgClassName="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
// // //         </div>
// // //         <div>
// // //           <div className="flex items-center gap-2 mb-1">
// // //             <Icon name={p.icon} className="text-sm" style={{ color: getAccent(p.slug) }} />
// // //             <h3 className="text-white font-bold text-base group-hover:text-brand-green transition-colors">{p.title}</h3>
// // //           </div>
// // //           <p className="text-brand-gray/55 text-sm">{p.tagline}</p>
// // //         </div>
// // //         <FiArrowRight className="hidden sm:block text-brand-gray/40 group-hover:text-white group-hover:translate-x-1 transition-all" />
// // //       </Link>
// // //     </motion.div>
// // //   );
// // // }

// // // /* ----------------------------------------------------------------
// // //    Page
// // // ------------------------------------------------------------------- */
// // // export default function ProductDetail() {
// // //   const { slug } = useParams();
// // //   const product = getProductBySlug(slug);
// // //   const [openFaq, setOpenFaq] = useState(0);

// // //   if (!product) return <Navigate to="/products" replace />;

// // //   const accent = getAccent(slug);
// // //   const related = products.filter((p) => p.slug !== slug).slice(0, 3);
// // //   const faqs = DEFAULT_FAQS(product);
// // //   const featureChunks = chunk(product.features, Math.max(1, Math.ceil(product.features.length / product.modules.length)));

// // //   // One picker per page render — every image handed out below is
// // //   // guaranteed distinct, no matter how many modules/related items exist.
// // //   const nextImage = makeImagePicker(slug);
// // //   const heroImg = nextImage();
// // //   const moduleImgs = product.modules.map(() => nextImage());
// // //   const underHoodImg = nextImage();
// // //   const whyChooseImg = nextImage();
// // //   const testimonialImg = nextImage();
// // //   const relatedImgs = related.map(() => nextImage());

// // //   return (
// // //     <>
// // //       <ProductHero product={product} accent={accent} heroImg={heroImg} />

// // //       <section className="section-y bg-brand-dark" id="modules">
// // //         <div className="container-x">
// // //           <div className="mb-2">
// // //             {product.modules.map((m, i) => (
// // //               <ModuleRow
// // //                 key={m}
// // //                 index={i}
// // //                 moduleName={m}
// // //                 features={featureChunks[i] || []}
// // //                 accent={accent}
// // //                 img={moduleImgs[i]}
// // //                 reverse={i % 2 === 1}
// // //                 product={product}
// // //               />
// // //             ))}
// // //           </div>

// // //           <div className="py-20 border-t border-white/8">
// // //             <UnderTheHood product={product} accent={accent} img={underHoodImg} />
// // //           </div>

// // //           <div className="py-20 border-t border-white/8">
// // //             <RolloutSteps product={product} accent={accent} />
// // //           </div>

// // //           <div className="py-20 border-t border-white/8">
// // //             <WhyChoose product={product} accent={accent} img={whyChooseImg} />
// // //           </div>

// // //           <div className="py-20 border-t border-white/8">
// // //             <Testimonial product={product} accent={accent} img={testimonialImg} />
// // //           </div>

// // //           <div className="py-20 border-t border-white/8 max-w-3xl">
// // //             <h2 className="text-xl font-bold text-white mb-2">Frequently asked questions</h2>
// // //             <p className="text-brand-gray/60 text-sm mb-6">
// // //               Common questions about rolling out {product.title}. Still unsure about something? Reach out and we&rsquo;ll walk you through it.
// // //             </p>
// // //             <div>
// // //               {faqs.map((item, i) => (
// // //                 <FaqItem key={item.q} item={item} isOpen={openFaq === i} onToggle={() => setOpenFaq(openFaq === i ? -1 : i)} />
// // //               ))}
// // //             </div>
// // //           </div>

// // //           <Link to="/products" className="inline-flex items-center gap-2 text-sm font-semibold text-brand-gray hover:text-brand-green transition-colors mt-4">
// // //             <FiArrowLeft /> Back to all products
// // //           </Link>
// // //         </div>
// // //       </section>

// // //       <section className="section-y bg-brand-dark2">
// // //         <div className="container-x">
// // //           <h2 className="text-xl font-bold text-white mb-2">Related Products</h2>
// // //           <p className="text-brand-gray/60 text-sm mb-4">Other platforms teams pair with {product.title}.</p>
// // //           <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
// // //             {related.map((p, i) => (
// // //               <RelatedRow key={p.slug} p={p} img={relatedImgs[i]} accent={accent} />
// // //             ))}
// // //           </motion.div>
// // //         </div>
// // //       </section>

// // //       <ContactCTA />
// // //     </>
// // //   );
// // // }




// // import { useState } from "react";
// // import { useParams, Link, Navigate } from "react-router-dom";
// // import { motion, AnimatePresence } from "framer-motion";
// // import {
// //   FiCheck, FiArrowRight, FiArrowLeft, FiChevronDown,
// //   FiGlobe, FiLock, FiClock, FiTrendingUp,
// // } from "react-icons/fi";
// // import Icon from "../components/ui/Icon";
// // import ContactCTA from "../components/home/ContactCTA";
// // import { products, getProductBySlug } from "../data/products";

// // /* ----------------------------------------------------------------
// //    Motion presets — used consistently everywhere: things fade + lift
// //    in on scroll, images fade + scale in, and a thin accent underline
// //    draws itself in under every heading. Kept small enough to read as
// //    polish, not distraction.
// // ------------------------------------------------------------------- */
// // const fadeUp = {
// //   hidden: { opacity: 0, y: 16 },
// //   show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
// // };
// // const fadeScale = {
// //   hidden: { opacity: 0, scale: 0.94 },
// //   show: { opacity: 1, scale: 1, transition: { duration: 0.55, ease: "easeOut" } },
// // };
// // const slideFrom = (dir) => ({
// //   hidden: { opacity: 0, x: dir === "left" ? -28 : dir === "right" ? 28 : 0, y: dir ? 0 : 16 },
// //   show: { opacity: 1, x: 0, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
// // });
// // const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.07 } } };

// // /** Heading with a thin accent underline that draws itself in on view. */
// // function Heading({ children, accent, className = "" }) {
// //   return (
// //     <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="mb-3">
// //       <h2 className={`text-2xl sm:text-3xl font-bold text-white ${className}`}>{children}</h2>
// //       <motion.span
// //         initial={{ scaleX: 0 }}
// //         whileInView={{ scaleX: 1 }}
// //         viewport={{ once: true }}
// //         transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }}
// //         className="block h-[3px] w-12 origin-left mt-3 rounded-full"
// //         style={{ backgroundColor: accent }}
// //       />
// //     </motion.div>
// //   );
// // }

// // /* ----------------------------------------------------------------
// //    Brand accent per product
// // ------------------------------------------------------------------- */
// // const ACCENTS = { crm: "#5AAC4C", erp: "#1990D1", lms: "#22D3EE" };
// // const getAccent = (slug) => ACCENTS[slug] || "#5AAC4C";

// // /* ----------------------------------------------------------------
// //    A single large, varied photo pool — a page pulls images forward
// //    one at a time via nextImage(), so nothing on one page repeats.
// // ------------------------------------------------------------------- */
// // const PHOTO_POOL = [
// //   "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80",
// //   "https://images.unsplash.com/photo-1531538606174-0f90ff5dce83?auto=format&fit=crop&w=1200&q=80",
// //   "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80",
// //   "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80",
// //   "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1200&q=80",
// //   "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
// //   "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1200&q=80",
// //   "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80",
// //   "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80",
// //   "https://images.unsplash.com/photo-1487014679447-9f8336841d58?auto=format&fit=crop&w=1200&q=80",
// //   "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=80",
// //   "https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=1200&q=80",
// //   "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1200&q=80",
// //   "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1200&q=80",
// //   "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1200&q=80",
// //   "https://images.unsplash.com/photo-1518186285589-2f7649de83e0?auto=format&fit=crop&w=1200&q=80",
// //   "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
// //   "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=80",
// //   "https://images.unsplash.com/photo-1522252234503-e356532cafd5?auto=format&fit=crop&w=1200&q=80",
// //   "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80",
// // ];

// // function makeImagePicker(seedKey) {
// //   const offset = String(seedKey).split("").reduce((s, c) => s + c.charCodeAt(0), 0) % PHOTO_POOL.length;
// //   let i = 0;
// //   return () => {
// //     const img = PHOTO_POOL[(offset + i) % PHOTO_POOL.length];
// //     i += 1;
// //     return img;
// //   };
// // }

// // /** Image that fades + scales in on view, gently zooms on hover, and
// //  *  falls back to an accent gradient if the remote photo fails. Sized
// //  *  smaller than before via explicit height classes, not full-bleed
// //  *  aspect boxes, so images stay proportionate to the copy beside them. */
// // function ScrollImage({ src, alt = "", accent, heightClass = "h-48 sm:h-56 lg:h-64", rounded = "rounded-2xl" }) {
// //   const [failed, setFailed] = useState(false);
// //   return (
// //     <motion.div
// //       variants={fadeScale}
// //       initial="hidden"
// //       whileInView="show"
// //       viewport={{ once: true, amount: 0.4 }}
// //       className={`relative w-full overflow-hidden ${heightClass} ${rounded}`}
// //     >
// //       {failed ? (
// //         <div className="h-full w-full" style={{ background: `linear-gradient(150deg, #0a1420 0%, ${accent}22 55%, #0a1420 100%)` }} />
// //       ) : (
// //         <img
// //           src={src}
// //           alt={alt}
// //           loading="lazy"
// //           onError={() => setFailed(true)}
// //           className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
// //         />
// //       )}
// //     </motion.div>
// //   );
// // }

// // /* ----------------------------------------------------------------
// //    Hero
// // ------------------------------------------------------------------- */
// // function ProductHero({ product, accent, heroImg }) {
// //   return (
// //     <section className="relative bg-brand-dark border-b border-white/8">
// //       <div className="container-x py-10 sm:py-14">
// //         <div className="grid lg:grid-cols-2 gap-8 lg:gap-10 items-center">
// //           <motion.div variants={stagger} initial="hidden" animate="show">
// //             <motion.div variants={fadeUp} className="mb-4 flex items-center gap-2 text-sm text-brand-gray/60">
// //               <Link to="/products" className="hover:text-brand-green transition-colors">Products</Link>
// //               <span>/</span>
// //               <span className="text-brand-gray/80">{product.title}</span>
// //             </motion.div>

// //             <motion.div
// //               variants={fadeUp}
// //               className="mb-5 inline-flex items-center gap-2 rounded-full border px-3 py-1"
// //               style={{ borderColor: `${accent}55`, backgroundColor: `${accent}18` }}
// //             >
// //               <Icon name={product.icon} className="text-base" style={{ color: accent }} />
// //               <span className="text-sm font-semibold uppercase tracking-wide" style={{ color: accent }}>Platform</span>
// //             </motion.div>

// //             <motion.h1 variants={fadeUp} className="text-5xl sm:text-6xl font-extrabold text-white leading-tight mb-4">
// //               {product.title}
// //             </motion.h1>
// //             <motion.p variants={fadeUp} className="text-xl text-brand-gray/85 mb-3 max-w-lg">
// //               {product.tagline}
// //             </motion.p>
// //             <motion.p variants={fadeUp} className="text-brand-gray/65 text-base leading-relaxed mb-6 max-w-lg">
// //               {product.summary} No bolt-on plugins, no third-party stitching — {product.title} ships
// //               as a single platform your team can be productive on from day one.
// //             </motion.p>

// //             <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-4">
// //               <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.98 }}>
// //                 <Link to="/contact" className="btn-primary">Request a Demo <FiArrowRight /></Link>
// //               </motion.div>
// //               <a href="#modules" className="inline-flex items-center gap-2 text-base font-semibold text-brand-gray hover:text-white transition-colors">
// //                 See what&rsquo;s inside
// //               </a>
// //             </motion.div>

// //             <motion.div variants={fadeUp} className="mt-8 grid grid-cols-3 gap-4 max-w-md border-t border-white/8 pt-5">
// //               {[
// //                 { v: `${product.modules.length}+`, l: "Modules" },
// //                 { v: `${product.features.length}+`, l: "Features" },
// //                 { v: "99.9%", l: "Uptime SLA" },
// //               ].map((s) => (
// //                 <div key={s.l}>
// //                   <div className="text-2xl font-extrabold text-white">{s.v}</div>
// //                   <div className="text-xs uppercase tracking-wide text-brand-gray/55">{s.l}</div>
// //                 </div>
// //               ))}
// //             </motion.div>
// //           </motion.div>

// //           <ScrollImage src={heroImg} alt={product.title} accent={accent} heightClass="h-56 sm:h-72 lg:h-80" rounded="rounded-3xl" />
// //         </div>
// //       </div>
// //     </section>
// //   );
// // }

// // /* ----------------------------------------------------------------
// //    Module row
// // ------------------------------------------------------------------- */
// // const MODULE_BLURB_TEMPLATES = [
// //   (m, product) => `${m} keeps everything your team needs on this front in one screen — no switching tabs or exporting to spreadsheets to get a full picture.`,
// //   (m) => `Set up once and ${m.toLowerCase()} runs itself: automatic updates, clear ownership, and a history you can always trace back through.`,
// //   (m, product) => `${m} is built for the people who touch it daily — fast to open, easy to hand off, and it stays in sync with the rest of ${product.title}.`,
// //   (m) => `Every change inside ${m.toLowerCase()} is logged and visible to the right people automatically, so nothing gets lost between teams.`,
// // ];

// // function ModuleRow({ index, moduleName, features, accent, img, reverse, product }) {
// //   const blurb = MODULE_BLURB_TEMPLATES[index % MODULE_BLURB_TEMPLATES.length];
// //   return (
// //     <motion.div
// //       variants={stagger}
// //       initial="hidden"
// //       whileInView="show"
// //       viewport={{ once: true, amount: 0.3 }}
// //       className={`grid lg:grid-cols-2 gap-7 lg:gap-10 items-center py-8 ${index !== 0 ? "border-t border-white/8" : ""}`}
// //     >
// //       <div className={reverse ? "lg:order-2" : ""}>
// //         <ScrollImage src={img} alt={moduleName} accent={accent} />
// //       </div>

// //       <motion.div variants={fadeUp} className={reverse ? "lg:order-1" : ""}>
// //         <div className="text-sm font-mono tracking-wide mb-2" style={{ color: accent }}>MODULE {String(index + 1).padStart(2, "0")}</div>
// //         <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3">{moduleName}</h3>
// //         <p className="text-brand-gray/70 leading-relaxed text-base mb-4">{blurb(moduleName, product)}</p>
// //         {features?.length > 0 && (
// //           <motion.ul variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }} className="space-y-2.5">
// //             {features.map((f) => (
// //               <motion.li
// //                 key={f}
// //                 variants={fadeUp}
// //                 whileHover={{ x: 4 }}
// //                 className="flex items-start gap-2.5 text-base text-brand-gray/85 border-b border-white/8 pb-2.5 last:border-b-0 transition-colors hover:border-white/20"
// //               >
// //                 <FiCheck className="mt-0.5 shrink-0" style={{ color: accent }} />
// //                 {f}
// //               </motion.li>
// //             ))}
// //           </motion.ul>
// //         )}
// //       </motion.div>
// //     </motion.div>
// //   );
// // }

// // function chunk(arr, size) {
// //   const out = [];
// //   for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
// //   return out;
// // }

// // /* ----------------------------------------------------------------
// //    Under the hood
// // ------------------------------------------------------------------- */
// // function UnderTheHood({ product, accent, img }) {
// //   const integrations = [
// //     "Slack & Microsoft Teams",
// //     "Google Workspace & Microsoft 365",
// //     "Zapier and 4,000+ connected apps",
// //     "REST API, webhooks & OAuth 2.0",
// //   ];
// //   const security = [
// //     "SOC 2 Type II audited annually",
// //     "Role-based access control, down to the field level",
// //     "Full audit trail on every record change",
// //     "SSO / SAML on Business plans and above",
// //   ];
// //   const specs = [
// //     { icon: FiClock, label: "Support response", value: "Under 2 hours" },
// //     { icon: FiGlobe, label: "Data residency", value: "US & EU regions" },
// //     { icon: FiTrendingUp, label: "Time to value", value: "Under 30 days" },
// //   ];

// //   return (
// //     <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-8 lg:gap-10 items-start">
// //       <ScrollImage src={img} accent={accent} heightClass="h-56 sm:h-64 lg:h-full lg:min-h-[380px]" />

// //       <div>
// //         <Heading accent={accent}>Under the hood</Heading>
// //         <motion.p variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="text-brand-gray/65 text-base leading-relaxed mb-7 max-w-md">
// //           The integrations, security controls, and operational specs your IT team will ask about — all included, no add-on licensing.
// //         </motion.p>

// //         <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} className="grid sm:grid-cols-2 gap-x-8 gap-y-6 mb-7">
// //           <div>
// //             <div className="flex items-center gap-2 mb-3">
// //               <FiLock className="text-base" style={{ color: accent }} />
// //               <h3 className="text-white font-bold text-base">Integrations</h3>
// //             </div>
// //             <ul className="space-y-2">
// //               {integrations.map((i) => (
// //                 <motion.li
// //                   key={i}
// //                   variants={fadeUp}
// //                   whileHover={{ x: 3 }}
// //                   className="text-base text-brand-gray/75 border-b border-white/8 pb-2 transition-colors hover:text-white hover:border-white/20"
// //                 >
// //                   {i}
// //                 </motion.li>
// //               ))}
// //             </ul>
// //           </div>
// //           <div>
// //             <div className="flex items-center gap-2 mb-3">
// //               <FiLock className="text-base" style={{ color: accent }} />
// //               <h3 className="text-white font-bold text-base">Security & compliance</h3>
// //             </div>
// //             <ul className="space-y-2">
// //               {security.map((i) => (
// //                 <motion.li
// //                   key={i}
// //                   variants={fadeUp}
// //                   whileHover={{ x: 3 }}
// //                   className="text-base text-brand-gray/75 border-b border-white/8 pb-2 transition-colors hover:text-white hover:border-white/20"
// //                 >
// //                   {i}
// //                 </motion.li>
// //               ))}
// //             </ul>
// //           </div>
// //         </motion.div>

// //         <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} className="flex flex-wrap gap-x-7 gap-y-4 border-t border-white/8 pt-5">
// //           {specs.map((s) => (
// //             <motion.div key={s.label} variants={fadeUp} whileHover={{ y: -2 }} className="flex items-center gap-2.5">
// //               <s.icon className="text-lg" style={{ color: accent }} />
// //               <div>
// //                 <div className="text-white text-base font-semibold leading-tight">{s.value}</div>
// //                 <div className="text-brand-gray/50 text-xs">{s.label}</div>
// //               </div>
// //             </motion.div>
// //           ))}
// //         </motion.div>
// //       </div>
// //     </div>
// //   );
// // }

// // /* ----------------------------------------------------------------
// //    Rollout steps
// // ------------------------------------------------------------------- */
// // function RolloutSteps({ product, accent }) {
// //   const steps = [
// //     { title: "Discovery call", desc: `We map your current workflow against ${product.title}'s modules and agree on a go-live date.` },
// //     { title: "Configure & migrate", desc: "Your data, roles, and permissions are set up in a sandbox first — nothing touches production until you sign off." },
// //     { title: "Go live", desc: `Your team starts on ${product.title} with a specialist on hand for the entire first sprint.` },
// //     { title: "Tune & expand", desc: "Once the basics are second nature, we layer on the modules you held back for phase two." },
// //   ];
// //   return (
// //     <div>
// //       <Heading accent={accent}>How teams roll it out</Heading>
// //       <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8 mt-6">
// //         {steps.map((s, i) => (
// //           <motion.div key={s.title} variants={fadeUp} whileHover={{ y: -3 }}>
// //             <motion.div
// //               initial={{ scale: 0 }}
// //               whileInView={{ scale: 1 }}
// //               viewport={{ once: true }}
// //               transition={{ delay: i * 0.12, type: "spring", stiffness: 260, damping: 16 }}
// //               className="h-9 w-9 rounded-full flex items-center justify-center text-sm font-bold mb-3 border"
// //               style={{ borderColor: `${accent}55`, color: accent }}
// //             >
// //               {i + 1}
// //             </motion.div>
// //             <h3 className="text-white font-bold text-base mb-2">{s.title}</h3>
// //             <p className="text-brand-gray/65 text-sm leading-relaxed">{s.desc}</p>
// //           </motion.div>
// //         ))}
// //       </motion.div>
// //     </div>
// //   );
// // }

// // /* ----------------------------------------------------------------
// //    Why choose
// // ------------------------------------------------------------------- */
// // function WhyChoose({ product, accent, img }) {
// //   return (
// //     <div className="grid lg:grid-cols-2 gap-8 lg:gap-10 items-center">
// //       <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }}>
// //         <Heading accent={accent}>Why teams choose {product.title}</Heading>
// //         <motion.ul variants={stagger} className="space-y-3 my-6">
// //           {product.benefits.map((b) => (
// //             <motion.li key={b} variants={fadeUp} whileHover={{ x: 4 }} className="flex items-start gap-2.5 text-base text-brand-gray/85">
// //               <FiCheck className="mt-0.5 shrink-0" style={{ color: accent }} />
// //               {b}
// //             </motion.li>
// //           ))}
// //         </motion.ul>
// //         <motion.div variants={fadeUp} whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.98 }} className="inline-block">
// //           <Link to="/contact" className="btn-primary">Request a Demo <FiArrowRight /></Link>
// //         </motion.div>
// //       </motion.div>
// //       <ScrollImage src={img} accent={accent} heightClass="h-56 sm:h-64 lg:h-72" />
// //     </div>
// //   );
// // }

// // /* ----------------------------------------------------------------
// //    Testimonial
// // ------------------------------------------------------------------- */
// // function Testimonial({ product, accent, img }) {
// //   const [failed, setFailed] = useState(false);
// //   return (
// //     <motion.div
// //       variants={fadeScale} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }}
// //       className="relative overflow-hidden rounded-2xl min-h-[260px] flex items-center"
// //     >
// //       {failed ? (
// //         <div className="absolute inset-0" style={{ background: `linear-gradient(150deg, #0a1420 0%, ${accent}22 55%, #0a1420 100%)` }} />
// //       ) : (
// //         <img src={img} alt="" onError={() => setFailed(true)} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
// //       )}
// //       <div className="absolute inset-0 bg-gradient-to-r from-brand-dark via-brand-dark/85 to-brand-dark/25" />
// //       <div className="relative p-7 sm:p-10 max-w-lg">
// //         <div className="text-4xl leading-none mb-3" style={{ color: accent }}>&ldquo;</div>
// //         <p className="text-white text-xl leading-relaxed mb-4">
// //           Switching to {product.title} cut the number of tools our ops team juggled daily down to
// //           one login. The rollout was faster than any platform migration we&rsquo;ve done.
// //         </p>
// //         <p className="text-brand-gray/60 text-sm tracking-wide uppercase">Operations Lead, mid-market services company</p>
// //       </div>
// //     </motion.div>
// //   );
// // }

// // /* ----------------------------------------------------------------
// //    FAQ
// // ------------------------------------------------------------------- */
// // function DEFAULT_FAQS(product) {
// //   return [
// //     { q: `Do we need to migrate all our data before going live on ${product.title}?`, a: "No — most teams start with the data that matters most for day one (contacts, open records, active workflows) and migrate the rest in the background during the first sprint." },
// //     { q: "Can we customize modules after rollout?", a: "Yes. Modules can be reconfigured, added, or turned off at any point — nothing is locked in at the initial setup." },
// //     { q: "What kind of support is included?", a: "Every plan includes hands-on onboarding support for the first sprint, plus ongoing access to our support team for configuration questions and issues." },
// //     { q: `Is ${product.title} suitable for a small team, or only larger orgs?`, a: "It scales both directions — small teams use a lean subset of modules, and larger orgs layer on more as they grow, without switching platforms." },
// //     { q: "What happens if we outgrow our current plan?", a: "You can upgrade mid-cycle with prorated billing — your configuration, data, and integrations carry over automatically, no re-setup required." },
// //     { q: "Do you offer a trial before we commit?", a: `Yes, most teams run a 14-day sandbox on their own data before deciding — you'll see ${product.title} configured for your actual workflows, not a demo environment.` },
// //   ];
// // }

// // function FaqItem({ item, isOpen, onToggle }) {
// //   return (
// //     <motion.div variants={fadeUp} className="border-b border-white/8">
// //       <button onClick={onToggle} className="flex w-full items-center justify-between gap-4 py-4 text-left">
// //         <span className="text-base font-semibold text-white">{item.q}</span>
// //         <motion.span animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.25 }} className="shrink-0 text-brand-gray/60">
// //           <FiChevronDown />
// //         </motion.span>
// //       </button>
// //       <AnimatePresence initial={false}>
// //         {isOpen && (
// //           <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25, ease: "easeInOut" }} className="overflow-hidden">
// //             <p className="pb-4 text-base leading-relaxed text-brand-gray/70">{item.a}</p>
// //           </motion.div>
// //         )}
// //       </AnimatePresence>
// //     </motion.div>
// //   );
// // }

// // /* ----------------------------------------------------------------
// //    Related products — proper responsive grid (1 col mobile, 2 col
// //    tablet, 3 col desktop), each tile animates in from alternating
// //    sides instead of everything sliding from one direction.
// // ------------------------------------------------------------------- */
// // function RelatedTile({ p, img, accent, index }) {
// //   const dir = index % 2 === 0 ? "left" : "right";
// //   return (
// //     <motion.div variants={slideFrom(dir)}>
// //       <Link to={`/products/${p.slug}`} className="group block">
// //         <ScrollImage src={p.image || img} alt={p.title} accent={accent} heightClass="h-40 sm:h-44" />
// //         <div className="mt-3 flex items-center gap-2">
// //           <Icon name={p.icon} className="text-base" style={{ color: getAccent(p.slug) }} />
// //           <h3 className="text-white font-bold text-lg group-hover:text-brand-green transition-colors">{p.title}</h3>
// //           <FiArrowRight className="ml-auto text-brand-gray/40 group-hover:text-white group-hover:translate-x-1 transition-all" />
// //         </div>
// //         <p className="text-brand-gray/55 text-sm mt-1">{p.tagline}</p>
// //       </Link>
// //     </motion.div>
// //   );
// // }

// // /* ----------------------------------------------------------------
// //    Page
// // ------------------------------------------------------------------- */
// // export default function ProductDetail() {
// //   const { slug } = useParams();
// //   const product = getProductBySlug(slug);
// //   const [openFaq, setOpenFaq] = useState(0);

// //   if (!product) return <Navigate to="/products" replace />;

// //   const accent = getAccent(slug);
// //   const related = products.filter((p) => p.slug !== slug).slice(0, 3);
// //   const faqs = DEFAULT_FAQS(product);
// //   const featureChunks = chunk(product.features, Math.max(1, Math.ceil(product.features.length / product.modules.length)));

// //   const nextImage = makeImagePicker(slug);
// //   const heroImg = nextImage();
// //   const moduleImgs = product.modules.map(() => nextImage());
// //   const underHoodImg = nextImage();
// //   const whyChooseImg = nextImage();
// //   const testimonialImg = nextImage();
// //   const relatedImgs = related.map(() => nextImage());

// //   return (
// //     <>
// //       <ProductHero product={product} accent={accent} heroImg={heroImg} />

// //       <section className="section-y bg-brand-dark" id="modules">
// //         <div className="container-x">
// //           <div>
// //             {product.modules.map((m, i) => (
// //               <ModuleRow
// //                 key={m}
// //                 index={i}
// //                 moduleName={m}
// //                 features={featureChunks[i] || []}
// //                 accent={accent}
// //                 img={moduleImgs[i]}
// //                 reverse={i % 2 === 1}
// //                 product={product}
// //               />
// //             ))}
// //           </div>

// //           <div className="py-12 sm:py-14 border-t border-white/8">
// //             <UnderTheHood product={product} accent={accent} img={underHoodImg} />
// //           </div>

// //           <div className="py-12 sm:py-14 border-t border-white/8">
// //             <RolloutSteps product={product} accent={accent} />
// //           </div>

// //           <div className="py-12 sm:py-14 border-t border-white/8">
// //             <WhyChoose product={product} accent={accent} img={whyChooseImg} />
// //           </div>

// //           <div className="py-12 sm:py-14 border-t border-white/8">
// //             <Testimonial product={product} accent={accent} img={testimonialImg} />
// //           </div>

// //           <div className="py-12 sm:py-14 border-t border-white/8 max-w-3xl">
// //             <Heading accent={accent}>Frequently asked questions</Heading>
// //             <p className="text-brand-gray/60 text-base mb-5">
// //               Common questions about rolling out {product.title}. Still unsure about something? Reach out and we&rsquo;ll walk you through it.
// //             </p>
// //             <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.1 }}>
// //               {faqs.map((item, i) => (
// //                 <FaqItem key={item.q} item={item} isOpen={openFaq === i} onToggle={() => setOpenFaq(openFaq === i ? -1 : i)} />
// //               ))}
// //             </motion.div>
// //           </div>

// //           <Link to="/products" className="inline-flex items-center gap-2 text-base font-semibold text-brand-gray hover:text-brand-green transition-colors mt-2">
// //             <FiArrowLeft /> Back to all products
// //           </Link>
// //         </div>
// //       </section>

// //       <section className="section-y bg-brand-dark2">
// //         <div className="container-x">
// //           <Heading accent={accent}>Related Products</Heading>
// //           <p className="text-brand-gray/60 text-base mb-6">Other platforms teams pair with {product.title}.</p>
// //           <motion.div
// //             variants={stagger}
// //             initial="hidden"
// //             whileInView="show"
// //             viewport={{ once: true, amount: 0.15 }}
// //             className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
// //           >
// //             {related.map((p, i) => (
// //               <RelatedTile key={p.slug} p={p} img={relatedImgs[i]} accent={accent} index={i} />
// //             ))}
// //           </motion.div>
// //         </div>
// //       </section>

// //       <ContactCTA />
// //     </>
// //   );
// // }


// import { useState, Fragment } from "react";
// import { useParams, Link, Navigate } from "react-router-dom";
// import { motion, AnimatePresence } from "framer-motion";
// import {
//   FiCheck, FiArrowRight, FiArrowLeft, FiChevronDown,
//   FiGlobe, FiLock, FiClock, FiTrendingUp,
// } from "react-icons/fi";
// import Icon from "../components/ui/Icon";
// import ContactCTA from "../components/home/ContactCTA";
// import { products, getProductBySlug } from "../data/products";

// /* ----------------------------------------------------------------
//    Motion presets. Viewport triggers use a generous amount/margin
//    (fire as soon as a sliver is visible, well before center-screen)
//    so content never gets stuck hidden — the earlier bug where text
//    only appeared after a hard refresh was caused by requiring 40% of
//    a tall block to be visible before it would animate in; on a
//    client-side route change the observer could settle in a state
//    where that never happened. Lower thresholds fix it reliably.
// ------------------------------------------------------------------- */
// const VIEW = { once: true, amount: 0.1, margin: "0px 0px -60px 0px" };

// const fadeUp = {
//   hidden: { opacity: 0, y: 16 },
//   show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
// };
// const fadeScale = {
//   hidden: { opacity: 0, scale: 0.94 },
//   show: { opacity: 1, scale: 1, transition: { duration: 0.55, ease: "easeOut" } },
// };
// const slideFrom = (dir) => ({
//   hidden: { opacity: 0, x: dir === "left" ? -28 : dir === "right" ? 28 : 0, y: dir ? 0 : 16 },
//   show: { opacity: 1, x: 0, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
// });
// const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.07 } } };

// /** Heading with a thin accent underline that draws itself in on view. */
// function Heading({ children, accent, className = "" }) {
//   return (
//     <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={VIEW} className="mb-3">
//       <h2 className={`text-3xl sm:text-4xl font-bold text-white ${className}`}>{children}</h2>
//       <motion.span
//         initial={{ scaleX: 0 }}
//         whileInView={{ scaleX: 1 }}
//         viewport={VIEW}
//         transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }}
//         className="block h-[3px] w-14 origin-left mt-3 rounded-full"
//         style={{ backgroundColor: accent }}
//       />
//     </motion.div>
//   );
// }

// /* ----------------------------------------------------------------
//    Brand accent per product
// ------------------------------------------------------------------- */
// const ACCENTS = { crm: "#5AAC4C", erp: "#1990D1", lms: "#22D3EE" };
// const getAccent = (slug) => ACCENTS[slug] || "#5AAC4C";

// /* ----------------------------------------------------------------
//    Photo pool — a page pulls images forward one at a time via
//    nextImage(), so nothing on one page repeats.
// ------------------------------------------------------------------- */
// const PHOTO_POOL = [
//   "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80",
//   "https://images.unsplash.com/photo-1531538606174-0f90ff5dce83?auto=format&fit=crop&w=1200&q=80",
//   "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80",
//   "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80",
//   "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1200&q=80",
//   "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
//   "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1200&q=80",
//   "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80",
//   "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80",
//   "https://images.unsplash.com/photo-1487014679447-9f8336841d58?auto=format&fit=crop&w=1200&q=80",
//   "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=80",
//   "https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=1200&q=80",
//   "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1200&q=80",
//   "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1200&q=80",
//   "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1200&q=80",
//   "https://images.unsplash.com/photo-1518186285589-2f7649de83e0?auto=format&fit=crop&w=1200&q=80",
//   "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
//   "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=80",
//   "https://images.unsplash.com/photo-1522252234503-e356532cafd5?auto=format&fit=crop&w=1200&q=80",
//   "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80",
// ];

// function makeImagePicker(seedKey) {
//   const offset = String(seedKey).split("").reduce((s, c) => s + c.charCodeAt(0), 0) % PHOTO_POOL.length;
//   let i = 0;
//   return () => {
//     const img = PHOTO_POOL[(offset + i) % PHOTO_POOL.length];
//     i += 1;
//     return img;
//   };
// }

// /** Image that fades + scales in on view, with an accent border that
//  *  draws itself in around the frame a beat after the photo, then
//  *  glows brighter on hover. Falls back to an accent gradient if the
//  *  remote photo fails to load. */
// function ScrollImage({ src, alt = "", accent, heightClass = "h-48 sm:h-56 lg:h-64", rounded = "rounded-2xl" }) {
//   const [failed, setFailed] = useState(false);
//   return (
//     <motion.div
//       variants={fadeScale}
//       initial="hidden"
//       whileInView="show"
//       viewport={VIEW}
//       whileHover="hover"
//       className={`group relative w-full overflow-hidden ${heightClass} ${rounded}`}
//     >
//       {failed ? (
//         <div className="h-full w-full" style={{ background: `linear-gradient(150deg, #0a1420 0%, ${accent}22 55%, #0a1420 100%)` }} />
//       ) : (
//         <img
//           src={src}
//           alt={alt}
//           loading="lazy"
//           onError={() => setFailed(true)}
//           className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
//         />
//       )}
//       {/* animated border frame */}
//       <motion.div
//         aria-hidden="true"
//         initial={{ opacity: 0, scale: 1.06 }}
//         animate={{ opacity: 1, scale: 1 }}
//         transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
//         variants={{ hover: { opacity: 1 } }}
//         className={`pointer-events-none absolute inset-0 ${rounded} border-2 transition-shadow duration-300`}
//         style={{ borderColor: `${accent}80`, boxShadow: `0 0 0 0 ${accent}00` }}
//       />
//       <motion.div
//         aria-hidden="true"
//         className={`pointer-events-none absolute inset-0 ${rounded} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
//         style={{ boxShadow: `0 0 0 3px ${accent}55, 0 0 24px ${accent}40` }}
//       />
//     </motion.div>
//   );
// }

// /* ----------------------------------------------------------------
//    Hero
// ------------------------------------------------------------------- */
// function ProductHero({ product, accent, heroImg }) {
//   return (
//     <section className="relative bg-brand-dark border-b border-white/8">
//       <div className="container-x py-10 sm:py-14">
//         <div className="grid lg:grid-cols-2 gap-8 lg:gap-10 items-center">
//           <motion.div variants={stagger} initial="hidden" animate="show">
//             <motion.div variants={fadeUp} className="mb-4 flex items-center gap-2 text-base text-brand-gray/60">
//               <Link to="/products" className="hover:text-brand-green transition-colors">Products</Link>
//               <span>/</span>
//               <span className="text-brand-gray/80">{product.title}</span>
//             </motion.div>

//             <motion.div
//               variants={fadeUp}
//               className="mb-5 inline-flex items-center gap-2 rounded-full border px-3 py-1"
//               style={{ borderColor: `${accent}55`, backgroundColor: `${accent}18` }}
//             >
//               <Icon name={product.icon} className="text-base" style={{ color: accent }} />
//               <span className="text-sm font-semibold uppercase tracking-wide" style={{ color: accent }}>Platform</span>
//             </motion.div>

//             <motion.h1 variants={fadeUp} className="text-5xl sm:text-7xl font-extrabold text-white leading-tight mb-5">
//               {product.title}
//             </motion.h1>
//             <motion.p variants={fadeUp} className="text-2xl text-brand-gray/85 mb-4 max-w-lg">
//               {product.tagline}
//             </motion.p>
//             <motion.p variants={fadeUp} className="text-brand-gray/65 text-lg leading-relaxed mb-6 max-w-lg">
//               {product.summary} No bolt-on plugins, no third-party stitching — {product.title} ships
//               as a single platform your team can be productive on from day one.
//             </motion.p>

//             <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-4">
//               <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.98 }}>
//                 <Link to="/contact" className="btn-primary">Request a Demo <FiArrowRight /></Link>
//               </motion.div>
//               <a href="#modules" className="inline-flex items-center gap-2 text-lg font-semibold text-brand-gray hover:text-white transition-colors">
//                 See what&rsquo;s inside
//               </a>
//             </motion.div>

//             <motion.div variants={fadeUp} className="mt-8 grid grid-cols-3 gap-4 max-w-md border-t border-white/8 pt-5">
//               {[
//                 { v: `${product.modules.length}+`, l: "Modules" },
//                 { v: `${product.features.length}+`, l: "Features" },
//                 { v: "99.9%", l: "Uptime SLA" },
//               ].map((s) => (
//                 <div key={s.l}>
//                   <div className="text-3xl font-extrabold text-white">{s.v}</div>
//                   <div className="text-sm uppercase tracking-wide text-brand-gray/55">{s.l}</div>
//                 </div>
//               ))}
//             </motion.div>
//           </motion.div>

//           <ScrollImage src={heroImg} alt={product.title} accent={accent} heightClass="h-56 sm:h-72 lg:h-80" rounded="rounded-3xl" />
//         </div>
//       </div>
//     </section>
//   );
// }

// /* ----------------------------------------------------------------
//    Module row
// ------------------------------------------------------------------- */
// const MODULE_BLURB_TEMPLATES = [
//   (m, product) => `${m} keeps everything your team needs on this front in one screen — no switching tabs or exporting to spreadsheets to get a full picture.`,
//   (m) => `Set up once and ${m.toLowerCase()} runs itself: automatic updates, clear ownership, and a history you can always trace back through.`,
//   (m, product) => `${m} is built for the people who touch it daily — fast to open, easy to hand off, and it stays in sync with the rest of ${product.title}.`,
//   (m) => `Every change inside ${m.toLowerCase()} is logged and visible to the right people automatically, so nothing gets lost between teams.`,
// ];

// function ModuleRow({ index, moduleName, features, accent, img, reverse, product }) {
//   const blurb = MODULE_BLURB_TEMPLATES[index % MODULE_BLURB_TEMPLATES.length];
//   return (
//     <motion.div
//       variants={stagger}
//       initial="hidden"
//       whileInView="show"
//       viewport={VIEW}
//       className={`grid lg:grid-cols-2 gap-7 lg:gap-10 items-center py-8 ${index !== 0 ? "border-t border-white/8" : ""}`}
//     >
//       <div className={reverse ? "lg:order-2" : ""}>
//         <ScrollImage src={img} alt={moduleName} accent={accent} />
//       </div>

//       <motion.div variants={fadeUp} className={reverse ? "lg:order-1" : ""}>
//         <div className="text-base font-mono tracking-wide mb-2" style={{ color: accent }}>MODULE {String(index + 1).padStart(2, "0")}</div>
//         <h3 className="text-3xl font-bold text-white mb-3">{moduleName}</h3>
//         <p className="text-brand-gray/70 leading-relaxed text-lg mb-4">{blurb(moduleName, product)}</p>
//         {features?.length > 0 && (
//           <motion.ul variants={stagger} initial="hidden" whileInView="show" viewport={VIEW} className="space-y-2.5">
//             {features.map((f) => (
//               <motion.li
//                 key={f}
//                 variants={fadeUp}
//                 whileHover={{ x: 4 }}
//                 className="flex items-start gap-2.5 text-lg text-brand-gray/85 border-b border-white/8 pb-2.5 last:border-b-0 transition-colors hover:border-white/20"
//               >
//                 <FiCheck className="mt-1 shrink-0" style={{ color: accent }} />
//                 {f}
//               </motion.li>
//             ))}
//           </motion.ul>
//         )}
//       </motion.div>
//     </motion.div>
//   );
// }

// function chunk(arr, size) {
//   const out = [];
//   for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
//   return out;
// }

// /* ----------------------------------------------------------------
//    Under the hood
// ------------------------------------------------------------------- */
// function UnderTheHood({ product, accent, img }) {
//   const integrations = [
//     "Slack & Microsoft Teams",
//     "Google Workspace & Microsoft 365",
//     "Zapier and 4,000+ connected apps",
//     "REST API, webhooks & OAuth 2.0",
//   ];
//   const security = [
//     "SOC 2 Type II audited annually",
//     "Role-based access control, down to the field level",
//     "Full audit trail on every record change",
//     "SSO / SAML on Business plans and above",
//   ];
//   const specs = [
//     { icon: FiClock, label: "Support response", value: "Under 2 hours" },
//     { icon: FiGlobe, label: "Data residency", value: "US & EU regions" },
//     { icon: FiTrendingUp, label: "Time to value", value: "Under 30 days" },
//   ];

//   return (
//     <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-8 lg:gap-10 items-start">
//       <ScrollImage src={img} accent={accent} heightClass="h-56 sm:h-64 lg:h-full lg:min-h-[380px]" />

//       <div>
//         <Heading accent={accent}>Under the hood</Heading>
//         <motion.p variants={fadeUp} initial="hidden" whileInView="show" viewport={VIEW} className="text-brand-gray/65 text-lg leading-relaxed mb-7 max-w-md">
//           The integrations, security controls, and operational specs your IT team will ask about — all included, no add-on licensing.
//         </motion.p>

//         <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={VIEW} className="grid sm:grid-cols-2 gap-x-8 gap-y-6 mb-7">
//           <div>
//             <div className="flex items-center gap-2 mb-3">
//               <FiLock className="text-lg" style={{ color: accent }} />
//               <h3 className="text-white font-bold text-lg">Integrations</h3>
//             </div>
//             <ul className="space-y-2">
//               {integrations.map((i) => (
//                 <motion.li
//                   key={i}
//                   variants={fadeUp}
//                   whileHover={{ x: 3 }}
//                   className="text-lg text-brand-gray/75 border-b border-white/8 pb-2 transition-colors hover:text-white hover:border-white/20"
//                 >
//                   {i}
//                 </motion.li>
//               ))}
//             </ul>
//           </div>
//           <div>
//             <div className="flex items-center gap-2 mb-3">
//               <FiLock className="text-lg" style={{ color: accent }} />
//               <h3 className="text-white font-bold text-lg">Security & compliance</h3>
//             </div>
//             <ul className="space-y-2">
//               {security.map((i) => (
//                 <motion.li
//                   key={i}
//                   variants={fadeUp}
//                   whileHover={{ x: 3 }}
//                   className="text-lg text-brand-gray/75 border-b border-white/8 pb-2 transition-colors hover:text-white hover:border-white/20"
//                 >
//                   {i}
//                 </motion.li>
//               ))}
//             </ul>
//           </div>
//         </motion.div>

//         <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={VIEW} className="flex flex-wrap gap-x-7 gap-y-4 border-t border-white/8 pt-5">
//           {specs.map((s) => (
//             <motion.div key={s.label} variants={fadeUp} whileHover={{ y: -2 }} className="flex items-center gap-2.5">
//               <s.icon className="text-xl" style={{ color: accent }} />
//               <div>
//                 <div className="text-white text-lg font-semibold leading-tight">{s.value}</div>
//                 <div className="text-brand-gray/50 text-sm">{s.label}</div>
//               </div>
//             </motion.div>
//           ))}
//         </motion.div>
//       </div>
//     </div>
//   );
// }

// /* ----------------------------------------------------------------
//    Rollout steps
// ------------------------------------------------------------------- */
// function RolloutSteps({ product, accent }) {
//   const steps = [
//     { title: "Discovery call", desc: `We map your current workflow against ${product.title}'s modules and agree on a go-live date.` },
//     { title: "Configure & migrate", desc: "Your data, roles, and permissions are set up in a sandbox first — nothing touches production until you sign off." },
//     { title: "Go live", desc: `Your team starts on ${product.title} with a specialist on hand for the entire first sprint.` },
//     { title: "Tune & expand", desc: "Once the basics are second nature, we layer on the modules you held back for phase two." },
//   ];
//   return (
//     <div>
//       <Heading accent={accent}>How teams roll it out</Heading>
//       <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={VIEW} className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8 mt-6">
//         {steps.map((s, i) => (
//           <motion.div key={s.title} variants={fadeUp} whileHover={{ y: -3 }}>
//             <motion.div
//               initial={{ scale: 0 }}
//               whileInView={{ scale: 1 }}
//               viewport={VIEW}
//               transition={{ delay: i * 0.12, type: "spring", stiffness: 260, damping: 16 }}
//               className="h-9 w-9 rounded-full flex items-center justify-center text-base font-bold mb-3 border"
//               style={{ borderColor: `${accent}55`, color: accent }}
//             >
//               {i + 1}
//             </motion.div>
//             <h3 className="text-white font-bold text-lg mb-2">{s.title}</h3>
//             <p className="text-brand-gray/65 text-base leading-relaxed">{s.desc}</p>
//           </motion.div>
//         ))}
//       </motion.div>
//     </div>
//   );
// }

// /* ----------------------------------------------------------------
//    Why choose
// ------------------------------------------------------------------- */
// function WhyChoose({ product, accent, img }) {
//   return (
//     <div className="grid lg:grid-cols-2 gap-8 lg:gap-10 items-center">
//       <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={VIEW}>
//         <Heading accent={accent}>Why teams choose {product.title}</Heading>
//         <motion.ul variants={stagger} initial="hidden" whileInView="show" viewport={VIEW} className="space-y-3 my-6">
//           {product.benefits.map((b) => (
//             <motion.li key={b} variants={fadeUp} whileHover={{ x: 4 }} className="flex items-start gap-2.5 text-lg text-brand-gray/85">
//               <FiCheck className="mt-1 shrink-0" style={{ color: accent }} />
//               {b}
//             </motion.li>
//           ))}
//         </motion.ul>
//         <motion.div variants={fadeUp} whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.98 }} className="inline-block">
//           <Link to="/contact" className="btn-primary">Request a Demo <FiArrowRight /></Link>
//         </motion.div>
//       </motion.div>
//       <ScrollImage src={img} accent={accent} heightClass="h-56 sm:h-64 lg:h-72" />
//     </div>
//   );
// }

// /* ----------------------------------------------------------------
//    Testimonial
// ------------------------------------------------------------------- */
// function Testimonial({ product, accent, img }) {
//   const [failed, setFailed] = useState(false);
//   return (
//     <motion.div
//       variants={fadeScale} initial="hidden" whileInView="show" viewport={VIEW}
//       whileHover="hover"
//       className="group relative overflow-hidden rounded-2xl min-h-[260px] flex items-center"
//     >
//       {failed ? (
//         <div className="absolute inset-0" style={{ background: `linear-gradient(150deg, #0a1420 0%, ${accent}22 55%, #0a1420 100%)` }} />
//       ) : (
//         <img src={img} alt="" onError={() => setFailed(true)} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
//       )}
//       <div className="absolute inset-0 bg-gradient-to-r from-brand-dark via-brand-dark/85 to-brand-dark/25" />
//       <motion.div
//         aria-hidden="true"
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         transition={{ delay: 0.3, duration: 0.5 }}
//         className="pointer-events-none absolute inset-0 rounded-2xl border-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
//         style={{ borderColor: `${accent}70`, boxShadow: `0 0 24px ${accent}30` }}
//       />
//       <div className="relative p-7 sm:p-10 max-w-lg">
//         <div className="text-5xl leading-none mb-3" style={{ color: accent }}>&ldquo;</div>
//         <p className="text-white text-2xl leading-relaxed mb-4">
//           Switching to {product.title} cut the number of tools our ops team juggled daily down to
//           one login. The rollout was faster than any platform migration we&rsquo;ve done.
//         </p>
//         <p className="text-brand-gray/60 text-base tracking-wide uppercase">Operations Lead, mid-market services company</p>
//       </div>
//     </motion.div>
//   );
// }

// /* ----------------------------------------------------------------
//    FAQ
// ------------------------------------------------------------------- */
// function DEFAULT_FAQS(product) {
//   return [
//     { q: `Do we need to migrate all our data before going live on ${product.title}?`, a: "No — most teams start with the data that matters most for day one (contacts, open records, active workflows) and migrate the rest in the background during the first sprint." },
//     { q: "Can we customize modules after rollout?", a: "Yes. Modules can be reconfigured, added, or turned off at any point — nothing is locked in at the initial setup." },
//     { q: "What kind of support is included?", a: "Every plan includes hands-on onboarding support for the first sprint, plus ongoing access to our support team for configuration questions and issues." },
//     { q: `Is ${product.title} suitable for a small team, or only larger orgs?`, a: "It scales both directions — small teams use a lean subset of modules, and larger orgs layer on more as they grow, without switching platforms." },
//     { q: "What happens if we outgrow our current plan?", a: "You can upgrade mid-cycle with prorated billing — your configuration, data, and integrations carry over automatically, no re-setup required." },
//     { q: "Do you offer a trial before we commit?", a: `Yes, most teams run a 14-day sandbox on their own data before deciding — you'll see ${product.title} configured for your actual workflows, not a demo environment.` },
//   ];
// }

// function FaqItem({ item, isOpen, onToggle }) {
//   return (
//     <motion.div variants={fadeUp} className="border-b border-white/8">
//       <button onClick={onToggle} className="flex w-full items-center justify-between gap-4 py-4 text-left">
//         <span className="text-lg font-semibold text-white">{item.q}</span>
//         <motion.span animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.25 }} className="shrink-0 text-brand-gray/60">
//           <FiChevronDown className="text-lg" />
//         </motion.span>
//       </button>
//       <AnimatePresence initial={false}>
//         {isOpen && (
//           <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25, ease: "easeInOut" }} className="overflow-hidden">
//             <p className="pb-4 text-lg leading-relaxed text-brand-gray/70">{item.a}</p>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </motion.div>
//   );
// }

// /* ----------------------------------------------------------------
//    Related products
// ------------------------------------------------------------------- */
// function RelatedTile({ p, img, accent, index }) {
//   const dir = index % 2 === 0 ? "left" : "right";
//   return (
//     <motion.div variants={slideFrom(dir)}>
//       <Link to={`/products/${p.slug}`} className="group block">
//         <ScrollImage src={p.image || img} alt={p.title} accent={accent} heightClass="h-40 sm:h-44" />
//         <div className="mt-3 flex items-center gap-2">
//           <Icon name={p.icon} className="text-lg" style={{ color: getAccent(p.slug) }} />
//           <h3 className="text-white font-bold text-xl group-hover:text-brand-green transition-colors">{p.title}</h3>
//           <FiArrowRight className="ml-auto text-brand-gray/40 group-hover:text-white group-hover:translate-x-1 transition-all" />
//         </div>
//         <p className="text-brand-gray/55 text-base mt-1">{p.tagline}</p>
//       </Link>
//     </motion.div>
//   );
// }

// /* ----------------------------------------------------------------
//    Page
// ------------------------------------------------------------------- */
// export default function ProductDetail() {
//   const { slug } = useParams();
//   const product = getProductBySlug(slug);
//   const [openFaq, setOpenFaq] = useState(0);

//   if (!product) return <Navigate to="/products" replace />;

//   const accent = getAccent(slug);
//   const related = products.filter((p) => p.slug !== slug).slice(0, 3);
//   const faqs = DEFAULT_FAQS(product);
//   const featureChunks = chunk(product.features, Math.max(1, Math.ceil(product.features.length / product.modules.length)));

//   const nextImage = makeImagePicker(slug);
//   const heroImg = nextImage();
//   const moduleImgs = product.modules.map(() => nextImage());
//   const underHoodImg = nextImage();
//   const whyChooseImg = nextImage();
//   const testimonialImg = nextImage();
//   const relatedImgs = related.map(() => nextImage());

//   return (
//     // key={slug} forces a full remount when navigating between products
//     // client-side, so every scroll-triggered animation below gets a
//     // fresh IntersectionObserver instead of possibly reusing stale
//     // "already fired" state from the previous product page.
//     <Fragment key={slug}>
//       <ProductHero product={product} accent={accent} heroImg={heroImg} />

//       <section className="section-y bg-brand-dark" id="modules">
//         <div className="container-x">
//           <div>
//             {product.modules.map((m, i) => (
//               <ModuleRow
//                 key={m}
//                 index={i}
//                 moduleName={m}
//                 features={featureChunks[i] || []}
//                 accent={accent}
//                 img={moduleImgs[i]}
//                 reverse={i % 2 === 1}
//                 product={product}
//               />
//             ))}
//           </div>

//           <div className="py-12 sm:py-14 border-t border-white/8">
//             <UnderTheHood product={product} accent={accent} img={underHoodImg} />
//           </div>

//           <div className="py-12 sm:py-14 border-t border-white/8">
//             <RolloutSteps product={product} accent={accent} />
//           </div>

//           <div className="py-12 sm:py-14 border-t border-white/8">
//             <WhyChoose product={product} accent={accent} img={whyChooseImg} />
//           </div>

//           <div className="py-12 sm:py-14 border-t border-white/8">
//             <Testimonial product={product} accent={accent} img={testimonialImg} />
//           </div>

//           <div className="py-12 sm:py-14 border-t border-white/8 max-w-3xl">
//             <Heading accent={accent}>Frequently asked questions</Heading>
//             <p className="text-brand-gray/60 text-lg mb-5">
//               Common questions about rolling out {product.title}. Still unsure about something? Reach out and we&rsquo;ll walk you through it.
//             </p>
//             <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={VIEW}>
//               {faqs.map((item, i) => (
//                 <FaqItem key={item.q} item={item} isOpen={openFaq === i} onToggle={() => setOpenFaq(openFaq === i ? -1 : i)} />
//               ))}
//             </motion.div>
//           </div>

//           <Link to="/products" className="inline-flex items-center gap-2 text-lg font-semibold text-brand-gray hover:text-brand-green transition-colors mt-2">
//             <FiArrowLeft /> Back to all products
//           </Link>
//         </div>
//       </section>

//       <section className="section-y bg-brand-dark2">
//         <div className="container-x">
//           <Heading accent={accent}>Related Products</Heading>
//           <p className="text-brand-gray/60 text-lg mb-6">Other platforms teams pair with {product.title}.</p>
//           <motion.div
//             variants={stagger}
//             initial="hidden"
//             whileInView="show"
//             viewport={VIEW}
//             className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
//           >
//             {related.map((p, i) => (
//               <RelatedTile key={p.slug} p={p} img={relatedImgs[i]} accent={accent} index={i} />
//             ))}
//           </motion.div>
//         </div>
//       </section>

//       <ContactCTA />
//     </Fragment>
//   );
// }



import { useState, Fragment } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiCheck, FiArrowRight, FiArrowLeft, FiChevronDown,
  FiGlobe, FiLock, FiClock, FiTrendingUp,
} from "react-icons/fi";
import Icon from "../components/ui/Icon";
import ContactCTA from "../components/home/ContactCTA";
import { products, getProductBySlug } from "../data/products";

/* ----------------------------------------------------------------
   Motion presets. Viewport triggers use a generous amount/margin
   (fire as soon as a sliver is visible, well before center-screen)
   so content never gets stuck hidden — the earlier bug where text
   only appeared after a hard refresh was caused by requiring 40% of
   a tall block to be visible before it would animate in; on a
   client-side route change the observer could settle in a state
   where that never happened. Lower thresholds fix it reliably.
------------------------------------------------------------------- */
const VIEW = { once: true, amount: 0.1, margin: "0px 0px -60px 0px" };

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};
const fadeScale = {
  hidden: { opacity: 0, scale: 0.94 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.55, ease: "easeOut" } },
};
const slideFrom = (dir) => ({
  hidden: { opacity: 0, x: dir === "left" ? -28 : dir === "right" ? 28 : 0, y: dir ? 0 : 16 },
  show: { opacity: 1, x: 0, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
});
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.07 } } };

/** Heading with a thin accent underline that draws itself in on view. */
function Heading({ children, accent, className = "", center = false }) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={VIEW}
      className={`mb-3 ${center ? "text-center" : ""}`}
    >
      <h2 className={`text-3xl sm:text-4xl font-bold text-white ${className}`}>{children}</h2>
      <motion.span
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={VIEW}
        transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }}
        className={`block h-[3px] w-14 mt-3 rounded-full ${center ? "mx-auto" : "origin-left"}`}
        style={{ backgroundColor: accent }}
      />
    </motion.div>
  );
}

/* ----------------------------------------------------------------
   Brand accent per product
------------------------------------------------------------------- */
const ACCENTS = { crm: "#5AAC4C", erp: "#1990D1", lms: "#22D3EE" };
const getAccent = (slug) => ACCENTS[slug] || "#5AAC4C";

/* ----------------------------------------------------------------
   Image picker — real, curated Unsplash photos, hand-picked per
   product so the subject matter actually matches:
     - CRM  → sales meetings, account reviews, office handshakes
     - ERP  → warehouses, forklifts, pallets, distribution centers
     - LMS  → laptops in class, video lessons, students studying
   Each product has its own fixed list of photo IDs, so CRM/ERP/LMS
   never share an image with each other, and cycling through a
   product's own list means nothing repeats within a single page.
------------------------------------------------------------------- */
const PRODUCT_IMAGES = {
  crm: [
    "https://images.unsplash.com/photo-1766066014237-00645c74e9c6?auto=format&fit=crop&w=1200&q=80", // smiling account rep with headset
    "https://images.unsplash.com/photo-1757405909200-5f19f1f39eae?auto=format&fit=crop&w=1200&q=80", // three people in meeting room reviewing a presentation
    "https://images.unsplash.com/photo-1556740758-90de374c12ad?auto=format&fit=crop&w=1200&q=80", // two colleagues reviewing accounts together
    "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&w=1200&q=80", // person working on a laptop
    "https://images.unsplash.com/photo-1518773553398-650c184e0bb3?auto=format&fit=crop&w=1200&q=80", // monitor showing a dashboard
    "https://images.unsplash.com/photo-1585974738771-84483dd9f89f?auto=format&fit=crop&w=1200&q=80", // laptop open on a desk
    "https://images.unsplash.com/photo-1517292987719-0369a794ec0f?auto=format&fit=crop&w=1200&q=80", // phone beside a laptop, contact syncing
    "https://images.unsplash.com/photo-1622782914767-404fb9ab3f57?auto=format&fit=crop&w=1200&q=80", // person checking a phone for a customer call
    "https://images.unsplash.com/photo-1542626991-cbc4e32524cc?auto=format&fit=crop&w=1200&q=80", // sticky notes on a pipeline/stage board
    "https://images.unsplash.com/photo-1702669010428-0063fa6eb5ed?auto=format&fit=crop&w=1200&q=80", // rep taking a customer call
    "https://images.unsplash.com/photo-1611224885990-ab7363d1f2a9?auto=format&fit=crop&w=1200&q=80", // moving a deal card across stages
    "https://images.unsplash.com/photo-1611224923853-80b023f02d71?auto=format&fit=crop&w=1200&q=80", // organizing lead cards
  ],
  erp: [
    "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?auto=format&fit=crop&w=1200&q=80", // boxes on a warehouse rack
    "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80", // stacked storage bins
    "https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1200&q=80", // large warehouse interior
    "https://images.unsplash.com/photo-1565891741441-64926e441838?auto=format&fit=crop&w=1200&q=80", // aerial view of a distribution yard
    "https://images.unsplash.com/photo-1684695749267-233af13276d0?auto=format&fit=crop&w=1200&q=80", // warehouse filled with boxes
    "https://images.unsplash.com/photo-1664382953403-fc1ac77073a0?auto=format&fit=crop&w=1200&q=80", // two staff walking a warehouse floor
    "https://images.unsplash.com/photo-1586528116022-aeda1613c63d?auto=format&fit=crop&w=1200&q=80", // worker on an industrial catwalk
    "https://images.unsplash.com/photo-1644079446600-219068676743?auto=format&fit=crop&w=1200&q=80", // warehouse shelving rows
    "https://images.unsplash.com/photo-1620388640785-892616248ec8?auto=format&fit=crop&w=1200&q=80", // forklift in a warehouse
    "https://images.unsplash.com/photo-1740914994657-f1cdffdc418e?auto=format&fit=crop&w=1200&q=80", // forklift moving pallets
  ],
  lms: [
    "https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&w=1200&q=80", // laptop near an open book, studying
    "https://images.unsplash.com/photo-1588196749597-9ff075ee6b5b?auto=format&fit=crop&w=1200&q=80", // laptop screen showing a class video call
    "https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&w=1200&q=80", // student on a laptop with headphones
    "https://images.unsplash.com/photo-1616531770192-6eaea74c2456?auto=format&fit=crop&w=1200&q=80", // laptop showing a video lesson
    "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=1200&q=80", // person working through course material
    "https://images.unsplash.com/photo-1484807352052-23338990c6c6?auto=format&fit=crop&w=1200&q=80", // student focused on a laptop
    "https://images.unsplash.com/photo-1516397281156-ca07cf9746fc?auto=format&fit=crop&w=1200&q=80", // laptop and notes side by side
    "https://images.unsplash.com/photo-1597933471507-1ca5765185d8?auto=format&fit=crop&w=1200&q=80", // student using a laptop
    "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1200&q=80", // desk setup for online coursework
  ],
};

function makeImagePicker(seedKey) {
  const pool = PRODUCT_IMAGES[seedKey] || PRODUCT_IMAGES.crm;
  let i = 0;
  return () => {
    const img = pool[i % pool.length];
    i += 1;
    return img;
  };
}

/** Image that fades + scales in on view, with an accent border that
 *  draws itself in around the frame a beat after the photo, then
 *  glows brighter on hover. Falls back to an accent gradient if the
 *  remote photo fails to load. */
function ScrollImage({ src, alt = "", accent, heightClass = "h-48 sm:h-56 lg:h-64", rounded = "rounded-2xl" }) {
  const [failed, setFailed] = useState(false);
  return (
    <motion.div
      variants={fadeScale}
      initial="hidden"
      whileInView="show"
      viewport={VIEW}
      whileHover="hover"
      className={`group relative w-full overflow-hidden ${heightClass} ${rounded}`}
    >
      {failed ? (
        <div className="h-full w-full" style={{ background: `linear-gradient(150deg, #0a1420 0%, ${accent}22 55%, #0a1420 100%)` }} />
      ) : (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      )}
      {/* animated border frame */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 1.06 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
        variants={{ hover: { opacity: 1 } }}
        className={`pointer-events-none absolute inset-0 ${rounded} border-2 transition-shadow duration-300`}
        style={{ borderColor: `${accent}80`, boxShadow: `0 0 0 0 ${accent}00` }}
      />
      <motion.div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 ${rounded} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
        style={{ boxShadow: `0 0 0 3px ${accent}55, 0 0 24px ${accent}40` }}
      />
    </motion.div>
  );
}

/* ----------------------------------------------------------------
   Hero
------------------------------------------------------------------- */
function ProductHero({ product, accent, heroImg }) {
  return (
    <section className="relative bg-brand-dark border-b border-white/8">
      {/* pt-28 clears the header (logo + "Technology Pvt. Ltd." +
          tagline stack to a similar height across breakpoints, not
          just on phones), so we keep the same generous top clearance
          at every screen size instead of shrinking it back down at
          sm:+ like before. */}
      <div className="container-x pt-28 pb-8 sm:pt-28 sm:pb-10">
        <div className="grid lg:grid-cols-2 gap-6 lg:gap-10 items-center">
          <motion.div variants={stagger} initial="hidden" animate="show">
            <motion.div variants={fadeUp} className="mb-4 flex items-center gap-2 text-base text-brand-gray/60">
              <Link to="/products" className="hover:text-brand-green transition-colors">Products</Link>
              <span>/</span>
              <span className="text-brand-gray/80">{product.title}</span>
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="mb-5 inline-flex items-center gap-2 rounded-full border px-3 py-1"
              style={{ borderColor: `${accent}55`, backgroundColor: `${accent}18` }}
            >
              <Icon name={product.icon} className="text-base" style={{ color: accent }} />
              <span className="text-sm font-semibold uppercase tracking-wide" style={{ color: accent }}>Platform</span>
            </motion.div>

            <motion.h1 variants={fadeUp} className="text-4xl sm:text-5xl lg:text-7xl font-extrabold text-white leading-tight mb-5">
              {product.title}
            </motion.h1>
            <motion.p variants={fadeUp} className="text-xl sm:text-2xl text-brand-gray/85 mb-4 max-w-lg">
              {product.tagline}
            </motion.p>
            <motion.p variants={fadeUp} className="text-brand-gray/65 text-base sm:text-lg leading-relaxed mb-6 max-w-lg">
              {product.summary} No bolt-on plugins, no third-party stitching — {product.title} ships
              as a single platform your team can be productive on from day one.
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-4">
              <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.98 }}>
                <Link to="/contact" className="btn-primary">Request a Demo <FiArrowRight /></Link>
              </motion.div>
              <a href="#modules" className="inline-flex items-center gap-2 text-lg font-semibold text-brand-gray hover:text-white transition-colors">
                See what&rsquo;s inside
              </a>
            </motion.div>

            <motion.div variants={fadeUp} className="mt-6 grid grid-cols-3 gap-4 max-w-md border-t border-white/8 pt-5">
              {[
                { v: `${product.modules.length}+`, l: "Modules" },
                { v: `${product.features.length}+`, l: "Features" },
                { v: "99.9%", l: "Uptime SLA" },
              ].map((s) => (
                <div key={s.l}>
                  <div className="text-2xl sm:text-3xl font-extrabold text-white">{s.v}</div>
                  <div className="text-xs sm:text-sm uppercase tracking-wide text-brand-gray/55">{s.l}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          <ScrollImage src={heroImg} alt={product.title} accent={accent} heightClass="h-56 sm:h-72 lg:h-80" rounded="rounded-3xl" />
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------
   Module row
------------------------------------------------------------------- */
const MODULE_BLURB_TEMPLATES = [
  (m, product) => `${m} keeps everything your team needs on this front in one screen — no switching tabs or exporting to spreadsheets to get a full picture.`,
  (m) => `Set up once and ${m.toLowerCase()} runs itself: automatic updates, clear ownership, and a history you can always trace back through.`,
  (m, product) => `${m} is built for the people who touch it daily — fast to open, easy to hand off, and it stays in sync with the rest of ${product.title}.`,
  (m) => `Every change inside ${m.toLowerCase()} is logged and visible to the right people automatically, so nothing gets lost between teams.`,
];

function ModuleRow({ index, moduleName, features, accent, img, reverse, product }) {
  const blurb = MODULE_BLURB_TEMPLATES[index % MODULE_BLURB_TEMPLATES.length];
  return (
    <motion.div
      variants={stagger}
      initial="hidden"
      whileInView="show"
      viewport={VIEW}
      className={`grid lg:grid-cols-2 gap-6 lg:gap-10 items-center py-6 ${index !== 0 ? "border-t border-white/8" : ""}`}
    >
      <div className={reverse ? "lg:order-2" : ""}>
        <ScrollImage src={img} alt={moduleName} accent={accent} />
      </div>

      <motion.div variants={fadeUp} className={reverse ? "lg:order-1" : ""}>
        <div className="text-base font-mono tracking-wide mb-2" style={{ color: accent }}>MODULE {String(index + 1).padStart(2, "0")}</div>
        <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3">{moduleName}</h3>
        <p className="text-brand-gray/70 leading-relaxed text-base sm:text-lg mb-4">{blurb(moduleName, product)}</p>
        {features?.length > 0 && (
          <motion.ul variants={stagger} initial="hidden" whileInView="show" viewport={VIEW} className="space-y-2.5">
            {features.map((f) => (
              <motion.li
                key={f}
                variants={fadeUp}
                whileHover={{ x: 4 }}
                className="flex items-start gap-2.5 text-base sm:text-lg text-brand-gray/85 border-b border-white/8 pb-2.5 last:border-b-0 transition-colors hover:border-white/20"
              >
                <FiCheck className="mt-1 shrink-0" style={{ color: accent }} />
                {f}
              </motion.li>
            ))}
          </motion.ul>
        )}
      </motion.div>
    </motion.div>
  );
}

function chunk(arr, size) {
  const out = [];
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
  return out;
}

/* ----------------------------------------------------------------
   Under the hood
------------------------------------------------------------------- */
function UnderTheHood({ product, accent, img }) {
  const integrations = [
    "Slack & Microsoft Teams",
    "Google Workspace & Microsoft 365",
    "Zapier and 4,000+ connected apps",
    "REST API, webhooks & OAuth 2.0",
  ];
  const security = [
    "SOC 2 Type II audited annually",
    "Role-based access control, down to the field level",
    "Full audit trail on every record change",
    "SSO / SAML on Business plans and above",
  ];
  const specs = [
    { icon: FiClock, label: "Support response", value: "Under 2 hours" },
    { icon: FiGlobe, label: "Data residency", value: "US & EU regions" },
    { icon: FiTrendingUp, label: "Time to value", value: "Under 30 days" },
  ];

  return (
    <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-6 lg:gap-10 items-start">
      <ScrollImage src={img} accent={accent} heightClass="h-56 sm:h-64 lg:h-full lg:min-h-[380px]" />

      <div>
        <Heading accent={accent}>Under the hood</Heading>
        <motion.p variants={fadeUp} initial="hidden" whileInView="show" viewport={VIEW} className="text-brand-gray/65 text-base sm:text-lg leading-relaxed mb-6 max-w-md">
          The integrations, security controls, and operational specs your IT team will ask about — all included, no add-on licensing.
        </motion.p>

        <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={VIEW} className="grid sm:grid-cols-2 gap-x-8 gap-y-6 mb-6">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <FiLock className="text-lg" style={{ color: accent }} />
              <h3 className="text-white font-bold text-lg">Integrations</h3>
            </div>
            <ul className="space-y-2">
              {integrations.map((i) => (
                <motion.li
                  key={i}
                  variants={fadeUp}
                  whileHover={{ x: 3 }}
                  className="text-base sm:text-lg text-brand-gray/75 border-b border-white/8 pb-2 transition-colors hover:text-white hover:border-white/20"
                >
                  {i}
                </motion.li>
              ))}
            </ul>
          </div>
          <div>
            <div className="flex items-center gap-2 mb-3">
              <FiLock className="text-lg" style={{ color: accent }} />
              <h3 className="text-white font-bold text-lg">Security & compliance</h3>
            </div>
            <ul className="space-y-2">
              {security.map((i) => (
                <motion.li
                  key={i}
                  variants={fadeUp}
                  whileHover={{ x: 3 }}
                  className="text-base sm:text-lg text-brand-gray/75 border-b border-white/8 pb-2 transition-colors hover:text-white hover:border-white/20"
                >
                  {i}
                </motion.li>
              ))}
            </ul>
          </div>
        </motion.div>

        <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={VIEW} className="flex flex-wrap gap-x-7 gap-y-4 border-t border-white/8 pt-5">
          {specs.map((s) => (
            <motion.div key={s.label} variants={fadeUp} whileHover={{ y: -2 }} className="flex items-center gap-2.5">
              <s.icon className="text-xl" style={{ color: accent }} />
              <div>
                <div className="text-white text-lg font-semibold leading-tight">{s.value}</div>
                <div className="text-brand-gray/50 text-sm">{s.label}</div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

/* ----------------------------------------------------------------
   Rollout steps
------------------------------------------------------------------- */
function RolloutSteps({ product, accent }) {
  const steps = [
    { title: "Discovery call", desc: `We map your current workflow against ${product.title}'s modules and agree on a go-live date.` },
    { title: "Configure & migrate", desc: "Your data, roles, and permissions are set up in a sandbox first — nothing touches production until you sign off." },
    { title: "Go live", desc: `Your team starts on ${product.title} with a specialist on hand for the entire first sprint.` },
    { title: "Tune & expand", desc: "Once the basics are second nature, we layer on the modules you held back for phase two." },
  ];
  return (
    <div>
      <Heading accent={accent}>How teams roll it out</Heading>
      <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={VIEW} className="grid grid-cols-2 sm:grid-cols-4 gap-5 sm:gap-8 mt-6">
        {steps.map((s, i) => (
          <motion.div key={s.title} variants={fadeUp} whileHover={{ y: -3 }}>
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={VIEW}
              transition={{ delay: i * 0.12, type: "spring", stiffness: 260, damping: 16 }}
              className="h-9 w-9 rounded-full flex items-center justify-center text-base font-bold mb-3 border"
              style={{ borderColor: `${accent}55`, color: accent }}
            >
              {i + 1}
            </motion.div>
            <h3 className="text-white font-bold text-lg mb-2">{s.title}</h3>
            <p className="text-brand-gray/65 text-sm sm:text-base leading-relaxed">{s.desc}</p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

/* ----------------------------------------------------------------
   Why choose
------------------------------------------------------------------- */
function WhyChoose({ product, accent, img }) {
  return (
    <div className="grid lg:grid-cols-2 gap-6 lg:gap-10 items-center">
      <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={VIEW}>
        <Heading accent={accent}>Why teams choose {product.title}</Heading>
        <motion.ul variants={stagger} initial="hidden" whileInView="show" viewport={VIEW} className="space-y-3 my-6">
          {product.benefits.map((b) => (
            <motion.li key={b} variants={fadeUp} whileHover={{ x: 4 }} className="flex items-start gap-2.5 text-base sm:text-lg text-brand-gray/85">
              <FiCheck className="mt-1 shrink-0" style={{ color: accent }} />
              {b}
            </motion.li>
          ))}
        </motion.ul>
        <motion.div variants={fadeUp} whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.98 }} className="inline-block">
          <Link to="/contact" className="btn-primary">Request a Demo <FiArrowRight /></Link>
        </motion.div>
      </motion.div>
      <ScrollImage src={img} accent={accent} heightClass="h-56 sm:h-64 lg:h-72" />
    </div>
  );
}

/* ----------------------------------------------------------------
   Testimonial
------------------------------------------------------------------- */
function Testimonial({ product, accent, img }) {
  const [failed, setFailed] = useState(false);
  return (
    <motion.div
      variants={fadeScale} initial="hidden" whileInView="show" viewport={VIEW}
      whileHover="hover"
      className="group relative overflow-hidden rounded-2xl min-h-[220px] sm:min-h-[260px] flex items-center"
    >
      {failed ? (
        <div className="absolute inset-0" style={{ background: `linear-gradient(150deg, #0a1420 0%, ${accent}22 55%, #0a1420 100%)` }} />
      ) : (
        <img src={img} alt="" onError={() => setFailed(true)} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
      )}
      <div className="absolute inset-0 bg-gradient-to-r from-brand-dark via-brand-dark/85 to-brand-dark/25" />
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="pointer-events-none absolute inset-0 rounded-2xl border-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ borderColor: `${accent}70`, boxShadow: `0 0 24px ${accent}30` }}
      />
      <div className="relative p-6 sm:p-10 max-w-lg">
        <div className="text-4xl sm:text-5xl leading-none mb-3" style={{ color: accent }}>&ldquo;</div>
        <p className="text-white text-xl sm:text-2xl leading-relaxed mb-4">
          Switching to {product.title} cut the number of tools our ops team juggled daily down to
          one login. The rollout was faster than any platform migration we&rsquo;ve done.
        </p>
        <p className="text-brand-gray/60 text-sm sm:text-base tracking-wide uppercase">Operations Lead, mid-market services company</p>
      </div>
    </motion.div>
  );
}

/* ----------------------------------------------------------------
   FAQ
------------------------------------------------------------------- */
function DEFAULT_FAQS(product) {
  return [
    { q: `Do we need to migrate all our data before going live on ${product.title}?`, a: "No — most teams start with the data that matters most for day one (contacts, open records, active workflows) and migrate the rest in the background during the first sprint." },
    { q: "Can we customize modules after rollout?", a: "Yes. Modules can be reconfigured, added, or turned off at any point — nothing is locked in at the initial setup." },
    { q: "What kind of support is included?", a: "Every plan includes hands-on onboarding support for the first sprint, plus ongoing access to our support team for configuration questions and issues." },
    { q: `Is ${product.title} suitable for a small team, or only larger orgs?`, a: "It scales both directions — small teams use a lean subset of modules, and larger orgs layer on more as they grow, without switching platforms." },
    { q: "What happens if we outgrow our current plan?", a: "You can upgrade mid-cycle with prorated billing — your configuration, data, and integrations carry over automatically, no re-setup required." },
    { q: "Do you offer a trial before we commit?", a: `Yes, most teams run a 14-day sandbox on their own data before deciding — you'll see ${product.title} configured for your actual workflows, not a demo environment.` },
  ];
}

function FaqItem({ item, isOpen, onToggle }) {
  return (
    <motion.div variants={fadeUp} className="border-b border-white/8">
      <button onClick={onToggle} className="flex w-full items-center justify-between gap-4 py-4 text-left">
        <span className="text-base sm:text-lg font-semibold text-white">{item.q}</span>
        <motion.span animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.25 }} className="shrink-0 text-brand-gray/60">
          <FiChevronDown className="text-lg" />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25, ease: "easeInOut" }} className="overflow-hidden">
            <p className="pb-4 text-base sm:text-lg leading-relaxed text-brand-gray/70">{item.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/* ----------------------------------------------------------------
   Related products
------------------------------------------------------------------- */
function RelatedTile({ p, img, accent, index }) {
  const dir = index % 2 === 0 ? "left" : "right";
  return (
    <motion.div variants={slideFrom(dir)}>
      <Link to={`/products/${p.slug}`} className="group block">
        <ScrollImage src={p.image || img} alt={p.title} accent={accent} heightClass="h-40 sm:h-44" />
        <div className="mt-3 flex items-center gap-2">
          <Icon name={p.icon} className="text-lg" style={{ color: getAccent(p.slug) }} />
          <h3 className="text-white font-bold text-xl group-hover:text-brand-green transition-colors">{p.title}</h3>
          <FiArrowRight className="ml-auto text-brand-gray/40 group-hover:text-white group-hover:translate-x-1 transition-all" />
        </div>
        <p className="text-brand-gray/55 text-base mt-1">{p.tagline}</p>
      </Link>
    </motion.div>
  );
}

/* ----------------------------------------------------------------
   Page
------------------------------------------------------------------- */
export default function ProductDetail() {
  const { slug } = useParams();
  const product = getProductBySlug(slug);
  const [openFaq, setOpenFaq] = useState(0);

  if (!product) return <Navigate to="/products" replace />;

  const accent = getAccent(slug);
  const related = products.filter((p) => p.slug !== slug).slice(0, 3);
  const faqs = DEFAULT_FAQS(product);
  const featureChunks = chunk(product.features, Math.max(1, Math.ceil(product.features.length / product.modules.length)));

  // Each product gets its own image namespace (seeded by slug), so
  // CRM / ERP / LMS never share a photo, and nothing repeats within
  // a single page either.
  const nextImage = makeImagePicker(slug);
  const heroImg = nextImage();
  const moduleImgs = product.modules.map(() => nextImage());
  const underHoodImg = nextImage();
  const whyChooseImg = nextImage();
  const testimonialImg = nextImage();
  const relatedImgs = related.map(() => nextImage());

  return (
    // key={slug} forces a full remount when navigating between products
    // client-side, so every scroll-triggered animation below gets a
    // fresh IntersectionObserver instead of possibly reusing stale
    // "already fired" state from the previous product page.
    <Fragment key={slug}>
      <ProductHero product={product} accent={accent} heroImg={heroImg} />

      <section className="section-y bg-brand-dark" id="modules">
        <div className="container-x">
          <div>
            {product.modules.map((m, i) => (
              <ModuleRow
                key={m}
                index={i}
                moduleName={m}
                features={featureChunks[i] || []}
                accent={accent}
                img={moduleImgs[i]}
                reverse={i % 2 === 1}
                product={product}
              />
            ))}
          </div>

          <div className="py-8 sm:py-10 border-t border-white/8">
            <UnderTheHood product={product} accent={accent} img={underHoodImg} />
          </div>

          <div className="py-8 sm:py-10 border-t border-white/8">
            <RolloutSteps product={product} accent={accent} />
          </div>

          <div className="py-8 sm:py-10 border-t border-white/8">
            <WhyChoose product={product} accent={accent} img={whyChooseImg} />
          </div>

          <div className="py-8 sm:py-10 border-t border-white/8">
            <Testimonial product={product} accent={accent} img={testimonialImg} />
          </div>

          {/* Centered FAQ block */}
          <div className="py-8 sm:py-10 border-t border-white/8 max-w-3xl mx-auto">
            <Heading accent={accent} center>Frequently asked questions</Heading>
            <p className="text-brand-gray/60 text-base sm:text-lg mb-5 text-center">
              Common questions about rolling out {product.title}. Still unsure about something? Reach out and we&rsquo;ll walk you through it.
            </p>
            <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={VIEW}>
              {faqs.map((item, i) => (
                <FaqItem key={item.q} item={item} isOpen={openFaq === i} onToggle={() => setOpenFaq(openFaq === i ? -1 : i)} />
              ))}
            </motion.div>
          </div>

          <Link to="/products" className="inline-flex items-center gap-2 text-lg font-semibold text-brand-gray hover:text-brand-green transition-colors mt-2">
            <FiArrowLeft /> Back to all products
          </Link>
        </div>
      </section>

      <section className="section-y bg-brand-dark2">
        <div className="container-x">
          <Heading accent={accent}>Related Products</Heading>
          <p className="text-brand-gray/60 text-lg mb-6">Other platforms teams pair with {product.title}.</p>
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={VIEW}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
          >
            {related.map((p, i) => (
              <RelatedTile key={p.slug} p={p} img={relatedImgs[i]} accent={accent} index={i} />
            ))}
          </motion.div>
        </div>
      </section>

      <ContactCTA />
    </Fragment>
  );
}