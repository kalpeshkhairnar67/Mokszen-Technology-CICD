


// import Reveal from "../ui/Reveal";

// import logo1 from "../../assets/logos/image (1).png";
// import logo2 from "../../assets/logos/image (2).png";
// import logo3 from "../../assets/logos/image (3).png";
// import logo4 from "../../assets/logos/image (4).png";
// import logo5 from "../../assets/logos/image (5).png";
// import logo6 from "../../assets/logos/image (6).png";
// import logo7 from "../../assets/logos/image (7).png";
// // import logo8 from "../../assets/logos/image (8).png"; // uncomment if you have an 8th file
// import logo from "../../assets/logos/logo.png";
// import sparktechLogo from "../../assets/logos/sparktech.png";

// // NOTE: image1–7 are matched to clients in the order you listed them.
// // If a logo doesn't match its name/link below, just swap the `src` values around.
// // Each entry gets its own accent color so the row reads as colorful and lively
// // instead of a flat gray strip — logos stay full color at all times.
// const logos = [
//   { src: logo1, name: "Shamudri Tourism", url: "https://shamudritourism.ae/", accent: "#38bdf8" },
//   { src: logo2, name: "Flygulf Academy", url: "https://flygulfacademy.com/", accent: "#a78bfa" },
//   { src: logo3, name: "Vibha Enterprises", url: null, accent: "#fb923c" },
//   { src: logo4, name: "Gainmatic", url: "https://www.instagram.com/gainmatic/", accent: "#f472b6" },
//   { src: logo5, name: "One8 Resort", url: "https://www.theone8resort.com/", accent: "#34d399" },
//   { src: logo6, name: "Business Registro", url: "https://businessregistro.com/", accent: "#facc15" },
//   { src: logo7, name: "Client Partner", url: null, accent: "#60a5fa" },
//   { src: logo, name: "MoksZen Partner", url: null, accent: "#c084fc" },
//   { src: sparktechLogo, name: "SparkTech Pro Agile", url: "https://sparktechproagile.com/", accent: "#fb7185" },
// ];

// export default function ClientLogos() {
//   const loop = [...logos, ...logos];

//   return (
//     <section className="py-20 border-y border-white/5 bg-brand-dark2/50 overflow-hidden relative">
//       <Reveal>
//         <p className="text-center text-xs uppercase tracking-[0.3em] text-brand-gray/50 mb-14">
//           Trusted by growing businesses
//         </p>
//       </Reveal>

//       <div className="relative">
//         <div className="pointer-events-none absolute inset-y-0 left-0 w-16 md:w-40 bg-gradient-to-r from-brand-dark2 to-transparent z-10" />
//         <div className="pointer-events-none absolute inset-y-0 right-0 w-16 md:w-40 bg-gradient-to-l from-brand-dark2 to-transparent z-10" />

//         <div className="flex items-stretch gap-10 md:gap-16 w-max animate-marquee py-10">
//           {loop.map((item, i) => {
//             const Wrapper = item.url ? "a" : "div";
//             const wrapperProps = item.url
//               ? { href: item.url, target: "_blank", rel: "noopener noreferrer" }
//               : {};

//             return (
//               <Wrapper
//                 key={i}
//                 {...wrapperProps}
//                 className={`group relative flex shrink-0 flex-col items-center gap-3 transition-transform duration-500 ease-out hover:-translate-y-2 ${
//                   item.url ? "cursor-pointer" : "cursor-default"
//                 }`}
//               >
//                 {/* colored glow, unique per logo */}
//                 <div
//                   className="absolute inset-0 -z-10 rounded-3xl blur-2xl scale-125 opacity-0 group-hover:opacity-40 transition-opacity duration-500"
//                   style={{ background: item.accent }}
//                 />

//                 {/* fixed-size stage: every logo sits centered inside an identical box
//                     at full native quality (object-contain, no upscaling), so the row
//                     reads as one uniform, crisp, HD size regardless of source file */}
//                 <div
//                   className="relative flex h-32 w-56 md:h-40 md:w-64 items-center justify-center rounded-2xl border bg-white
//                     transition-all duration-500 ease-out
//                     group-hover:scale-105 group-hover:shadow-2xl px-4 py-3"
//                   style={{
//                     borderColor: `${item.accent}33`,
//                     boxShadow: `0 0 0 1px ${item.accent}14, 0 8px 24px -8px ${item.accent}40`,
//                   }}
//                 >
//                   <img
//                     src={item.src}
//                     alt={item.name}
//                     title={item.name}
//                     loading="lazy"
//                     decoding="async"
//                     style={{ imageRendering: "-webkit-optimize-contrast" }}
//                     className="max-h-full max-w-full w-auto h-auto object-contain relative z-10"
//                   />

//                   {/* colored ring accent, brightens on hover */}
//                   <div
//                     className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-500 opacity-0 group-hover:opacity-100"
//                     style={{ boxShadow: `0 0 0 2px ${item.accent}66` }}
//                   />

//                   {/* shine sweep on hover */}
//                   <div
//                     className="pointer-events-none absolute inset-0 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl overflow-hidden"
//                     style={{
//                       background:
//                         "linear-gradient(115deg, transparent 30%, rgba(255,255,255,0.7) 50%, transparent 70%)",
//                       backgroundSize: "250% 100%",
//                       backgroundPosition: "150% 0",
//                       animation: "shine-sweep 1.2s ease-in-out",
//                       mixBlendMode: "overlay",
//                     }}
//                   />
//                 </div>

