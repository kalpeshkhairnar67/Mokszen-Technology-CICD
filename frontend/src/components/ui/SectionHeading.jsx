import Reveal from "./Reveal";

export default function SectionHeading({ eyebrow, title, subtitle, align = "center" }) {
  const alignment = align === "center" ? "items-center text-center mx-auto" : "items-start text-left";
  return (
    <Reveal>
      <div className={`flex flex-col ${alignment} max-w-2xl mb-12`}>
        {eyebrow && (
          <span className="uppercase tracking-[0.25em] text-xs font-bold text-brand-green mb-3">
            {eyebrow}
          </span>
        )}
        <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight">{title}</h2>
        {subtitle && <p className="mt-4 text-brand-gray/80 text-base md:text-lg">{subtitle}</p>}
      </div>
    </Reveal>
  );
}
