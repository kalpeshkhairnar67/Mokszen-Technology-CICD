// import PageHero from "../components/ui/PageHero";

// export default function PrivacyPolicy() {
//   return (
//     <>
//       <PageHero eyebrow="Legal" title="Privacy Policy" subtitle="Last updated: July 2026" />
//       <section className="section-y bg-brand-dark">
//         <div className="container-x max-w-3xl prose-invert text-brand-gray/80 leading-relaxed space-y-6 text-sm">
//           <p>
//             MoksZen Technology Pvt. Ltd. ("MoksZen", "we", "us") respects your privacy. This policy explains what
//             information we collect through this website, how we use it, and the choices you have.
//           </p>
//           <div>
//             <h2 className="text-white font-bold text-lg mb-2">Information We Collect</h2>
//             <p>We collect information you provide directly, such as your name, email, phone number and project details, when you submit a contact, career or partnership form.</p>
//           </div>
//           <div>
//             <h2 className="text-white font-bold text-lg mb-2">How We Use Information</h2>
//             <p>We use the information you provide to respond to inquiries, evaluate applications, deliver services, and improve our website. We do not sell your personal information to third parties.</p>
//           </div>
//           <div>
//             <h2 className="text-white font-bold text-lg mb-2">Cookies</h2>
//             <p>This website may use cookies and similar technologies to understand usage patterns and improve user experience.</p>
//           </div>
//           <div>
//             <h2 className="text-white font-bold text-lg mb-2">Contact Us</h2>
//             <p>For any privacy-related questions, contact us at info@mokszen.com.</p>
//           </div>
//         </div>
//       </section>
//     </>
//   );
// }



import PageHero from "../components/ui/PageHero";

const sections = [
  {
    title: "Information We Collect",
    body: "We collect information you provide directly, such as your name, email, phone number and project details, when you submit a contact, career or partnership form.",
  },
  {
    title: "How We Use Information",
    body: "We use the information you provide to respond to inquiries, evaluate applications, deliver services, and improve our website. We do not sell your personal information to third parties.",
  },
  {
    title: "Cookies",
    body: "This website may use cookies and similar technologies to understand usage patterns and improve user experience.",
  },
  {
    title: "Contact Us",
    body: "For any privacy-related questions, contact us at info@mokszen.com.",
  },
];

export default function PrivacyPolicy() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy Policy" subtitle="Last updated: July 2026" />
      <section className="pt-4 pb-12 md:pt-8 md:pb-16 bg-brand-dark">
        <div className="container-x max-w-3xl mx-auto">
          {/* Quick-facts strip — fills the space under the hero with useful
              context instead of a blank gap */}
          <div className="flex flex-wrap gap-3 mb-8">
            {[
              { label: "Effective", value: "July 2026" },
              { label: "Applies to", value: "All website visitors" },
              { label: "Contact", value: "info@mokszen.com" },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2"
              >
                <span className="text-[11px] font-bold uppercase tracking-wide text-brand-green/70">
                  {item.label}
                </span>
                <span className="text-xs md:text-sm text-brand-gray/85 font-medium">{item.value}</span>
              </div>
            ))}
          </div>

          <p className="text-brand-gray/80 text-base md:text-base leading-relaxed mb-8">
            MoksZen Technology Pvt. Ltd. (&ldquo;MoksZen&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) respects your
            privacy. This policy explains what information we collect through this website, how we use it, and the
            choices you have.
          </p>

          <div className="rounded-2xl border border-white/10 bg-white/[0.02] divide-y divide-white/10 overflow-hidden">
            {sections.map((s, i) => (
              <div key={s.title} className="flex gap-4 md:gap-6 p-5 md:p-7">
                <span className="shrink-0 text-xs font-bold tabular-nums text-brand-green/70 pt-0.5">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h2 className="text-white font-bold text-lg mb-1.5">{s.title}</h2>
                  <p className="text-brand-gray/75 text-base leading-relaxed">{s.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}