//                 {/* name label — always visible, colored underline accent */}
//                 <div className="flex flex-col items-center gap-1">
//                   <span className="text-xs md:text-sm font-semibold tracking-wide text-white/80 whitespace-nowrap">
//                     {item.name}
//                   </span>
//                   <span
//                     className="h-[2px] w-6 rounded-full transition-all duration-500 group-hover:w-10"
//                     style={{ background: item.accent }}
//                   />
//                 </div>
//               </Wrapper>
//             );
//           })}
//         </div>
//       </div>
//     </section>
//   );
// }



import Reveal from "../ui/Reveal";

import logo1 from "../../assets/logos/image (1).png";
import logo2 from "../../assets/logos/image (2).png";
import logo3 from "../../assets/logos/image (3).png";
import logo4 from "../../assets/logos/image (4).png";
import logo5 from "../../assets/logos/image (5).png";
import logo6 from "../../assets/logos/image (6).png";
import logo7 from "../../assets/logos/image (7).png";
import logo from "../../assets/logos/logo.png";
import sparktechLogo from "../../assets/logos/sparktech.png";

const logos = [
  { src: logo1, name: "Shamudri Tourism", url: "https://shamudritourism.ae/", accent: "#38bdf8" },
  { src: logo2, name: "Business Registro", url: "https://businessregistro.com/", accent: "#facc15" },
  { src: logo3, name: "Madhavi's Makeover Studio", url: null, accent: "#f472b6" },
  { src: logo4, name: "Clear Debtway", url: null, accent: "#22c55e" },
  { src: logo5, name: "Vibha Enterprises", url: null, accent: "#fb923c" },
  { src: logo6, name: "Gainmatic", url: "https://www.instagram.com/gainmatic/", accent: "#a78bfa" },
  { src: logo7, name: "One8 Resort", url: "https://www.theone8resort.com/", accent: "#34d399" },
  { src: logo, name: "Flygulf Academy", url: "https://flygulfacademy.com/", accent: "#c084fc" },
  { src: sparktechLogo, name: "SparkTech Pro Agile", url: "https://sparktechproagile.com/", accent: "#fb7185" },
];

export default function ClientLogos() {
  const loop = [...logos, ...logos];

  return (
    <section className="py-10 border-y border-white/5 bg-brand-dark2/50 overflow-hidden relative">
      <Reveal>
        <p className="text-center text-sm md:text-base font-semibold uppercase tracking-[0.3em] text-brand-gray/70 mb-8">
          Trusted by growing businesses
        </p>
      </Reveal>

      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 md:w-40 bg-gradient-to-r from-brand-dark2 to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 md:w-40 bg-gradient-to-l from-brand-dark2 to-transparent z-10" />

        <div className="flex items-stretch gap-10 md:gap-16 w-max animate-marquee py-4">
          {loop.map((item, i) => {
            const Wrapper = item.url ? "a" : "div";
            const wrapperProps = item.url
              ? { href: item.url, target: "_blank", rel: "noopener noreferrer" }
              : {};

            return (
              <Wrapper
                key={i}
                {...wrapperProps}
                className={`group relative flex shrink-0 flex-col items-center gap-3 transition-transform duration-500 ease-out hover:-translate-y-2 ${
                  item.url ? "cursor-pointer" : "cursor-default"
                }`}
              >
                <div
                  className="absolute inset-0 -z-10 rounded-3xl blur-2xl scale-125 opacity-0 group-hover:opacity-40 transition-opacity duration-500"
                  style={{ background: item.accent }}
                />

                <div
                  className="relative flex h-32 w-56 md:h-40 md:w-64 items-center justify-center rounded-2xl border bg-white
                    transition-all duration-500 ease-out
                    group-hover:scale-105 group-hover:shadow-2xl px-4 py-3"
                  style={{
                    borderColor: `${item.accent}33`,
                    boxShadow: `0 0 0 1px ${item.accent}14, 0 8px 24px -8px ${item.accent}40`,
                  }}
                >
                  <img
                    src={item.src}
                    alt={item.name}
                    title={item.name}
                    loading="lazy"
                    decoding="async"
                    style={{ imageRendering: "-webkit-optimize-contrast" }}
                    className="max-h-full max-w-full w-auto h-auto object-contain relative z-10"
                  />

                  <div
                    className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-500 opacity-0 group-hover:opacity-100"
                    style={{ boxShadow: `0 0 0 2px ${item.accent}66` }}
                  />

                  <div
                    className="pointer-events-none absolute inset-0 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl overflow-hidden"
                    style={{
                      background:
                        "linear-gradient(115deg, transparent 30%, rgba(255,255,255,0.7) 50%, transparent 70%)",
                      backgroundSize: "250% 100%",
                      backgroundPosition: "150% 0",
                      animation: "shine-sweep 1.2s ease-in-out",
                      mixBlendMode: "overlay",
                    }}
                  />
                </div>

                <div className="flex flex-col items-center gap-1">
                  <span className="text-xs md:text-sm font-semibold tracking-wide text-white/80 whitespace-nowrap">
                    {item.name}
                  </span>
                  <span
                    className="h-[2px] w-6 rounded-full transition-all duration-500 group-hover:w-10"
                    style={{ background: item.accent }}
                  />
                </div>
              </Wrapper>
            );
          })}
        </div>
      </div>
    </section>
  );
}