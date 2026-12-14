

// // // import { Swiper, SwiperSlide } from "swiper/react";
// // // import { Autoplay, Pagination } from "swiper/modules";
// // // import { motion } from "framer-motion";
// // // import { FiStar, FiArrowUpRight } from "react-icons/fi";
// // // import { testimonials } from "../../data/misc";
// // // import SectionHeading from "../ui/SectionHeading";
// // // import BorderBeam from "../ui/BorderBeam";
// // // import "swiper/css";
// // // import "swiper/css/pagination";

// // // export default function Testimonials() {
// // //   return (
// // //     <section className="section-y bg-brand-dark2 relative overflow-hidden">
// // //       <div className="absolute top-0 right-0 h-72 w-72 rounded-full bg-brand-blue/10 blur-[110px] pointer-events-none" />
// // //       <div className="container-x relative">
// // //         <SectionHeading eyebrow="Client Voices" title="What our clients say about working with us" />
// // //         <Swiper
// // //           modules={[Autoplay, Pagination]}
// // //           spaceBetween={24}
// // //           slidesPerView={1}
// // //           pagination={{ clickable: true }}
// // //           autoplay={{ delay: 4500, disableOnInteraction: false }}
// // //           breakpoints={{ 768: { slidesPerView: 2 } }}
// // //           className="!pb-14"
// // //         >
// // //           {testimonials.map((t, index) => {
// // //             const CardInner = (
// // //               <BorderBeam duration={8} className="h-full">
// // //                 <motion.div
// // //                   initial={{ opacity: 0, y: 32, scale: 0.96 }}
// // //                   whileInView={{ opacity: 1, y: 0, scale: 1 }}
// // //                   viewport={{ once: true, amount: 0.3 }}
// // //                   transition={{ duration: 0.5, delay: index * 0.08, ease: "easeOut" }}
// // //                   whileHover={{ y: -10, scale: 1.02 }}
// // //                   className="group relative h-full overflow-hidden rounded-2xl border border-white/8 bg-white/[0.03] p-7 flex flex-col transition-shadow duration-300 hover:shadow-[0_20px_50px_-15px_rgba(59,130,246,0.35)] hover:border-brand-blue/30"
// // //                 >
// // //                   {/* Faint logo watermark behind the text */}
// // //                   <img
// // //                     src={t.logo}
// // //                     alt=""
// // //                     aria-hidden="true"
// // //                     loading="lazy"
// // //                     decoding="async"
// // //                     className="pointer-events-none absolute -right-6 -bottom-6 h-40 w-40 object-contain opacity-[0.05] grayscale transition-opacity duration-500 group-hover:opacity-[0.09]"
// // //                   />
// // //                   {/* Header: HD logo badge + name/role */}
// // //                   <div className="relative z-10 mb-5 flex items-center gap-4">
// // //                     <motion.div
// // //                       whileHover={{ rotate: [0, -4, 4, 0], scale: 1.06 }}
// // //                       transition={{ duration: 0.5 }}
// // //                       className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-white p-2.5 shadow-md"
// // //                     >
// // //                       <img
// // //                         src={t.logo}
// // //                         alt={t.role}
// // //                         loading="lazy"
// // //                         decoding="async"
// // //                         className="h-full w-full object-contain"
// // //                       />
// // //                     </motion.div>
// // //                     <div>
// // //                       <p className="text-white font-bold text-sm">{t.name}</p>
// // //                       <p className="text-brand-gray/50 text-xs">{t.role}</p>
// // //                     </div>
// // //                   </div>

// // //                   <motion.div
// // //                     initial={{ opacity: 0 }}
// // //                     whileInView={{ opacity: 1 }}
// // //                     viewport={{ once: true }}
// // //                     transition={{ delay: index * 0.08 + 0.2, duration: 0.4 }}
// // //                     className="relative z-10 flex gap-1 text-brand-blue mb-4"
// // //                   >
// // //                     {Array.from({ length: 5 }).map((_, i) => (
// // //                       <motion.span
// // //                         key={i}
// // //                         initial={{ opacity: 0, scale: 0.5 }}
// // //                         whileInView={{ opacity: 1, scale: 1 }}
// // //                         viewport={{ once: true }}
// // //                         transition={{ delay: index * 0.08 + i * 0.06, duration: 0.3 }}
// // //                       >
// // //                         <FiStar fill="currentColor" />
// // //                       </motion.span>
// // //                     ))}
// // //                   </motion.div>

