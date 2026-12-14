import { useState } from "react";
import SectionHeading from "../ui/SectionHeading";

const logoModules = import.meta.glob("../../assets/lang/*.{svg,png,jpg,jpeg}", { eager: true });

const NAME_OVERRIDES = {
  elephant: "PostgreSQL",
};

const rawLogos = Object.entries(logoModules).map(([path, mod]) => {
  const fileName = path.split("/").pop().replace(/\.(svg|png|jpg|jpeg)$/i, "");
  const cleaned = fileName.replace(/\(\d+\)/g, "").replace(/[_-]+/g, " ").trim();
  const key = fileName.replace(/\(\d+\)/g, "").trim().toLowerCase();
  const name = NAME_OVERRIDES[key] || cleaned;
  return { name, src: mod.default };
});

// Dedupe by normalized name so "postgre", "postgre (1)", "elephant" etc.
// don't all show up as separate tiles for the same technology.
const seen = new Set();
const techLogos = rawLogos
  .filter((t) => {
    const norm = t.name.toLowerCase().replace(/\s+/g, "");
    if (seen.has(norm)) return false;
    seen.add(norm);
    return true;
  })
  .sort((a, b) => a.name.localeCompare(b.name));

// give each tech its own accent color (cycled) so the row feels colorful,
// not a flat gray strip — purely cosmetic, doesn't affect the logo itself
const ACCENTS = ["#38bdf8", "#a78bfa", "#fb923c", "#f472b6", "#34d399", "#facc15", "#60a5fa", "#fb7185", "#c084fc"];
const withAccents = techLogos.map((t, i) => ({ ...t, accent: ACCENTS[i % ACCENTS.length] }));

const marqueeLogos = [...withAccents, ...withAccents];

// FIX: previously only the <img> itself hid on failure (`LogoImg` returned
// null), but the white "stage" card around it was a separate element that
// kept rendering regardless — that's what left empty white rounded boxes
// in the row (see screenshot). Now this component owns the whole tile
// (glow + white card + image) and renders nothing at all when the logo
// fails to load OR loads with zero dimensions (a corrupt/empty file that
// doesn't always fire onError).
function LogoTile({ t }) {
  const [broken, setBroken] = useState(false);

  if (broken) return null;

  return (
    <div className="group relative flex shrink-0 items-center justify-center transition-transform duration-300 hover:-translate-y-1.5">
      {/* colored glow behind the card */}
      <div
        className="pointer-events-none absolute -inset-2 -z-10 rounded-2xl blur-xl opacity-0 group-hover:opacity-40 transition-opacity duration-500"
        style={{ background: t.accent }}
      />

      {/* fixed-size white stage so every logo, regardless of native size, renders uniformly */}
      <div
        className="relative flex h-20 w-32 sm:h-24 sm:w-40 items-center justify-center rounded-xl border bg-white px-4 py-3
          transition-all duration-300 ease-out group-hover:scale-105 group-hover:shadow-xl"
        style={{
          borderColor: `${t.accent}33`,
          boxShadow: `0 0 0 1px ${t.accent}14, 0 6px 16px -6px ${t.accent}40`,
        }}
      >
        <img
          src={t.src}
          alt={t.name}
          loading="lazy"
          decoding="async"
          onError={() => setBroken(true)}
          onLoad={(e) => {
            if (e.currentTarget.naturalWidth === 0 || e.currentTarget.naturalHeight === 0) {
              setBroken(true);
            }
          }}
          className="max-h-full max-w-full w-auto h-auto object-contain"
          style={{ imageRendering: "-webkit-optimize-contrast" }}
        />
      </div>
    </div>
  );
}

export default function TechStack() {
  return (
    <section className="py-14 bg-brand-dark2">
      <div className="container-x">
        <SectionHeading eyebrow="Technology Stack" title="Modern tools. Proven at scale." />
      </div>

      <div className="relative mt-10 overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-brand-dark2 to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-brand-dark2 to-transparent z-10" />

        <div className="marquee-track flex w-max items-stretch gap-8 sm:gap-10">
          {marqueeLogos.map((t, i) => (
            <LogoTile key={`${t.src}-${i}`} t={t} />
          ))}
        </div>
      </div>

      <style>{`
        @keyframes marquee-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .marquee-track {
          animation: marquee-scroll 26s linear infinite;
        }
        .marquee-track:hover {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          .marquee-track {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}