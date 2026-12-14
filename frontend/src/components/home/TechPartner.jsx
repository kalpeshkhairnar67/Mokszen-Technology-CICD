import { motion } from "framer-motion";
import { travelHighlights } from "../../data/misc";
import Icon from "../ui/Icon";
import Reveal from "../ui/Reveal";

export default function TechPartner() {
  return (
    <section className="section-y bg-brand-dark relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[500px] rounded-full bg-brand-blue/10 blur-[140px] pointer-events-none" />
      <div className="container-x relative">
        <div className="rounded-3xl border border-white/8 bg-gradient-to-br from-white/[0.04] to-white/[0.01] overflow-hidden">
          <div className="grid lg:grid-cols-2">
            <div className="p-8 md:p-12 flex flex-col justify-center">
              <Reveal direction="left">
                <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-bold text-brand-blue mb-5 w-fit">
                  Official Technology Partner
                </span>
                <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight mb-4">
                  Powering <span className="text-gradient">Shamudri Group's</span> digital travel experience
                </h2>
                <p className="text-brand-gray/75 mb-6 leading-relaxed">
                  MoksZen Technology powers the digital transformation of Shamudri Group by delivering scalable,
                  secure and enterprise-grade technology solutions across their luxury tourism business — from
                  holiday packages to flight and hotel booking platforms.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  {travelHighlights.map((h) => (
                    <div key={h.title} className="flex items-start gap-3">
                      <div className="h-9 w-9 rounded-lg bg-brand-gradient-soft border border-white/10 flex items-center justify-center text-brand-blue shrink-0">
                        <Icon name={h.icon} size={16} />
                      </div>
                      <div>
                        <p className="text-white text-sm font-bold">{h.title}</p>
                        <p className="text-brand-gray/60 text-xs mt-0.5">{h.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>

            <div className="relative min-h-[320px] bg-brand-gradient-soft p-8 md:p-12 flex items-center justify-center">
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="w-full max-w-sm glass rounded-2xl p-5 shadow-2xl"
              >
                <p className="text-xs font-bold text-white mb-4">Holiday Package Dashboard</p>
                <div className="space-y-3">
                  {["Maldives Escape", "Swiss Alps Tour", "Bali Retreat"].map((pkg, i) => (
                    <div key={pkg} className="flex items-center justify-between rounded-lg bg-white/5 px-3 py-2.5">
                      <span className="text-xs text-brand-gray">{pkg}</span>
                      <span className="text-xs font-bold text-brand-green">
                        {["Booked", "Confirmed", "Pending"][i]}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 h-2 w-full rounded-full bg-white/10 overflow-hidden">
                  <div className="h-full w-[72%] bg-brand-gradient rounded-full" />
                </div>
                <p className="text-[11px] text-brand-gray/50 mt-2">Q3 bookings at 72% of target</p>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