// // //                   <motion.p
// // //                     initial={{ opacity: 0, y: 8 }}
// // //                     whileInView={{ opacity: 1, y: 0 }}
// // //                     viewport={{ once: true }}
// // //                     transition={{ delay: index * 0.08 + 0.25, duration: 0.4 }}
// // //                     className="relative z-10 text-brand-gray/85 leading-relaxed mb-6 flex-1"
// // //                   >
// // //                     "{t.quote}"
// // //                   </motion.p>

// // //                   {t.link && (
// // //                     <div className="relative z-10 flex items-center gap-1.5 text-xs font-semibold text-brand-blue opacity-0 -translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
// // //                       Visit website <FiArrowUpRight />
// // //                     </div>
// // //                   )}
// // //                 </motion.div>
// // //               </BorderBeam>
// // //             );

// // //             return (
// // //               <SwiperSlide key={t.name}>
// // //                 {t.link ? (
// // //                   <a
// // //                     href={t.link}
// // //                     target="_blank"
// // //                     rel="noopener noreferrer"
// // //                     className="block h-full"
// // //                     aria-label={`Visit ${t.role}`}
// // //                   >
// // //                     {CardInner}
// // //                   </a>
// // //                 ) : (
// // //                   CardInner
// // //                 )}
// // //               </SwiperSlide>
// // //             );
// // //           })}
// // //         </Swiper>
// // //       </div>
// // //     </section>
// // //   );
// // // }



// // import { Swiper, SwiperSlide } from "swiper/react";
// // import { Autoplay, Pagination } from "swiper/modules";
// // import { motion } from "framer-motion";
// // import { FiStar, FiArrowUpRight } from "react-icons/fi";
// // import { testimonials } from "../../data/misc";
// // import SectionHeading from "../ui/SectionHeading";
// // import BorderBeam from "../ui/BorderBeam";
// // import "swiper/css";
// // import "swiper/css/pagination";

// // export default function Testimonials() {
// //   return (
// //     <section className="py-10 md:py-14 bg-brand-dark2 relative overflow-hidden">
// //       <div className="absolute top-0 right-0 h-72 w-72 rounded-full bg-brand-blue/10 blur-[110px] pointer-events-none" />
// //       <div className="container-x relative [&_p:first-child]:text-lg [&_span:first-child]:text-lg">
// //         <SectionHeading eyebrow="Client Voices" title="What our clients say about working with us" />
// //         <Swiper
// //           modules={[Autoplay, Pagination]}
// //           spaceBetween={24}
// //           slidesPerView={1}
// //           pagination={{ clickable: true }}
// //           autoplay={{ delay: 4500, disableOnInteraction: false }}
// //           breakpoints={{ 768: { slidesPerView: 2 } }}
// //           className="!pb-14"
// //         >
// //           {testimonials.map((t, index) => {
// //             const CardInner = (
// //               <BorderBeam duration={8} className="h-full">
// //                 <motion.div
// //                   initial={{ opacity: 0, y: 32, scale: 0.96 }}
// //                   whileInView={{ opacity: 1, y: 0, scale: 1 }}
// //                   viewport={{ once: true, amount: 0.3 }}
// //                   transition={{ duration: 0.5, delay: index * 0.08, ease: "easeOut" }}
// //                   whileHover={{ y: -10, scale: 1.02 }}
// //                   className="group relative h-full overflow-hidden rounded-2xl border border-white/8 bg-white/[0.03] p-7 flex flex-col transition-shadow duration-300 hover:shadow-[0_20px_50px_-15px_rgba(59,130,246,0.35)] hover:border-brand-blue/30"
// //                 >
// //                   {/* Header: name/role (no logo) */}
// //                   <div className="relative z-10 mb-3">
// //                     <p className="text-white font-bold text-sm">{t.name}</p>
// //                     <p className="text-brand-gray/50 text-xs">{t.role}</p>
// //                   </div>

// //                   <motion.div
// //                     initial={{ opacity: 0 }}
// //                     whileInView={{ opacity: 1 }}
// //                     viewport={{ once: true }}
// //                     transition={{ delay: index * 0.08 + 0.2, duration: 0.4 }}
// //                     className="relative z-10 flex gap-1 text-brand-blue mb-3"
// //                   >
// //                     {Array.from({ length: 5 }).map((_, i) => (
// //                       <motion.span
// //                         key={i}
// //                         initial={{ opacity: 0, scale: 0.5 }}
// //                         whileInView={{ opacity: 1, scale: 1 }}
// //                         viewport={{ once: true }}
// //                         transition={{ delay: index * 0.08 + i * 0.06, duration: 0.3 }}
// //                       >
// //                         <FiStar fill="currentColor" />
// //                       </motion.span>
// //                     ))}
// //                   </motion.div>

