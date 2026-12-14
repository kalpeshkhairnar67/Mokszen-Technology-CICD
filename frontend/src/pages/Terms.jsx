// import PageHero from "../components/ui/PageHero";

// export default function Terms() {
//   return (
//     <>
//       <PageHero eyebrow="Legal" title="Terms of Service" subtitle="Last updated: July 2026" />
//       <section className="section-y bg-brand-dark">
//         <div className="container-x max-w-3xl prose-invert text-brand-gray/80 leading-relaxed space-y-6 text-sm">
//           <p>
//             These Terms of Service govern your use of the MoksZen Technology Pvt. Ltd. website. By accessing this
//             site, you agree to these terms.
//           </p>
//           <div>
//             <h2 className="text-white font-bold text-lg mb-2">Use of Content</h2>
//             <p>All content on this website, including text, graphics and logos, is the property of MoksZen Technology Pvt. Ltd. unless otherwise stated, and may not be reproduced without permission.</p>
//           </div>
//           <div>
//             <h2 className="text-white font-bold text-lg mb-2">Service Engagements</h2>
//             <p>Any project engagement is governed by a separate signed agreement between MoksZen and the client, outlining scope, timelines and payment terms.</p>
//           </div>
//           <div>
//             <h2 className="text-white font-bold text-lg mb-2">Limitation of Liability</h2>
//             <p>MoksZen is not liable for any indirect or consequential damages arising from the use of this website.</p>
//           </div>
//           <div>
//             <h2 className="text-white font-bold text-lg mb-2">Contact Us</h2>
//             <p>Questions about these terms can be directed to info@mokszen.com.</p>
//           </div>
//         </div>
//       </section>
//     </>
//   );
// }



import PageHero from "../components/ui/PageHero";

const sections = [
  {
    title: "Use of Content",
    body: "All content on this website, including text, graphics and logos, is the property of MoksZen Technology Pvt. Ltd. unless otherwise stated, and may not be reproduced without permission.",
  },
  {
    title: "Service Engagements",
    body: "Any project engagement is governed by a separate signed agreement between MoksZen and the client, outlining scope, timelines and payment terms.",
  },
  {
    title: "Limitation of Liability",
    body: "MoksZen is not liable for any indirect or consequential damages arising from the use of this website.",
  },
  {
    title: "Contact Us",
    body: "Questions about these terms can be directed to info@mokszen.com.",
  },
];

export default function Terms() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Terms of Service" subtitle="Last updated: July 2026" />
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
                <span className="text-[11px] font-bold uppercase tracking-wide text-brand-blue/70">
                  {item.label}
                </span>
                <span className="text-xs md:text-sm text-brand-gray/85 font-medium">{item.value}</span>
              </div>
            ))}
          </div>

          <p className="text-brand-gray/80 text-base md:text-base leading-relaxed mb-8">
            These Terms of Service govern your use of the MoksZen Technology Pvt. Ltd. website. By accessing this
            site, you agree to these terms.
          </p>

          <div className="rounded-2xl border border-white/10 bg-white/[0.02] divide-y divide-white/10 overflow-hidden">
            {sections.map((s, i) => (
              <div key={s.title} className="flex gap-4 md:gap-6 p-5 md:p-7">
                <span className="shrink-0 text-xs font-bold tabular-nums text-brand-blue/70 pt-0.5">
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