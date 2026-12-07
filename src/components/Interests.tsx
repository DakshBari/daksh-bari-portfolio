import { motion } from 'motion/react';
import { PORTFOLIO_CONFIG } from '../config/portfolio';
import { SectionHeader } from './SectionHeader';

export function Interests() {
  const { interests } = PORTFOLIO_CONFIG;

  return (
    <section
      id="interests"
      className="relative py-24 sm:py-32 bg-[#08080C] border-t border-white/[0.06]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[10%] top-1/3 w-[380px] h-[380px] rounded-full bg-[#FF793F]/[0.06] blur-[150px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeader
          index="04"
          label="Areas of Interest"
          title="What I'm Exploring"
          highlightWord="Exploring"
          subtitle="Core engineering domains where I invest time architecting scalable software and applied machine learning systems."
        />

        <div className="mt-14 border-y border-[#8B5CF6]/20 grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#8B5CF6]/20 bg-[#101016]/60">
          {interests.map((interest, idx) => (
            <motion.div
              key={interest.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="p-8 sm:p-12 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-8">
                  <span className="font-mono text-xs text-[#FF793F] tabular-nums">
                    0{idx + 1}
                  </span>
                  <div className="w-28 h-14">
                    {idx === 0 ? <SystemsSchematic /> : <NeuralSchematic />}
                  </div>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#F5F3FA] tracking-tight">
                  {interest.title}
                </h3>

                <p className="mt-4 text-base text-[#A09CAB] leading-relaxed max-w-lg">
                  {interest.description}
                </p>
              </div>

              <ul className="mt-8 pt-6 border-t border-white/[0.08] space-y-2.5 text-sm text-[#F5F3FA]/85">
                {interest.focusAreas.map((area) => (
                  <li key={area} className="flex items-baseline gap-3">
                    <span className="font-mono text-xs text-[#8B5CF6]">—</span>
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SystemsSchematic() {
  return (
    <svg viewBox="0 0 112 56" className="w-full h-full" aria-hidden="true">
      <g stroke="#8B5CF6" strokeOpacity="0.45" strokeWidth="1.2" fill="none">
        <rect x="4" y="16" width="22" height="24" rx="3" />
        <rect x="44" y="6" width="22" height="18" rx="3" />
        <rect x="44" y="32" width="22" height="18" rx="3" />
        <rect x="84" y="16" width="22" height="24" rx="3" stroke="#FF793F" strokeOpacity="0.65" />
        <path d="M26 28 L44 15 M26 28 L44 41 M66 15 L84 28 M66 41 L84 28" />
      </g>
      <circle cx="15" cy="28" r="2.5" fill="#A78BFA" />
      <circle cx="95" cy="28" r="2.5" fill="#FF793F" />
    </svg>
  );
}

function NeuralSchematic() {
  return (
    <svg viewBox="0 0 112 56" className="w-full h-full" aria-hidden="true">
      <g stroke="#8B5CF6" strokeOpacity="0.35" strokeWidth="1">
        <line x1="18" y1="12" x2="56" y2="10" />
        <line x1="18" y1="12" x2="56" y2="28" />
        <line x1="18" y1="28" x2="56" y2="10" />
        <line x1="18" y1="28" x2="56" y2="28" />
        <line x1="18" y1="28" x2="56" y2="46" />
        <line x1="18" y1="44" x2="56" y2="28" />
        <line x1="18" y1="44" x2="56" y2="46" />
        <line x1="56" y1="10" x2="94" y2="19" />
        <line x1="56" y1="28" x2="94" y2="19" />
        <line x1="56" y1="28" x2="94" y2="37" />
        <line x1="56" y1="46" x2="94" y2="37" />
      </g>
      {[12, 28, 44].map((y) => (
        <circle key={`l-${y}`} cx="18" cy={y} r="3" fill="#15141C" stroke="#A78BFA" strokeWidth="1.2" />
      ))}
      {[10, 28, 46].map((y) => (
        <circle key={`m-${y}`} cx="56" cy={y} r="3" fill="#15141C" stroke="#8B5CF6" strokeWidth="1.2" />
      ))}
      {[19, 37].map((y) => (
        <circle key={`r-${y}`} cx="94" cy={y} r="3" fill="#FF793F" />
      ))}
    </svg>
  );
}
