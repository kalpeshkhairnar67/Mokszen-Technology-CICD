


// import { Link } from "react-router-dom";
// import { FiLinkedin, FiTwitter, FiInstagram, FiFacebook, FiMapPin, FiMail, FiPhone, FiArrowRight, FiLoader, FiAlertCircle } from "react-icons/fi";
// import { useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { subscribeNewsletter } from "../../services/api";
// import logo from "../../assets/mokszen-logo-transparent.png";

// export default function Footer() {
//   const [email, setEmail] = useState("");
//   const [subscribed, setSubscribed] = useState(false);
//   const [subscribing, setSubscribing] = useState(false);
//   const [error, setError] = useState("");

//   const handleSubscribe = async (e) => {
//     e.preventDefault();
//     if (!email) return;
//     setError("");
//     setSubscribing(true);
//     try {
//       const result = await subscribeNewsletter(email);
//       if (result.success) {
//         setSubscribed(true);
//         setEmail("");
//       } else {
//         setError(result.message || "Subscription failed. Please try again.");
//       }
//     } catch (err) {
//       setError("Network error. Please check your connection.");
//     } finally {
//       setSubscribing(false);
//     }
//   };

//   return (
//     <footer className="bg-brand-dark2 border-t border-white/5 pt-16 pb-8">
//       <div className="container-x">
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
//           <motion.div
//             initial={{ opacity: 0, y: 24 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true, amount: 0.3 }}
//             transition={{ duration: 0.5 }}
//             className="lg:col-span-2"
//           >
//             <Link to="/" className="flex items-center mb-4">
//               <img
//                 src={logo}
//                 alt="MoksZen Technology Pvt. Ltd."
//                 width={715}
//                 height={231}
//                 className="h-14 sm:h-16 w-auto object-contain"
//               />
//             </Link>
//             <p className="text-brand-gray/70 text-base leading-relaxed max-w-sm">
//               MoksZen Technology Pvt. Ltd. builds enterprise software, CRM, ERP, mobile and web platforms that help
//               businesses move faster and operate smarter.
//             </p>
//             <div className="flex gap-3 mt-7">
//               {[FiLinkedin, FiTwitter, FiInstagram, FiFacebook].map((Icon, i) => (
//                 <motion.a
//                   key={i}
//                   href="#"
//                   whileHover={{ scale: 1.15, rotate: 8 }}
//                   whileTap={{ scale: 0.92 }}
//                   transition={{ type: "spring", stiffness: 300, damping: 15 }}
//                   className="h-10 w-10 rounded-full border border-white/10 flex items-center justify-center text-brand-gray hover:text-brand-dark hover:bg-brand-gradient hover:border-transparent transition-colors"
//                   aria-label="social link"
//                 >
//                   <Icon size={16} />
//                 </motion.a>
//               ))}
//             </div>
//           </motion.div>

//           <motion.div
//             initial={{ opacity: 0, y: 24 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true, amount: 0.3 }}
//             transition={{ duration: 0.5, delay: 0.08 }}
//           >
//             <h4 className="text-white font-bold text-lg tracking-wide mb-5">Quick Links</h4>
//             <ul className="space-y-3 text-base text-brand-gray/70">
//               <li><Link to="/about" className="hover:text-brand-green transition-colors">About Us</Link></li>
//               <li><Link to="/services" className="hover:text-brand-green transition-colors">Services</Link></li>
//               <li><Link to="/products" className="hover:text-brand-green transition-colors">Products</Link></li>
//               <li><Link to="/career" className="hover:text-brand-green transition-colors">Career</Link></li>
//               <li><Link to="/contact" className="hover:text-brand-green transition-colors">Contact</Link></li>
//             </ul>
//           </motion.div>

//           <motion.div
//             initial={{ opacity: 0, y: 24 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true, amount: 0.3 }}
//             transition={{ duration: 0.5, delay: 0.16 }}
//           >
//             <h4 className="text-white font-bold text-lg tracking-wide mb-5">Legal</h4>
//             <ul className="space-y-3 text-base text-brand-gray/70">
//               <li><Link to="/privacy-policy" className="hover:text-brand-green transition-colors">Privacy Policy</Link></li>
//               <li><Link to="/terms" className="hover:text-brand-green transition-colors">Terms of Service</Link></li>
//               <li><Link to="/contact" className="hover:text-brand-green transition-colors">Contact</Link></li>
//             </ul>
//           </motion.div>

//           <motion.div
//             initial={{ opacity: 0, y: 24 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true, amount: 0.3 }}
//             transition={{ duration: 0.5, delay: 0.24 }}
//           >
//             <h4 className="text-white font-bold text-lg tracking-wide mb-5">Stay Updated</h4>
//             <p className="text-base text-brand-gray/70 mb-4">Product news and insights, monthly.</p>

