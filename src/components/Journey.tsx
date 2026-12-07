import { motion } from 'motion/react';
import { PORTFOLIO_CONFIG } from '../config/portfolio';
import { SectionHeader } from './SectionHeader';

export function Journey() {
  const { timeline } = PORTFOLIO_CONFIG;

  return (
    <section
      id="journey"
      className="relative py-14 sm:py-24 lg:py-32 bg-[#101016] border-t border-white/[0.06] overflow-hidden"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8">
        <SectionHeader
          index="05"
          label="Experience & Journey"
          title="Education & engineering progression."
          highlightWord="engineering progression"
          subtitle="A steady trajectory from computer engineering foundations to shipping full-stack and AI-driven products."
        />

        <div className="mt-8 sm:mt-14 border-y border-white/[0.08] divide-y divide-white/[0.08]">
          {timeline.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="py-6 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-2.5 sm:gap-4 lg:gap-10 items-baseline hover:bg-[#15141C]/55 transition-colors px-1 sm:px-4"
            >
              <div className="lg:col-span-3 flex items-baseline gap-2.5 sm:gap-3">
                <span className="font-mono text-xs text-[#FF793F] tabular-nums shrink-0">
                  0{idx + 1}
                </span>
                <span className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.12em] text-[#A78BFA] tabular-nums">
                  {item.period}
                </span>
              </div>

              <div className="lg:col-span-4">
                <h3 className="font-display text-lg sm:text-xl font-semibold text-[#F5F3FA] tracking-tight">
                  {item.title}
                </h3>
                <p className="mt-0.5 sm:mt-1 text-xs sm:text-sm text-[#777380]">{item.subtitle}</p>
              </div>

              <p className="lg:col-span-5 text-sm sm:text-base text-[#A09CAB] leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
