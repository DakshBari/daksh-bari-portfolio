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
      className="relative py-24 sm:py-32 bg-[#08080C] border-t border-white/[0.06]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[12%] bottom-1/4 w-[360px] h-[360px] rounded-full bg-[#8B5CF6]/[0.07] blur-[150px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeader
          index="06"
          label="Open Source & Code"
          title={githubShowcase.heading}
          highlightWord="Improving."
          subtitle={githubShowcase.tagline}
        />

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Profile Card & Static Violet/Orange Activity Mosaic */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 rounded-2xl border border-[#8B5CF6]/25 bg-[#101016] p-6 sm:p-8"
          >
            <div className="flex items-center justify-between gap-4 pb-6 border-b border-white/[0.07]">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-[#15141C] border border-[#8B5CF6]/35 flex items-center justify-center text-[#F5F3FA]">
                  <Github className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-[#F5F3FA]">
                    @{githubShowcase.username}
                  </h3>
                  <p className="text-xs text-[#777380]">
                    Public Repositories · GitHub
                  </p>
                </div>
              </div>

              <a
                href={githubShowcase.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#8B5CF6]/35 bg-[#15141C] text-xs font-medium text-[#F5F3FA] hover:border-[#FF793F] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Profile</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#FF793F]" />
              </a>
            </div>

            <div className="mt-6 rounded-xl bg-[#08080C] border border-white/[0.06] p-4">
              <div className="flex items-center justify-between text-[11px] text-[#777380] mb-3 font-mono">
                <span>ACTIVITY PREVIEW</span>
                <span>STATIC VIEW</span>
              </div>

              <div className="grid gap-1.5" aria-hidden="true">
                {STATIC_MATRIX.map((row, rIdx) => (
                  <div key={rIdx} className="grid grid-cols-18 gap-1.5">
                    {row.map((level, cIdx) => (
                      <div
                        key={`${rIdx}-${cIdx}`}
                        className={`aspect-square rounded-[3px] ${LEVEL_CLASSES[level]}`}
                      />
                    ))}
                  </div>
                ))}
              </div>

              <div className="mt-3 pt-3 border-t border-white/[0.06] flex items-center justify-between text-[11px] text-[#777380]">
                <span>Consistent iteration across builds</span>
                <a
                  href={githubShowcase.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#A78BFA] hover:text-[#FF793F] transition-colors font-medium"
                >
                  Open GitHub ↗
                </a>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-white/[0.07]">
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#777380]">
                Frequent Stack
              </div>
              <div className="mt-2.5 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-xs font-mono text-[#A09CAB]">
                {githubShowcase.frequentTech.map((tech, idx) => (
                  <span key={tech} className="inline-flex items-center gap-2.5">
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
                className="py-7 px-3 sm:px-5 hover:bg-[#101016] transition-colors flex flex-col sm:flex-row sm:items-start justify-between gap-5"
              >
                <div className="max-w-xl">
                  <div className="flex items-center gap-3">
                    <FolderGit2 className="w-4 h-4 text-[#FF793F] shrink-0" />
                    <h4 className="font-display text-xl font-semibold text-[#F5F3FA] tracking-tight">
                      {repo.name}
                    </h4>
                  </div>
                  <p className="mt-2 text-sm text-[#A09CAB] leading-relaxed">
                    {repo.description}
                  </p>
                  <div className="mt-3 font-mono text-xs text-[#A78BFA]">
                    {repo.language}
                  </div>
                </div>

                <div className="flex items-center gap-4 shrink-0 pt-1">
                  {repo.liveUrl && (
                    <a
                      href={repo.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="nav-underline inline-flex items-center gap-1 text-xs font-mono uppercase tracking-[0.12em] text-[#FF793F] hover:text-[#FF9A5C] transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Live</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                  <a
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="nav-underline inline-flex items-center gap-1 text-xs font-mono uppercase tracking-[0.12em] text-[#F5F3FA] hover:text-[#A78BFA] transition-colors whitespace-nowrap shrink-0"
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
