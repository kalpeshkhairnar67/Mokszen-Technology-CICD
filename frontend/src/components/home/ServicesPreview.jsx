

// // import { useEffect, useState } from "react";
// // import { Link, useNavigate } from "react-router-dom";
// // import { motion } from "framer-motion";
// // import { FiArrowRight } from "react-icons/fi";
// // import { services } from "../../data/services";
// // import Icon from "../ui/Icon";
// // import SectionHeading from "../ui/SectionHeading";
// // import servicesLogo from "../../assets/transervicelogo.png";

// // function useViewportWidth() {
// //   const [width, setWidth] = useState(
// //     typeof window !== "undefined" ? window.innerWidth : 1280
// //   );
// //   useEffect(() => {
// //     const onResize = () => setWidth(window.innerWidth);
// //     window.addEventListener("resize", onResize);
// //     return () => window.removeEventListener("resize", onResize);
// //   }, []);
// //   return width;
// // }

// // export default function ServicesPreview() {
// //   const featured = services.slice(0, 8);
// //   const total = featured.length;
// //   const [isPaused, setIsPaused] = useState(false);
// //   const width = useViewportWidth();
// //   const isMobile = width < 768;

// //   const radius = width < 1024 ? 240 : 340;

// //   return (
// //     <section className="section-y bg-brand-dark overflow-hidden">
// //       <style>{`
// //         @keyframes orbit-spin {
// //           from { transform: rotate(0deg); }
// //           to { transform: rotate(360deg); }
// //         }
// //         @keyframes orbit-spin-reverse {
// //           from { transform: rotate(0deg); }
// //           to { transform: rotate(-360deg); }
// //         }
// //         .orbit-ring {
// //           animation: orbit-spin 40s linear infinite;
// //         }
// //         .orbit-counter {
// //           animation: orbit-spin-reverse 40s linear infinite;
// //         }
// //         @keyframes services-marquee {
// //           from { transform: translateX(0); }
// //           to { transform: translateX(-50%); }
// //         }
// //         .services-marquee-track {
// //           animation: services-marquee 24s linear infinite;
// //         }
// //         .services-marquee-track.paused {
// //           animation-play-state: paused;
// //         }
// //       `}</style>

// //       <div className="container-x">
// //         <SectionHeading
// //           eyebrow="What We Do"
// //           title="Enterprise services built around your workflow"
// //           subtitle="From CRM to cloud infrastructure — a full-stack technology partner for growing businesses."
// //         />
// //       </div>

// //       {isMobile ? (
// //         /* ---------- MOBILE: auto-scrolling marquee strip, no orbit math ---------- */
// //         <div>
// //           <div className="container-x mb-6 flex items-center justify-center">
// //             <img
// //               src={servicesLogo}
// //               alt="MoksZen Technology"
// //               className="w-32 h-auto object-contain opacity-90 drop-shadow-[0_0_25px_rgba(90,172,76,0.25)]"
// //             />
// //           </div>

// //           <div className="relative overflow-hidden">
// //             {/* edge fades so cards don't hard-cut at the screen edge */}
// //             <div className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-brand-dark to-transparent z-10" />
// //             <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-brand-dark to-transparent z-10" />

// //             <div
// //               className={`services-marquee-track flex w-max gap-4 px-4 ${isPaused ? "paused" : ""}`}
// //               onTouchStart={() => setIsPaused(true)}
// //               onTouchEnd={() => setIsPaused(false)}
// //             >
// //               {/* render the list twice back to back for a seamless infinite loop */}
// //               {[...featured, ...featured].map((s, i) => (
// //                 <div key={`${s.slug}-${i}`} className="shrink-0">
// //                   <ServiceCard s={s} compact />
// //                 </div>
// //               ))}
// //             </div>
// //           </div>
// //         </div>
// //       ) : (
// //         /* ---------- DESKTOP / TABLET: orbit stage ---------- */
// //         <div className="relative mx-auto flex items-center justify-center" style={{ height: radius * 2 + 260 }}>
// //           <motion.div
// //             className="absolute z-0 flex items-center justify-center pointer-events-none"
// //             animate={{ y: [0, -10, 0] }}
// //             transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
// //           >
// //             <img
// //               src={servicesLogo}
// //               alt="MoksZen Technology"
// //               className="w-48 sm:w-60 md:w-72 h-auto object-contain opacity-90 drop-shadow-[0_0_35px_rgba(90,172,76,0.25)]"
// //             />
// //           </motion.div>

