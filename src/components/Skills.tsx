import { useState } from 'react';
import { motion } from 'motion/react';
import { PORTFOLIO_CONFIG } from '../config/portfolio';
import { SectionHeader } from './SectionHeader';

export function Skills() {
  const { skillCategories } = PORTFOLIO_CONFIG;
  const [selectedId, setSelectedId] = useState<string>(skillCategories[0].id);

  const isAll = selectedId === 'all';
  const activeCategory =
    skillCategories.find((cat) => cat.id === selectedId) ?? skillCategories[0];

  return (
    <section
      id="skills"
      className="relative py-14 sm:py-24 lg:py-32 bg-[#101016] border-t border-white/[0.06] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/3 top-0 w-[280px] sm:w-[460px] h-[200px] sm:h-[280px] rounded-full bg-[#8B5CF6]/[0.07] blur-[120px] sm:blur-[150px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-8">
          <SectionHeader
            index="03"
            label="Technical Skills"
            title="Disciplines & engineering stack."
            highlightWord="engineering stack"
            subtitle="Structured across languages, full-stack frameworks, databases, machine learning libraries, and core computer science."
          />

          <button
            type="button"
            onClick={() =>
              setSelectedId((prev) =>
                prev === 'all' ? skillCategories[0].id : 'all'
              )
            }
            className="self-start lg:self-end px-4 min-h-[40px] py-2 rounded-lg border border-[#8B5CF6]/30 bg-[#15141C] text-xs font-mono uppercase tracking-[0.12em] text-[#A78BFA] hover:text-[#F5F3FA] hover:border-[#FF793F]/60 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
          >
            {isAll ? 'Focus Category' : 'View Full Stack'}
          </button>
        </div>

        {/* Category Filter Tabs (swipeable single row on mobile) */}
        <div
          role="tablist"
          aria-label="Technical skill categories"
          className="mt-8 sm:mt-12 flex overflow-x-auto no-scrollbar sm:flex-wrap gap-2 -mx-4 px-4 sm:mx-0 sm:px-0 pb-2"
        >
          {skillCategories.map((category) => {
            const isActive = !isAll && category.id === activeCategory.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedId(category.id)}
                className={`px-3.5 sm:px-4 min-h-[42px] py-2 sm:py-2.5 rounded-lg text-xs sm:text-sm font-medium border transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] ${
                  isActive
                    ? 'bg-[#8B5CF6]/18 text-[#F5F3FA] border-[#8B5CF6]/65 shadow-[0_0_20px_-6px_rgba(139,92,246,0.45)]'
                    : 'bg-[#15141C] text-[#A09CAB] border-white/[0.08] hover:text-[#F5F3FA] hover:border-[#8B5CF6]/35'
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        {!isAll ? (
          <motion.div
            key={activeCategory.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            role="tabpanel"
            className="mt-4 sm:mt-6 rounded-2xl border border-[#8B5CF6]/20 bg-[#15141C]/90 overflow-hidden"
          >
            <div className="p-4 sm:p-8 border-b border-white/[0.07] flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 sm:gap-3">
              <div>
                <h3 className="font-display text-lg sm:text-2xl font-semibold text-[#F5F3FA] tracking-tight">
                  {activeCategory.label}
                </h3>
                <p className="mt-1 sm:mt-1.5 text-xs sm:text-sm text-[#A09CAB]">
                  {activeCategory.description}
                </p>
              </div>
              <span className="font-mono text-[11px] sm:text-xs text-[#FF793F] tabular-nums shrink-0">
                {String(activeCategory.items.length).padStart(2, '0')} ITEMS
              </span>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-px bg-[#8B5CF6]/15">
              {activeCategory.items.map((item, idx) => (
                <div
                  key={item}
                  className="p-3.5 sm:p-6 bg-[#101016] hover:bg-[#171522] transition-colors flex items-baseline justify-between gap-2.5 sm:gap-4"
                >
                  <span className="text-[13px] sm:text-base font-medium text-[#F5F3FA] leading-snug">
                    {item}
                  </span>
                  <span className="font-mono text-[10px] sm:text-[11px] text-[#777380] tabular-nums shrink-0">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        ) : (
          <div className="mt-4 sm:mt-6 rounded-2xl border border-[#8B5CF6]/20 bg-[#15141C]/90 divide-y divide-white/[0.07]">
            {skillCategories.map((category, idx) => (
              <div
                key={category.id}
                className="p-4 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-5 items-baseline"
              >
                <div className="lg:col-span-4 flex items-baseline gap-2.5 sm:gap-3">
                  <span className="font-mono text-xs text-[#FF793F] tabular-nums shrink-0">
                    0{idx + 1}
                  </span>
                  <h3 className="font-display text-base sm:text-lg font-semibold text-[#F5F3FA] tracking-tight">
                    {category.label}
                  </h3>
                </div>

                <div className="lg:col-span-8 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 sm:gap-x-3 sm:gap-y-2 text-xs sm:text-sm">
                  {category.items.map((item, itemIdx) => (
                    <span key={item} className="inline-flex items-center gap-2.5 sm:gap-3">
                      <span className="font-medium text-[#F5F3FA]/90">{item}</span>
                      {itemIdx < category.items.length - 1 && (
                        <span aria-hidden="true" className="text-[#5B21B6]">
                          /
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
