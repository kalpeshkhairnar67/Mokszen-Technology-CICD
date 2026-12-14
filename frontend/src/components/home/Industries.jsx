


// import { motion } from "framer-motion";
// import { industries } from "../../data/misc";
// import Icon from "../ui/Icon";
// import SectionHeading from "../ui/SectionHeading";
// import Reveal from "../ui/Reveal";

// export default function Industries() {
//   return (
//     <section className="section-y bg-brand-dark">
//       <div className="container-x">
//         <SectionHeading eyebrow="Industries" title="Solutions shaped for your sector" align="center" />
//         <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
//           {industries.map((ind, i) => (
//             <Reveal key={ind.title} delay={(i % 3) * 0.08}>
//               <motion.div
//                 whileHover={{ y: -6, rotateX: 4, rotateY: -4, scale: 1.02 }}
//                 transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
//                 style={{ transformStyle: "preserve-3d", perspective: "800px" }}
//                 className="group relative rounded-2xl border border-white/8 p-6 hover:border-brand-green/40 transition-colors h-full overflow-hidden"
//               >
//                 {/* corner glow that appears on hover */}
//                 <div className="absolute -top-8 -right-8 h-24 w-24 rounded-full bg-brand-green/0 group-hover:bg-brand-green/15 blur-2xl transition-colors duration-500" />

//                 <motion.div
//                   whileHover={{ rotate: 8, scale: 1.1 }}
//                   className="h-11 w-11 rounded-lg bg-brand-gradient-soft flex items-center justify-center text-brand-green mb-4 relative z-10"
//                 >
//                   <Icon name={ind.icon} />
//                 </motion.div>
//                 <h3 className="text-white font-bold mb-1.5 relative z-10">{ind.title}</h3>
//                 <p className="text-brand-gray/70 text-sm relative z-10">{ind.desc}</p>
//               </motion.div>
//             </Reveal>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }


import { motion } from "framer-motion";
import { industries } from "../../data/misc";
import Icon from "../ui/Icon";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";

export default function Industries() {
  return (
    <section className="py-12 md:py-16 bg-brand-dark">
      <div className="container-x">
        <SectionHeading eyebrow="Industries" title="Solutions shaped for your sector" align="center" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
          {industries.map((ind, i) => (
            <Reveal key={ind.title} delay={(i % 3) * 0.08}>
              <motion.div
                whileHover={{ y: -6, rotateX: 4, rotateY: -4, scale: 1.02 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformStyle: "preserve-3d", perspective: "800px" }}
                className="group relative rounded-2xl border border-white/8 p-5 hover:border-brand-green/40 transition-colors h-full overflow-hidden"
              >
                {/* corner glow that appears on hover */}
                <div className="absolute -top-8 -right-8 h-24 w-24 rounded-full bg-brand-green/0 group-hover:bg-brand-green/15 blur-2xl transition-colors duration-500" />

                <motion.div
                  whileHover={{ rotate: 8, scale: 1.1 }}
                  className="h-14 w-14 rounded-lg bg-brand-gradient-soft flex items-center justify-center text-brand-green mb-3 relative z-10"
                >
                  <Icon name={ind.icon} className="w-7 h-7" />
                </motion.div>
                <h3 className="text-white font-bold text-2xl mb-1.5 relative z-10">{ind.title}</h3>
                <p className="text-brand-gray/80 text-lg leading-snug relative z-10">{ind.desc}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}