// //                   <motion.p
// //                     initial={{ opacity: 0, y: 8 }}
// //                     whileInView={{ opacity: 1, y: 0 }}
// //                     viewport={{ once: true }}
// //                     transition={{ delay: index * 0.08 + 0.25, duration: 0.4 }}
// //                     className="relative z-10 text-brand-gray/85 leading-relaxed mb-6 flex-1 text-lg"
// //                   >
// //                     "{t.quote}"
// //                   </motion.p>

// //                   {t.link && (
// //                     <div className="relative z-10 flex items-center gap-1.5 text-xs font-semibold text-brand-blue opacity-0 -translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
// //                       Visit website <FiArrowUpRight />
// //                     </div>
// //                   )}
// //                 </motion.div>
// //               </BorderBeam>
// //             );

// //             return (
// //               <SwiperSlide key={t.name}>
// //                 {t.link ? (
// //                   <a
// //                     href={t.link}
// //                     target="_blank"
// //                     rel="noopener noreferrer"
// //                     className="block h-full"
// //                     aria-label={`Visit ${t.role}`}
// //                   >
// //                     {CardInner}
// //                   </a>
// //                 ) : (
// //                   CardInner
// //                 )}
// //               </SwiperSlide>
// //             );
// //           })}
// //         </Swiper>
// //       </div>
// //     </section>
// //   );
// // }



// import { useState } from "react";
// import { Swiper, SwiperSlide } from "swiper/react";
// import { Autoplay, Pagination } from "swiper/modules";
// import { motion } from "framer-motion";
// import { FiStar, FiArrowUpRight, FiChevronDown } from "react-icons/fi";
// import { testimonials } from "../../data/misc";
// import SectionHeading from "../ui/SectionHeading";
// import BorderBeam from "../ui/BorderBeam";
// import "swiper/css";
// import "swiper/css/pagination";

// function TestimonialCard({ t, index }) {
//   const [expanded, setExpanded] = useState(false);

//   const handleReadMore = (e) => {
//     // Prevent the outer <a> (visit-website link) from firing when the
//     // card itself is wrapped in a link.
//     e.preventDefault();
//     e.stopPropagation();
//     setExpanded((prev) => !prev);
//   };

//   return (
//     <BorderBeam duration={8} className="h-full">
//       <motion.div
//         initial={{ opacity: 0, y: 32, scale: 0.96 }}
//         whileInView={{ opacity: 1, y: 0, scale: 1 }}
//         viewport={{ once: true, amount: 0.3 }}
//         transition={{ duration: 0.5, delay: index * 0.08, ease: "easeOut" }}
//         whileHover={{ y: -10, scale: 1.02 }}
//         className="group relative h-full overflow-hidden rounded-2xl border border-white/8 bg-white/[0.03] p-7 flex flex-col transition-shadow duration-300 hover:shadow-[0_20px_50px_-15px_rgba(59,130,246,0.35)] hover:border-brand-blue/30"
//       >
//         {/* Header: name/role (no logo) */}
//         <div className="relative z-10 mb-3">
//           <p className="text-white font-bold text-sm">{t.name}</p>
//           <p className="text-brand-gray/50 text-xs">{t.role}</p>
//         </div>

//         <motion.div
//           initial={{ opacity: 0 }}
//           whileInView={{ opacity: 1 }}
//           viewport={{ once: true }}
//           transition={{ delay: index * 0.08 + 0.2, duration: 0.4 }}
//           className="relative z-10 flex gap-1 text-brand-blue mb-3"
//         >
//           {Array.from({ length: 5 }).map((_, i) => (
//             <motion.span
//               key={i}
//               initial={{ opacity: 0, scale: 0.5 }}
//               whileInView={{ opacity: 1, scale: 1 }}
//               viewport={{ once: true }}
//               transition={{ delay: index * 0.08 + i * 0.06, duration: 0.3 }}
//             >
//               <FiStar fill="currentColor" />
//             </motion.span>
//           ))}
//         </motion.div>

//         <motion.p
//           initial={{ opacity: 0, y: 8 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ delay: index * 0.08 + 0.25, duration: 0.4 }}
//           className={`relative z-10 text-brand-gray/85 leading-relaxed mb-2 text-lg ${
//             expanded ? "" : "line-clamp-3"
//           }`}
//         >
//           "{t.quote}"
//         </motion.p>

//         <button
//           type="button"
//           onClick={handleReadMore}
//           className="relative z-10 mb-6 flex items-center gap-1 text-xs font-semibold text-brand-blue/90 hover:text-brand-blue transition-colors self-start"
//         >
//           {expanded ? "Read less" : "Read more"}
//           <FiChevronDown
//             className={`transition-transform duration-300 ${expanded ? "rotate-180" : ""}`}
//           />
//         </button>

