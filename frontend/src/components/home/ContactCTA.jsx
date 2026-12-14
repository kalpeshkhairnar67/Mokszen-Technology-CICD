


// import { Link } from "react-router-dom";
// import { motion } from "framer-motion";
// import { FiArrowRight } from "react-icons/fi";
// import Reveal from "../ui/Reveal";

// export default function ContactCTA() {
//   return (
//     <section className="py-16 md:py-20 bg-brand-dark2">
//       <div className="container-x">
//         <Reveal direction="zoom">
//           <div className="relative overflow-hidden rounded-3xl bg-brand-gradient p-10 md:p-16 text-center">
//             <motion.div
//               className="absolute -top-10 -right-10 h-52 w-52 rounded-full bg-white/10 blur-2xl"
//               animate={{ scale: [1, 1.3, 1], opacity: [0.6, 1, 0.6] }}
//               transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
//             />
//             <motion.div
//               className="absolute -bottom-16 -left-16 h-64 w-64 rounded-full bg-white/10 blur-2xl"
//               animate={{ scale: [1.2, 1, 1.2], opacity: [0.5, 0.9, 0.5] }}
//               transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
//             />

//             <h2 className="text-2xl md:text-4xl font-bold text-brand-dark mb-4 relative">
//               Ready to build something great together?
//             </h2>
//             <p className="text-brand-dark/80 max-w-xl mx-auto mb-8 relative">
//               Tell us about your project and get a free consultation with our technology team within 24 hours.
//             </p>
//             <motion.div whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.97 }} className="relative inline-block">
//               <Link
//                 to="/contact"
//                 className="inline-flex items-center gap-2 bg-brand-dark text-white font-bold rounded-full px-8 py-3.5 shadow-lg hover:shadow-2xl transition-shadow"
//               >
//                 Get Free Consultation <FiArrowRight />
//               </Link>
//             </motion.div>
//           </div>
//         </Reveal>
//       </div>
//     </section>
//   );
// }


import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";
import Reveal from "../ui/Reveal";

export default function ContactCTA() {
  return (
    <section className="py-8 md:py-10 bg-brand-dark2">
      <div className="container-x">
        <Reveal direction="zoom">
          <div className="relative overflow-hidden rounded-3xl bg-brand-gradient p-6 md:p-10 text-center">
            <motion.div
              className="absolute -top-10 -right-10 h-52 w-52 rounded-full bg-white/10 blur-2xl"
              animate={{ scale: [1, 1.3, 1], opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute -bottom-16 -left-16 h-64 w-64 rounded-full bg-white/10 blur-2xl"
              animate={{ scale: [1.2, 1, 1.2], opacity: [0.5, 0.9, 0.5] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
            />

            <h2 className="text-2xl md:text-4xl font-bold text-brand-dark mb-3 relative">
              Ready to build something great together?
            </h2>
            <p className="text-brand-dark/80 max-w-xl mx-auto mb-6 relative">
              Tell us about your project and get a free consultation with our technology team within 24 hours.
            </p>
            <motion.div whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.97 }} className="relative inline-block">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-brand-dark text-white font-bold rounded-full px-8 py-3.5 shadow-lg hover:shadow-2xl transition-shadow"
              >
                Get Free Consultation <FiArrowRight />
              </Link>
            </motion.div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}