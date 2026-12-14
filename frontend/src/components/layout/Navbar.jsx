


import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FiChevronDown, FiArrowRight } from "react-icons/fi";
import { services } from "../../data/services";
import { products } from "../../data/products";
import logo from "../../assets/mokszen-logo-transparent.png";

const navLinkClass = ({ isActive }) =>
  `group relative flex items-center px-1 py-2 text-sm font-semibold tracking-wide transition-colors ${
    isActive ? "text-brand-green" : "text-brand-gray hover:text-white"
  }`;

// Hover underline (every link) + shared sliding active indicator (current route)
function NavUnderline({ isActive }) {
  return (
    <>
      <span className="pointer-events-none absolute left-1 right-1 -bottom-0.5 h-[2px] origin-center scale-x-0 rounded-full bg-white/25 transition-transform duration-300 group-hover:scale-x-100" />
      {isActive && (
        <motion.span
          layoutId="activeNavIndicator"
          className="absolute left-1 right-1 -bottom-0.5 h-[2px] rounded-full bg-brand-gradient"
          transition={{ type: "spring", stiffness: 380, damping: 32 }}
        />
      )}
    </>
  );
}

function MegaMenu({ items, basePath, open }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          transition={{ duration: 0.2 }}
          className="absolute left-1/2 -translate-x-1/2 top-full mt-3 w-[720px] max-w-[90vw] bg-[rgba(7,11,20,0.95)] backdrop-blur-2xl border border-white/10 rounded-2xl p-6 grid grid-cols-2 gap-2 shadow-2xl z-50"
        >
          {items.map((item, i) => (
            <motion.div
              key={item.slug}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04, duration: 0.25 }}
            >
              <Link
                to={`${basePath}/${item.slug}`}
                className="group flex items-start gap-3 rounded-xl p-3 hover:bg-white/5 transition-colors"
              >
                <span className="mt-1 h-2 w-2 rounded-full bg-brand-gradient shrink-0 transition-transform group-hover:scale-125" />
                <span>
                  <span className="block text-base font-bold text-white group-hover:text-brand-green transition-colors">
                    {item.title}
                  </span>
                  <span className="block text-sm text-brand-gray/70 mt-0.5">{item.tagline}</span>
                </span>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// Animated hamburger <-> X, built from three bars instead of an icon swap
function AnimatedMenuIcon({ open }) {
  return (
    <span className="relative flex h-9 w-9 flex-col items-center justify-center gap-[6px]">
      <motion.span
        className="block h-[2px] w-7 rounded-full bg-white"
        animate={open ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
      />
      <motion.span
        className="block h-[2px] w-7 rounded-full bg-white"
        animate={open ? { opacity: 0, x: -8 } : { opacity: 1, x: 0 }}
        transition={{ duration: 0.2 }}
      />
      <motion.span
        className="block h-[2px] w-7 rounded-full bg-white"
        animate={open ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
      />
    </span>
  );
}

const mobileSimpleItemVariants = { hidden: { opacity: 0, x: -16 }, show: { opacity: 1, x: 0 } };

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [mobileSub, setMobileSub] = useState(null);
  const location = useLocation();
  const forceSolid = location.pathname === "/internships";
  const hiddenRoutes = ["/internships/dashboard"];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setMobileSub(null);
  }, [location.pathname]);

  if (hiddenRoutes.includes(location.pathname)) return null;

  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      // FIX: previously this was bg-transparent on every screen size until
      // `scrolled` flipped true. On mobile, hero content sits close to the
      // top of the page, so before that scroll threshold was crossed, page
      // text/images were visibly showing straight through the navbar. Mobile
      // now always gets a solid, blurred background — only desktop (lg+)
      // keeps the original transparent-at-top, glass-on-scroll behavior.
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 bg-brand-dark/95 backdrop-blur-xl shadow-lg ${!forceSolid && !scrolled ? "lg:bg-transparent lg:backdrop-blur-0 lg:shadow-none" : ""}`}
    >
      <nav className="container-x flex items-center justify-between h-16">
        <Link to="/" className="flex items-center shrink-0">
          <motion.img
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            src={logo}
            alt="MoksZen Technology Pvt. Ltd."
            width={715}
            height={231}
            className="h-8 sm:h-9 lg:h-10 w-auto object-contain"
          />
        </Link>

        <div className="hidden lg:flex items-center gap-6">
          <NavLink to="/" end className={navLinkClass}>
            {({ isActive }) => (
              <>
                Home
                <NavUnderline isActive={isActive} />
              </>
            )}
          </NavLink>
          <NavLink to="/about" className={navLinkClass}>
            {({ isActive }) => (
              <>
                About Us
                <NavUnderline isActive={isActive} />
              </>
            )}
          </NavLink>

          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <NavLink to="/services" className={navLinkClass}>
              {({ isActive }) => (
                <>
                  <span className="flex items-center gap-1.5">
                    Services
                    <motion.span animate={{ rotate: servicesOpen ? 180 : 0 }} transition={{ duration: 0.25 }}>
                      <FiChevronDown />
                    </motion.span>
                  </span>
                  <NavUnderline isActive={isActive} />
                </>
              )}
            </NavLink>
            <MegaMenu items={services} basePath="/services" open={servicesOpen} />
          </div>

          <div
            className="relative"
            onMouseEnter={() => setProductsOpen(true)}
            onMouseLeave={() => setProductsOpen(false)}
          >
            <NavLink to="/products" className={navLinkClass}>
              {({ isActive }) => (
                <>
                  <span className="flex items-center gap-1.5">
                    Products
                    <motion.span animate={{ rotate: productsOpen ? 180 : 0 }} transition={{ duration: 0.25 }}>
                      <FiChevronDown />
                    </motion.span>
                  </span>
                  <NavUnderline isActive={isActive} />
                </>
              )}
            </NavLink>
            <MegaMenu items={products} basePath="/products" open={productsOpen} />
          </div>

          <NavLink to="/career" className={navLinkClass}>
            {({ isActive }) => (
              <>
                Career
                <NavUnderline isActive={isActive} />
              </>
            )}
          </NavLink>

          <NavLink to="/internships" className={navLinkClass}>
            {({ isActive }) => (
              <>
                Internships
                <NavUnderline isActive={isActive} />
              </>
            )}
          </NavLink>


          <NavLink to="/contact" className={navLinkClass}>
            {({ isActive }) => (
              <>
                Contact Us
                <NavUnderline isActive={isActive} />
              </>
            )}
          </NavLink>
        </div>

        <div className="hidden lg:block">
          <motion.div initial="rest" whileHover="hover" animate="rest">
            <Link to="/contact" className="btn-primary relative overflow-hidden text-base">
              <span className="relative z-10 flex items-center gap-2">
                Get Free Consultation
                <motion.span variants={{ rest: { x: 0 }, hover: { x: 4 } }} transition={{ duration: 0.25 }}>
                  <FiArrowRight />
                </motion.span>
              </span>
              <motion.span
                variants={{ rest: { x: "-120%" }, hover: { x: "120%" } }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
                className="absolute inset-y-0 left-0 w-1/3 -skew-x-[20deg] bg-white/25"
              />
            </Link>
          </motion.div>
        </div>

        <button className="lg:hidden text-white" onClick={() => setMobileOpen((v) => !v)} aria-label="Toggle menu">
          <AnimatedMenuIcon open={mobileOpen} />
        </button>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="lg:hidden bg-brand-dark/95 backdrop-blur-xl overflow-hidden"
          >
            <motion.div
              initial="hidden"
              animate="show"
              transition={{ staggerChildren: 0.06, delayChildren: 0.05 }}
              className="container-x py-4 flex flex-col gap-1"
            >
              {[{ to: "/", label: "Home", end: true }, { to: "/about", label: "About Us" }].map((item) => (
                <motion.div key={item.to} variants={mobileSimpleItemVariants}>
                  <NavLink
                    to={item.to}
                    end={item.end}
                    className="block py-3 text-lg text-brand-gray font-semibold border-b border-white/5"
                  >
                    {item.label}
                  </NavLink>
                </motion.div>
              ))}

              <motion.div variants={mobileSimpleItemVariants}>
                {/* FIX: "Services" was previously a plain <button> whose only
                    job was to toggle the submenu open/closed — it never
                    navigated anywhere, so tapping it looked broken (the
                    /services page never opened, only the arrow rotated).
                    Now the label itself is a real Link to /services, and a
                    separate chevron button toggles the submenu — mirrors
                    desktop, where hovering opens the mega menu but the link
                    itself still navigates on click. */}
                <div className="flex items-center justify-between border-b border-white/5">
                  <Link to="/services" className="flex-1 py-3 text-lg text-brand-gray font-semibold">
                    Services
                  </Link>
                  <button
                    type="button"
                    aria-label="Toggle services submenu"
                    className="p-3 text-brand-gray"
                    onClick={() => setMobileSub(mobileSub === "services" ? null : "services")}
                  >
                    <motion.span
                      animate={{ rotate: mobileSub === "services" ? 180 : 0 }}
                      transition={{ duration: 0.25 }}
                      className="block"
                    >
                      <FiChevronDown />
                    </motion.span>
                  </button>
                </div>
                <AnimatePresence>
                  {mobileSub === "services" && (
                    <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden pl-3">
                      {services.map((s) => (
                        <Link key={s.slug} to={`/services/${s.slug}`} className="block py-2 text-base text-brand-gray/80">
                          {s.title}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>

              <motion.div variants={mobileSimpleItemVariants}>
                {/* Same fix applied to "Products". */}
                <div className="flex items-center justify-between border-b border-white/5">
                  <Link to="/products" className="flex-1 py-3 text-lg text-brand-gray font-semibold">
                    Products
                  </Link>
                  <button
                    type="button"
                    aria-label="Toggle products submenu"
                    className="p-3 text-brand-gray"
                    onClick={() => setMobileSub(mobileSub === "products" ? null : "products")}
                  >
                    <motion.span
                      animate={{ rotate: mobileSub === "products" ? 180 : 0 }}
                      transition={{ duration: 0.25 }}
                      className="block"
                    >
                      <FiChevronDown />
                    </motion.span>
                  </button>
                </div>
                <AnimatePresence>
                  {mobileSub === "products" && (
                    <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden pl-3">
                      {products.map((p) => (
                        <Link key={p.slug} to={`/products/${p.slug}`} className="block py-2 text-base text-brand-gray/80">
                          {p.title}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>

              {[{ to: "/career", label: "Career" }, { to: "/internships", label: "Internships" }, { to: "/contact", label: "Contact Us", last: true }].map((item) => (
                <motion.div key={item.to} variants={mobileSimpleItemVariants}>
                  <NavLink
                    to={item.to}
                    className={`block py-3 text-lg text-brand-gray font-semibold ${item.last ? "" : "border-b border-white/5"}`}
                  >
                    {item.label}
                  </NavLink>
                </motion.div>
              ))}

              <motion.div variants={mobileSimpleItemVariants}>
                <Link to="/contact" className="btn-primary justify-center mt-3 text-base">
                  Get Free Consultation
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}