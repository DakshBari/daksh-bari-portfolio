import { motion } from 'motion/react';
import { PORTFOLIO_CONFIG } from '../config/portfolio';
import { SectionHeader } from './SectionHeader';

export function About() {
  const { about } = PORTFOLIO_CONFIG;

  return (
    <section
      id="about"
      className="relative py-24 sm:py-32 bg-[#101016] border-t border-white/[0.06]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/4 w-[380px] h-[380px] rounded-full bg-[#8B5CF6]/[0.07] blur-[140px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeader
          index="01"
          label="About Me"
          title={about.heading}
          highlightWord="engineering and intelligence"
        />

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-5 text-base sm:text-[17px] text-[#A09CAB] leading-relaxed"
          >
            {about.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className={index === 0 ? 'text-[#F5F3FA] font-medium' : ''}
              >
                {paragraph}
              </p>
            ))}
          </motion.div>

          {/* Hairline-separated Engineering Highlights */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 lg:col-start-8 divide-y divide-[#8B5CF6]/15 border-y border-[#8B5CF6]/15"
          >
            {about.highlights.map((highlight, idx) => (
              <div key={highlight.title} className="py-6">
                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-xs text-[#FF793F] tabular-nums shrink-0">
                    0{idx + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-[#F5F3FA] tracking-tight">
                      {highlight.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#A09CAB] leading-relaxed">
                      {highlight.detail}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