// //           <div
// //             className="absolute orbit-ring"
// //             style={{
// //               width: 1,
// //               height: 1,
// //               animationPlayState: isPaused ? "paused" : "running",
// //             }}
// //           >
// //             {featured.map((s, i) => {
// //               const angle = (360 / total) * i;
// //               return (
// //                 <div
// //                   key={s.slug}
// //                   className="absolute"
// //                   style={{
// //                     top: -radius * Math.sin((angle * Math.PI) / 180),
// //                     left: radius * Math.cos((angle * Math.PI) / 180),
// //                     transform: "translate(-50%, -50%)",
// //                   }}
// //                 >
// //                   <div
// //                     className="orbit-counter"
// //                     style={{
// //                       animationPlayState: isPaused ? "paused" : "running",
// //                     }}
// //                     onMouseEnter={() => setIsPaused(true)}
// //                     onMouseLeave={() => setIsPaused(false)}
// //                   >
// //                     <ServiceCard s={s} />
// //                   </div>
// //                 </div>
// //               );
// //             })}
// //           </div>
// //         </div>
// //       )}

// //       <div className="container-x">
// //         <div className="text-center mt-6">
// //           <Link to="/services" className="btn-outline">
// //             View All Services <FiArrowRight />
// //           </Link>
// //         </div>
// //       </div>
// //     </section>
// //   );
// // }

// // function ServiceCard({ s, compact = false }) {
// //   const navigate = useNavigate();

// //   return (
// //     <motion.div
// //       whileHover={{ scale: 1.08 }}
// //       transition={{ duration: 0.3 }}
// //       onClick={() => navigate(`/services/${s.slug}`)}
// //       className={`card-glow group relative rounded-2xl border border-white/8 overflow-hidden flex flex-col justify-end shadow-2xl shadow-black/40 cursor-pointer ${
// //         compact ? "h-[200px] w-[160px]" : "h-[220px] w-[190px] sm:h-[240px] sm:w-[210px]"
// //       }`}
// //     >
// //       <img
// //         src={s.image}
// //         alt={s.title}
// //         loading="lazy"
// //         className="absolute inset-0 h-full w-full object-cover scale-105 group-hover:scale-110 transition-transform duration-500 ease-out"
// //       />

// //       <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/70 to-brand-dark/20 group-hover:from-brand-dark/95 transition-colors duration-500" />

// //       <div className="absolute top-4 left-4 z-10 h-10 w-10 rounded-lg bg-brand-gradient-soft border border-white/10 flex items-center justify-center text-brand-green text-lg group-hover:scale-110 transition-transform duration-300">
// //         <Icon name={s.icon} />
// //       </div>

// //       <div className="relative z-10 p-4">
// //         <h3 className="text-white font-bold text-sm mb-1 transition-colors duration-300 group-hover:text-brand-green">
// //           {s.title}
// //         </h3>

// //         <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-[grid-template-rows] duration-300 ease-out">
// //           <p className="overflow-hidden text-brand-gray/80 text-xs leading-relaxed">
// //             {s.summary}
// //           </p>
// //         </div>

// //         <span className="inline-flex items-center gap-1 text-xs font-semibold text-brand-green mt-2 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
// //           Learn more <FiArrowRight size={12} className="group-hover:translate-x-1 transition-transform duration-300" />
// //         </span>
// //       </div>
// //     </motion.div>
// //   );
// // }




// import { useEffect, useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { motion } from "framer-motion";
// import { FiArrowRight } from "react-icons/fi";
// import { services } from "../../data/services";
// import Icon from "../ui/Icon";
// import SectionHeading from "../ui/SectionHeading";
// import servicesLogo from "../../assets/transervicelogo.png";

// function useViewportWidth() {
//   const [width, setWidth] = useState(
//     typeof window !== "undefined" ? window.innerWidth : 1280
//   );
//   useEffect(() => {
//     const onResize = () => setWidth(window.innerWidth);
//     window.addEventListener("resize", onResize);
//     return () => window.removeEventListener("resize", onResize);
//   }, []);
//   return width;
// }