//             <AnimatePresence mode="wait">
//               {subscribed ? (
//                 <motion.p
//                   key="thanks"
//                   initial={{ opacity: 0, y: 8 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   className="text-base text-brand-green font-semibold"
//                 >
//                   Subscribed! Thank you.
//                 </motion.p>
//               ) : (
//                 <motion.form
//                   key="form"
//                   initial={{ opacity: 0 }}
//                   animate={{ opacity: 1 }}
//                   exit={{ opacity: 0 }}
//                   onSubmit={handleSubscribe}
//                   className="flex flex-col gap-2"
//                 >
//                   <div className="flex items-center gap-2">
//                     <input
//                       type="email"
//                       required
//                       value={email}
//                       onChange={(e) => setEmail(e.target.value)}
//                       disabled={subscribing}
//                       placeholder="Your email"
//                       className="min-w-0 flex-1 rounded-full bg-white/5 border border-white/10 px-4 py-3 text-base text-white placeholder:text-brand-gray/40 focus:border-brand-green outline-none disabled:opacity-50"
//                     />
//                     <motion.button
//                       whileHover={{ scale: subscribing ? 1 : 1.08 }}
//                       whileTap={{ scale: subscribing ? 1 : 0.92 }}
//                       type="submit"
//                       disabled={subscribing}
//                       aria-label="Subscribe"
//                       className="h-11 w-11 shrink-0 rounded-full bg-brand-gradient flex items-center justify-center text-brand-dark disabled:opacity-50"
//                     >
//                       {subscribing ? (
//                         <FiLoader className="animate-spin" />
//                       ) : (
//                         <FiArrowRight />
//                       )}
//                     </motion.button>
//                   </div>
//                   {error && (
//                     <p className="flex items-center gap-1 text-xs text-red-400">
//                       <FiAlertCircle size={12} /> {error}
//                     </p>
//                   )}
//                 </motion.form>
//               )}
//             </AnimatePresence>

//             <ul className="mt-7 space-y-3 text-base text-brand-gray/70">
//               <li className="flex items-center gap-2"><FiMapPin className="text-brand-green shrink-0" /> Narhe, Pune 411041</li>
//               <li className="flex items-center gap-2"><FiMail className="text-brand-green shrink-0" /> info@mokszen.com</li>
//               <li className="flex items-center gap-2"><FiPhone className="text-brand-green shrink-0" /> +91 96573 35551</li>
//             </ul>
//           </motion.div>
//         </div>

//         <div className="mt-14 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-brand-gray/50">
//           <p>© {new Date().getFullYear()} MoksZen Technology Pvt. Ltd. All rights reserved.</p>
//           <p>Designed &amp; built with care in Pune, India.</p>
//         </div>
//       </div>
//     </footer>
//   );
// }