//         <div className="flex-1" />

//         {t.link && (
//           <div className="relative z-10 flex items-center gap-1.5 text-xs font-semibold text-brand-blue opacity-0 -translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
//             Visit website <FiArrowUpRight />
//           </div>
//         )}
//       </motion.div>
//     </BorderBeam>
//   );
// }

// export default function Testimonials() {
//   return (
//     <section className="py-10 md:py-14 bg-brand-dark2 relative overflow-hidden">
//       <div className="absolute top-0 right-0 h-72 w-72 rounded-full bg-brand-blue/10 blur-[110px] pointer-events-none" />
//       <div className="container-x relative [&_p:first-child]:text-lg [&_span:first-child]:text-lg">
//         <SectionHeading eyebrow="Client Voices" title="What our clients say about working with us" />
//         <Swiper
//           modules={[Autoplay, Pagination]}
//           spaceBetween={24}
//           slidesPerView={1}
//           pagination={{ clickable: true }}
//           autoplay={{ delay: 4500, disableOnInteraction: false }}
//           breakpoints={{ 768: { slidesPerView: 2 } }}
//           className="!pb-14"
//         >
//           {testimonials.map((t, index) => {
//             const CardInner = <TestimonialCard t={t} index={index} />;

//             return (
//               <SwiperSlide key={t.name}>
//                 {t.link ? (
//                   <a
//                     href={t.link}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="block h-full"
//                     aria-label={`Visit ${t.role}`}
//                   >
//                     {CardInner}
//                   </a>
//                 ) : (
//                   CardInner
//                 )}
//               </SwiperSlide>
//             );
//           })}
//         </Swiper>
//       </div>
//     </section>
//   );
// }




import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { motion } from "framer-motion";
import { FiStar, FiChevronDown } from "react-icons/fi";
import { testimonials } from "../../data/misc";
import SectionHeading from "../ui/SectionHeading";
import BorderBeam from "../ui/BorderBeam";
import "swiper/css";
import "swiper/css/pagination";

function TestimonialCard({ t, index }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <BorderBeam duration={8} className="h-full">
      <motion.div
        initial={{ opacity: 0, y: 32, scale: 0.96 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, delay: index * 0.08, ease: "easeOut" }}
        whileHover={{ y: -10, scale: 1.02 }}
        className="group relative h-full overflow-hidden rounded-2xl border border-white/8 bg-white/[0.03] p-7 flex flex-col transition-shadow duration-300 hover:shadow-[0_20px_50px_-15px_rgba(59,130,246,0.35)] hover:border-brand-blue/30"
      >
        {/* Header: name/role (no logo, no link) */}
        <div className="relative z-10 mb-3">
          <p className="text-white font-bold text-sm">{t.name}</p>
          <p className="text-brand-gray/50 text-xs">{t.role}</p>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.08 + 0.2, duration: 0.4 }}
          className="relative z-10 flex gap-1 text-brand-blue mb-3"
        >
          {Array.from({ length: 5 }).map((_, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 + i * 0.06, duration: 0.3 }}
            >
              <FiStar fill="currentColor" />
            </motion.span>
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.08 + 0.25, duration: 0.4 }}
          className={`relative z-10 text-brand-gray/85 leading-relaxed mb-2 text-lg ${
            expanded ? "" : "line-clamp-3"
          }`}
        >
          "{t.quote}"
        </motion.p>

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="relative z-10 mb-2 flex items-center gap-1 text-xs font-semibold text-brand-blue/90 hover:text-brand-blue transition-colors self-start"
        >
          {expanded ? "Read less" : "Read more"}
          <FiChevronDown
            className={`transition-transform duration-300 ${expanded ? "rotate-180" : ""}`}
          />
        </button>

        <div className="flex-1" />
      </motion.div>
    </BorderBeam>
  );
}

export default function Testimonials() {
  return (
    <section className="py-10 md:py-14 bg-brand-dark2 relative overflow-hidden">
      <div className="absolute top-0 right-0 h-72 w-72 rounded-full bg-brand-blue/10 blur-[110px] pointer-events-none" />
      <div className="container-x relative [&_p:first-child]:text-lg [&_span:first-child]:text-lg">
        <SectionHeading eyebrow="Client Voices" title="What our clients say about working with us" />
        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={24}
          slidesPerView={1}
          pagination={{ clickable: true }}
          autoplay={{ delay: 4500, disableOnInteraction: false }}
          breakpoints={{ 768: { slidesPerView: 2 } }}
          className="!pb-14"
        >
          {testimonials.map((t, index) => (
            <SwiperSlide key={t.name}>
              <TestimonialCard t={t} index={index} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}