// export default function ServicesPreview() {
//   const featured = services.slice(0, 8);
//   const total = featured.length;
//   const [isPaused, setIsPaused] = useState(false);
//   const width = useViewportWidth();
//   const isMobile = width < 768;

//   const radius = width < 1024 ? 240 : 340;

//   return (
//     <section className="py-12 bg-brand-dark overflow-hidden">
//       <style>{`
//         @keyframes orbit-spin {
//           from { transform: rotate(0deg); }
//           to { transform: rotate(360deg); }
//         }
//         @keyframes orbit-spin-reverse {
//           from { transform: rotate(0deg); }
//           to { transform: rotate(-360deg); }
//         }
//         .orbit-ring {
//           animation: orbit-spin 40s linear infinite;
//         }
//         .orbit-counter {
//           animation: orbit-spin-reverse 40s linear infinite;
//         }
//         @keyframes services-marquee {
//           from { transform: translateX(0); }
//           to { transform: translateX(-50%); }
//         }
//         .services-marquee-track {
//           animation: services-marquee 24s linear infinite;
//         }
//         .services-marquee-track.paused {
//           animation-play-state: paused;
//         }
//       `}</style>

//       <div className="container-x">
//         <motion.div
//           initial={{ opacity: 0, y: 24 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true, amount: 0.6 }}
//           transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
//         >
//           <SectionHeading
//             eyebrow="What We Do"
//             title="Enterprise services built around your workflow"
//             subtitle="From CRM to cloud infrastructure — a full-stack technology partner for growing businesses."
//           />
//         </motion.div>
//       </div>

//       {isMobile ? (
//         /* ---------- MOBILE: auto-scrolling marquee strip, no orbit math ---------- */
//         <div>
//           <div className="container-x mb-4 flex items-center justify-center">
//             <img
//               src={servicesLogo}
//               alt="MoksZen Technology"
//               className="w-32 h-auto object-contain opacity-90 drop-shadow-[0_0_25px_rgba(90,172,76,0.25)]"
//             />
//           </div>

//           <div className="relative overflow-hidden">
//             <div className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-brand-dark to-transparent z-10" />
//             <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-brand-dark to-transparent z-10" />

