import { ArrowUpRight, FolderGit2, Github } from 'lucide-react';
import { motion } from 'motion/react';
import { PORTFOLIO_CONFIG } from '../config/portfolio';
import { SectionHeader } from './SectionHeader';

const STATIC_MATRIX: number[][] = [
  [0, 1, 2, 1, 0, 2, 3, 2, 1, 0, 1, 3, 2, 1, 2, 3, 2, 1],
  [1, 2, 3, 2, 1, 1, 2, 3, 2, 1, 2, 2, 3, 2, 1, 2, 3, 2],
  [0, 1, 1, 3, 2, 0, 1, 2, 3, 2, 1, 1, 2, 3, 2, 1, 2, 3],
  [1, 0, 2, 2, 3, 2, 1, 0, 2, 3, 2, 2, 1, 2, 3, 2, 1, 2],
  [2, 1, 1, 2, 1, 3, 2, 1, 1, 2, 3, 2, 2, 1, 2, 3, 2, 1],
];

const LEVEL_CLASSES = [
  'bg-white/[0.04]',
  'bg-[#5B21B6]/55 border border-[#8B5CF6]/20',
  'bg-[#8B5CF6]/70 border border-[#A78BFA]/30',
  'bg-[#FF793F]',
];

export function GitHubActivity() {
  const { githubShowcase } = PORTFOLIO_CONFIG;

  return (
    <section
      id="github"
      className="relative py-14 sm:py-24 lg:py-32 bg-[#08080C] border-t border-white/[0.06] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[12%] bottom-1/4 w-[260px] sm:w-[360px] h-[260px] sm:h-[360px] rounded-full bg-[#8B5CF6]/[0.07] blur-[110px] sm:blur-[150px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8">
        <SectionHeader
          index="06"
          label="Open Source & Code"
          title={githubShowcase.heading}
          highlightWord="Improving."
          subtitle={githubShowcase.tagline}
        />

        <div className="mt-8 sm:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-start">
          {/* Profile Card & Static Violet/Orange Activity Mosaic */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 rounded-2xl border border-[#8B5CF6]/25 bg-[#101016] p-4 sm:p-8"
          >
            <div className="flex items-center justify-between gap-3 pb-5 sm:pb-6 border-b border-white/[0.07]">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#15141C] border border-[#8B5CF6]/35 flex items-center justify-center text-[#F5F3FA] shrink-0">
                  <Github className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-display text-base sm:text-lg font-semibold text-[#F5F3FA] truncate">
                    @{githubShowcase.username}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-[#777380] truncate">
                    Public Repositories · GitHub
                  </p>
                </div>
              </div>

              <a
                href={githubShowcase.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 min-h-[38px] py-2 rounded-lg border border-[#8B5CF6]/35 bg-[#15141C] text-xs font-medium text-[#F5F3FA] hover:border-[#FF793F] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Profile</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#FF793F]" />
              </a>
            </div>

            <div className="mt-5 sm:mt-6 rounded-xl bg-[#08080C] border border-white/[0.06] p-3.5 sm:p-4">
              <div className="flex items-center justify-between text-[10px] sm:text-[11px] text-[#777380] mb-2.5 sm:mb-3 font-mono">
                <span>ACTIVITY PREVIEW</span>
                <span>STATIC VIEW</span>
              </div>

              <div className="grid gap-1 sm:gap-1.5" aria-hidden="true">
                {STATIC_MATRIX.map((row, rIdx) => (
                  <div key={rIdx} className="grid grid-cols-18 gap-1 sm:gap-1.5">
                    {row.map((level, cIdx) => (
                      <div
                        key={`${rIdx}-${cIdx}`}
                        className={`aspect-square rounded-[2px] sm:rounded-[3px] ${LEVEL_CLASSES[level]}`}
                      />
                    ))}
                  </div>
                ))}
              </div>

              <div className="mt-3 pt-3 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#777380]">
                <span>Consistent iteration across builds</span>
                <a
                  href={githubShowcase.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#A78BFA] hover:text-[#FF793F] transition-colors font-medium whitespace-nowrap"
                >
                  Open GitHub ↗
                </a>
              </div>
            </div>

            <div className="mt-5 sm:mt-6 pt-4 sm:pt-5 border-t border-white/[0.07]">
              <div className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-[#777380]">
                Frequent Stack
              </div>
              <div className="mt-2 sm:mt-2.5 flex flex-wrap items-center gap-x-2 sm:gap-x-2.5 gap-y-1 sm:gap-y-1.5 text-[11px] sm:text-xs font-mono text-[#A09CAB]">
                {githubShowcase.frequentTech.map((tech, idx) => (
                  <span key={tech} className="inline-flex items-center gap-2 sm:gap-2.5">
                    <span className="text-[#F5F3FA]">{tech}</span>
                    {idx < githubShowcase.frequentTech.length - 1 && (
                      <span aria-hidden="true" className="text-[#5B21B6]">
                        /
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Repository Showcase List */}
          <div className="lg:col-span-7 border-y border-white/[0.08] divide-y divide-white/[0.08]">
            {githubShowcase.repositories.map((repo, idx) => (
              <motion.div
                key={repo.name}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.38, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="py-5 sm:py-7 px-1 sm:px-5 hover:bg-[#101016] transition-colors flex flex-col sm:flex-row sm:items-start justify-between gap-3.5 sm:gap-5"
              >
                <div className="max-w-xl">
                  <div className="flex items-center gap-2.5 sm:gap-3">
                    <FolderGit2 className="w-4 h-4 text-[#FF793F] shrink-0" />
                    <h4 className="font-display text-lg sm:text-xl font-semibold text-[#F5F3FA] tracking-tight">
                      {repo.name}
                    </h4>
                  </div>
                  <p className="mt-1.5 sm:mt-2 text-[13px] sm:text-sm text-[#A09CAB] leading-relaxed">
                    {repo.description}
                  </p>
                  <div className="mt-2.5 sm:mt-3 font-mono text-[11px] sm:text-xs text-[#A78BFA]">
                    {repo.language}
                  </div>
                </div>

                <div className="flex items-center gap-5 shrink-0 pt-0.5 sm:pt-1">
                  {repo.liveUrl && (
                    <a
                      href={repo.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="nav-underline min-h-[36px] inline-flex items-center gap-1 text-xs font-mono uppercase tracking-[0.12em] text-[#FF793F] hover:text-[#FF9A5C] transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Live</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                  <a
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="nav-underline min-h-[36px] inline-flex items-center gap-1 text-xs font-mono uppercase tracking-[0.12em] text-[#F5F3FA] hover:text-[#A78BFA] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Repo</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