import { Link } from "react-router-dom";
import { FiLinkedin, FiTwitter, FiInstagram, FiFacebook, FiMapPin, FiMail, FiPhone, FiArrowRight, FiLoader, FiAlertCircle } from "react-icons/fi";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { subscribeNewsletter } from "../../services/api";
import logo from "../../assets/mokszen-logo-transparent.png";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [subscribing, setSubscribing] = useState(false);
  const [error, setError] = useState("");

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email) return;
    setError("");
    setSubscribing(true);
    try {
      const result = await subscribeNewsletter(email);
      if (result.success) {
        setSubscribed(true);
        setEmail("");
      } else {
        setError(result.message || "Subscription failed. Please try again.");
      }
    } catch (err) {
      setError("Network error. Please check your connection.");
    } finally {
      setSubscribing(false);
    }
  };

  return (
    // Spacing tightened: pt-16 pb-8 → pt-10 pb-6.
    <footer className="bg-brand-dark2 border-t border-white/5 pt-10 pb-6">
      <div className="container-x">
        {/*
          MOBILE FIX: this was `grid-cols-1` on mobile, which stacked every
          block (brand / Quick Links / Legal / Newsletter) full-width in one
          long column — that's what produced the big empty gap between
          "Contact" and "Legal" in the screenshot (each block's own margin
          stacking on top of the next, one under another, all the way down).

          Now mobile uses `grid-cols-2`: the brand block and the newsletter
          block each span both columns (col-span-2) since they're wider
          content, while "Quick Links" and "Legal" sit side-by-side sharing
          one row. That removes the long stack and the excess vertical
          whitespace, and still collapses back to the original 5-column
          desktop layout at `lg`.
        */}
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-5 gap-x-6 gap-y-8 lg:gap-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            className="col-span-2 lg:col-span-2"
          >
            <Link to="/" className="flex items-center mb-4">
              <img
                src={logo}
                alt="MoksZen Technology Pvt. Ltd."
                width={715}
                height={231}
                className="h-14 sm:h-16 w-auto object-contain"
              />
            </Link>
            <p className="text-brand-gray/70 text-base leading-relaxed max-w-sm">
              MoksZen Technology Pvt. Ltd. builds enterprise software, CRM, ERP, mobile and web platforms that help
              businesses move faster and operate smarter.
            </p>
            <div className="flex gap-3 mt-6">
              {[FiLinkedin, FiTwitter, FiInstagram, FiFacebook].map((Icon, i) => (
                <motion.a
                  key={i}
                  href="#"
                  whileHover={{ scale: 1.15, rotate: 8 }}
                  whileTap={{ scale: 0.92 }}
                  transition={{ type: "spring", stiffness: 300, damping: 15 }}
                  className="h-10 w-10 rounded-full border border-white/10 flex items-center justify-center text-brand-gray hover:text-brand-dark hover:bg-brand-gradient hover:border-transparent transition-colors"
                  aria-label="social link"
                >
                  <Icon size={16} />
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.08 }}
          >
            <h4 className="text-white font-bold text-lg tracking-wide mb-4">Quick Links</h4>
            <ul className="space-y-2.5 text-base text-brand-gray/70">
              <li><Link to="/about" className="hover:text-brand-green transition-colors">About Us</Link></li>
              <li><Link to="/services" className="hover:text-brand-green transition-colors">Services</Link></li>
              <li><Link to="/products" className="hover:text-brand-green transition-colors">Products</Link></li>
              <li><Link to="/career" className="hover:text-brand-green transition-colors">Career</Link></li>
              <li><Link to="/contact" className="hover:text-brand-green transition-colors">Contact</Link></li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.16 }}
          >
            <h4 className="text-white font-bold text-lg tracking-wide mb-4">Legal</h4>
            <ul className="space-y-2.5 text-base text-brand-gray/70">
              <li><Link to="/privacy-policy" className="hover:text-brand-green transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-brand-green transition-colors">Terms of Service</Link></li>
              <li><Link to="/contact" className="hover:text-brand-green transition-colors">Contact</Link></li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.24 }}
            className="col-span-2 lg:col-span-1"
          >
            <h4 className="text-white font-bold text-lg tracking-wide mb-4">Stay Updated</h4>
            <p className="text-base text-brand-gray/70 mb-4">Product news and insights, monthly.</p>

            <AnimatePresence mode="wait">
              {subscribed ? (
                <motion.p
                  key="thanks"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-base text-brand-green font-semibold"
                >
                  Subscribed! Thank you.
                </motion.p>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubscribe}
                  className="flex flex-col gap-2"
                >
                  <div className="flex items-center gap-2">
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      disabled={subscribing}
                      placeholder="Your email"
                      className="min-w-0 flex-1 rounded-full bg-white/5 border border-white/10 px-4 py-3 text-base text-white placeholder:text-brand-gray/40 focus:border-brand-green outline-none disabled:opacity-50"
                    />
                    <motion.button
                      whileHover={{ scale: subscribing ? 1 : 1.08 }}
                      whileTap={{ scale: subscribing ? 1 : 0.92 }}
                      type="submit"
                      disabled={subscribing}
                      aria-label="Subscribe"
                      className="h-11 w-11 shrink-0 rounded-full bg-brand-gradient flex items-center justify-center text-brand-dark disabled:opacity-50"
                    >
                      {subscribing ? (
                        <FiLoader className="animate-spin" />
                      ) : (
                        <FiArrowRight />
                      )}
                    </motion.button>
                  </div>
                  {error && (
                    <p className="flex items-center gap-1 text-xs text-red-400">
                      <FiAlertCircle size={12} /> {error}
                    </p>
                  )}
                </motion.form>
              )}
            </AnimatePresence>

            <ul className="mt-6 space-y-2.5 text-base text-brand-gray/70">
              <li className="flex items-center gap-2"><FiMapPin className="text-brand-green shrink-0" /> Narhe, Pune 411041</li>
              <li className="flex items-center gap-2"><FiMail className="text-brand-green shrink-0" /> info@mokszen.com</li>
              <li className="flex items-center gap-2"><FiPhone className="text-brand-green shrink-0" /> +91 96573 35551</li>
            </ul>
          </motion.div>
        </div>

        <div className="mt-8 pt-5 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-brand-gray/50">
          <p>© {new Date().getFullYear()} MoksZen Technology Pvt. Ltd. All rights reserved.</p>
          <p>Designed &amp; built with care in Pune, India.</p>
        </div>
      </div>
    </footer>
  );
}