//             <div
//               className={`services-marquee-track flex w-max gap-4 px-4 ${isPaused ? "paused" : ""}`}
//               onTouchStart={() => setIsPaused(true)}
//               onTouchEnd={() => setIsPaused(false)}
//             >
//               {[...featured, ...featured].map((s, i) => (
//                 <div key={`${s.slug}-${i}`} className="shrink-0">
//                   <ServiceCard s={s} compact />
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       ) : (
//         /* ---------- DESKTOP / TABLET: orbit stage ---------- */
//         <div className="relative mx-auto flex items-center justify-center" style={{ height: radius * 2 + 200 }}>
//           <motion.div
//             className="absolute z-0 flex items-center justify-center pointer-events-none"
//             animate={{ y: [0, -10, 0] }}
//             transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
//           >
//             <img
//               src={servicesLogo}
//               alt="MoksZen Technology"
//               className="w-48 sm:w-60 md:w-72 h-auto object-contain opacity-90 drop-shadow-[0_0_35px_rgba(90,172,76,0.25)]"
//             />
//           </motion.div>

//           <div
//             className="absolute orbit-ring"
//             style={{
//               width: 1,
//               height: 1,
//               animationPlayState: isPaused ? "paused" : "running",
//             }}
//           >
//             {featured.map((s, i) => {
//               const angle = (360 / total) * i;
//               return (
//                 <div
//                   key={s.slug}
//                   className="absolute"
//                   style={{
//                     top: -radius * Math.sin((angle * Math.PI) / 180),
//                     left: radius * Math.cos((angle * Math.PI) / 180),
//                     transform: "translate(-50%, -50%)",
//                   }}
//                 >
//                   <div
//                     className="orbit-counter"
//                     style={{
//                       animationPlayState: isPaused ? "paused" : "running",
//                     }}
//                     onMouseEnter={() => setIsPaused(true)}
//                     onMouseLeave={() => setIsPaused(false)}
//                   >
//                     <ServiceCard s={s} />
//                   </div>
//                 </div>
//               );
//             })}
//           </div>
//         </div>
//       )}

//       <div className="container-x">
//         <div className="text-center mt-4">
//           <Link to="/services" className="btn-outline">
//             View All Services <FiArrowRight />
//           </Link>
//         </div>
//       </div>
//     </section>
//   );
// }

// function ServiceCard({ s, compact = false }) {
//   const navigate = useNavigate();

//   return (
//     <motion.div
//       whileHover={{ scale: 1.08 }}
//       transition={{ duration: 0.3 }}
//       onClick={() => navigate(`/services/${s.slug}`)}
//       className={`card-glow group relative rounded-2xl border border-white/8 overflow-hidden flex flex-col justify-end shadow-2xl shadow-black/40 cursor-pointer ${
//         compact ? "h-[200px] w-[160px]" : "h-[220px] w-[190px] sm:h-[240px] sm:w-[210px]"
//       }`}
//     >
//       <img
//         src={s.image}
//         alt={s.title}
//         loading="lazy"
//         className="absolute inset-0 h-full w-full object-cover scale-105 group-hover:scale-110 transition-transform duration-500 ease-out"
//       />

//       <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/70 to-brand-dark/20 group-hover:from-brand-dark/95 transition-colors duration-500" />

//       <div className="absolute top-4 left-4 z-10 h-10 w-10 rounded-lg bg-brand-gradient-soft border border-white/10 flex items-center justify-center text-brand-green text-lg group-hover:scale-110 transition-transform duration-300">
//         <Icon name={s.icon} />
//       </div>

//       <div className="relative z-10 p-4">
//         <h3 className="text-white font-bold text-sm mb-1 transition-colors duration-300 group-hover:text-brand-green">
//           {s.title}
//         </h3>

//         <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-[grid-template-rows] duration-300 ease-out">
//           <p className="overflow-hidden text-brand-gray/80 text-xs leading-relaxed">
//             {s.summary}
//           </p>
//         </div>

//         <span className="inline-flex items-center gap-1 text-xs font-semibold text-brand-green mt-2 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
//           Learn more <FiArrowRight size={12} className="group-hover:translate-x-1 transition-transform duration-300" />
//         </span>
//       </div>
//     </motion.div>
//   );
// }



import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";
import { services } from "../../data/services";
import Icon from "../ui/Icon";
import SectionHeading from "../ui/SectionHeading";
import servicesLogo from "../../assets/transervicelogo.png";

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

const EYEBROW_WORDS = "What We Do".split(" ");
const eyebrowWordVariants = {
  hidden: { opacity: 0, y: 16, filter: "blur(4px)" },
  show: (i) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.45, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function ServicesPreview() {
  const featured = services.slice(0, 8);
  const total = featured.length;
  const [isPaused, setIsPaused] = useState(false);
  const width = useViewportWidth();
  const isMobile = width < 768;

  // widened cards need a bit more orbit radius so they don't overlap
  const radius = width < 1024 ? 260 : 380;

  return (
    <section className="py-12 bg-brand-dark overflow-hidden">
      <style>{`
        @keyframes orbit-spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes orbit-spin-reverse {
          from { transform: rotate(0deg); }
          to { transform: rotate(-360deg); }
        }
        .orbit-ring {
          animation: orbit-spin 40s linear infinite;
        }
        .orbit-counter {
          animation: orbit-spin-reverse 40s linear infinite;
        }
        @keyframes services-marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .services-marquee-track {
          animation: services-marquee 24s linear infinite;
        }
        .services-marquee-track.paused {
          animation-play-state: paused;
        }
      `}</style>

      <div className="container-x">
        <div className="text-center mb-2">
          <motion.span
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2.5 rounded-full glass px-5 py-2.5 text-base md:text-lg font-bold text-brand-green"
          >
            <span className="h-2 w-2 rounded-full bg-brand-green animate-pulse" />
            {EYEBROW_WORDS.map((word, i) => (
              <motion.span
                key={`${word}-${i}`}
                custom={i}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.6 }}
                variants={eyebrowWordVariants}
                style={{ display: "inline-block" }}
              >
                {word}
                {i < EYEBROW_WORDS.length - 1 ? "\u00A0" : ""}
              </motion.span>
            ))}
          </motion.span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <SectionHeading
            title="Enterprise services built around your workflow"
            subtitle="From CRM to cloud infrastructure — a full-stack technology partner for growing businesses."
          />
        </motion.div>
      </div>

      {isMobile ? (
        /* ---------- MOBILE: auto-scrolling marquee strip, no orbit math ---------- */
        <div>
          <div className="container-x mb-4 flex items-center justify-center">
            <img
              src={servicesLogo}
              alt="MoksZen Technology"
              className="w-32 h-auto object-contain opacity-90 drop-shadow-[0_0_25px_rgba(90,172,76,0.25)]"
            />
          </div>

          <div className="relative overflow-hidden">
            <div className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-brand-dark to-transparent z-10" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-brand-dark to-transparent z-10" />

            <div
              className={`services-marquee-track flex w-max gap-4 px-4 ${isPaused ? "paused" : ""}`}
              onTouchStart={() => setIsPaused(true)}
              onTouchEnd={() => setIsPaused(false)}
            >
              {[...featured, ...featured].map((s, i) => (
                <div key={`${s.slug}-${i}`} className="shrink-0">
                  <ServiceCard s={s} compact />
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        /* ---------- DESKTOP / TABLET: orbit stage ---------- */
        <div className="relative mx-auto flex items-center justify-center" style={{ height: radius * 2 + 220 }}>
          <motion.div
            className="absolute z-0 flex items-center justify-center pointer-events-none"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          >
            <img
              src={servicesLogo}
              alt="MoksZen Technology"
              className="w-48 sm:w-60 md:w-72 h-auto object-contain opacity-90 drop-shadow-[0_0_35px_rgba(90,172,76,0.25)]"
            />
          </motion.div>

          <div
            className="absolute orbit-ring"
            style={{
              width: 1,
              height: 1,
              animationPlayState: isPaused ? "paused" : "running",
            }}
          >
            {featured.map((s, i) => {
              const angle = (360 / total) * i;
              return (
                <div
                  key={s.slug}
                  className="absolute"
                  style={{
                    top: -radius * Math.sin((angle * Math.PI) / 180),
                    left: radius * Math.cos((angle * Math.PI) / 180),
                    transform: "translate(-50%, -50%)",
                  }}
                >
                  <div
                    className="orbit-counter"
                    style={{
                      animationPlayState: isPaused ? "paused" : "running",
                    }}
                    onMouseEnter={() => setIsPaused(true)}
                    onMouseLeave={() => setIsPaused(false)}
                  >
                    <ServiceCard s={s} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <div className="container-x">
        <div className="text-center mt-4">
          <Link to="/services" className="btn-outline">
            View All Services <FiArrowRight />
          </Link>
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ s, compact = false }) {
  const navigate = useNavigate();

  return (
    <motion.div
      whileHover={{ scale: 1.08 }}
      transition={{ duration: 0.3 }}
      onClick={() => navigate(`/services/${s.slug}`)}
      className={`card-glow group relative rounded-2xl border border-white/8 overflow-hidden flex flex-col justify-end shadow-2xl shadow-black/40 cursor-pointer ${
        compact ? "h-[210px] w-[200px]" : "h-[240px] w-[240px] sm:h-[260px] sm:w-[260px]"
      }`}
    >
      <img
        src={s.image}
        alt={s.title}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover scale-105 group-hover:scale-110 transition-transform duration-500 ease-out"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/70 to-brand-dark/20 group-hover:from-brand-dark/95 transition-colors duration-500" />

      <div className="absolute top-4 left-4 z-10 h-10 w-10 rounded-lg bg-brand-gradient-soft border border-white/10 flex items-center justify-center text-brand-green text-lg group-hover:scale-110 transition-transform duration-300">
        <Icon name={s.icon} />
      </div>

      <div className="relative z-10 p-4">
        <h3 className="text-white font-bold text-sm mb-1 transition-colors duration-300 group-hover:text-brand-green">
          {s.title}
        </h3>

        <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-[grid-template-rows] duration-300 ease-out">
          <p className="overflow-hidden text-brand-gray/80 text-xs leading-relaxed">
            {s.summary}
          </p>
        </div>

        <span className="inline-flex items-center gap-1 text-xs font-semibold text-brand-green mt-2 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
          Learn more <FiArrowRight size={12} className="group-hover:translate-x-1 transition-transform duration-300" />
        </span>
      </div>
    </motion.div>
  );
}