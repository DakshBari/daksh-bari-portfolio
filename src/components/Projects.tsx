import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Github, Maximize2 } from 'lucide-react';
import { PORTFOLIO_CONFIG, type ProjectItem } from '../config/portfolio';
import { SectionHeader } from './SectionHeader';
import { ProjectShowcase3D } from './ProjectShowcase3D';
import { ProjectModal } from './ProjectModal';

export function Projects() {
  const { projects } = PORTFOLIO_CONFIG;
  const [selectedProject, setSelectedProject] = useState<{
    project: ProjectItem;
    index: number;
  } | null>(null);

  const [activeIndices, setActiveIndices] = useState<Record<string, number>>({
    fitquest: 0,
    finsync: 0,
    agrovision: 0,
  });

  return (
    <section
      id="projects"
      className="relative py-14 sm:py-24 lg:py-32 border-t border-white/[0.06] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-1/3 w-[280px] sm:w-[440px] h-[280px] sm:h-[440px] rounded-full bg-[#8B5CF6]/[0.08] blur-[120px] sm:blur-[160px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-1/4 w-[260px] sm:w-[380px] h-[260px] sm:h-[380px] rounded-full bg-[#FF793F]/[0.07] blur-[110px] sm:blur-[150px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8">
        <SectionHeader
          index="02"
          label="Featured Projects"
          title="Software products engineered to ship."
          highlightWord="engineered to ship"
          subtitle="Explore interactive screenshots of my full-stack platforms and computer vision systems."
        />

        <div className="mt-10 sm:mt-16 space-y-16 sm:space-y-24 lg:space-y-32">
          {projects.map((project, idx) => {
            const previewLeft = idx % 2 === 0;
            const activeShotIdx = activeIndices[project.id] ?? 0;

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="group grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-14 items-center"
              >
                {/* Interactive 3D Perspective Product Showcase */}
                <div
                  className={`lg:col-span-7 ${
                    previewLeft ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <ProjectShowcase3D
                    title={project.title}
                    screenshots={project.screenshots}
                    activeIndex={activeShotIdx}
                    onSelectIndex={(newIdx) =>
                      setActiveIndices((prev) => ({
                        ...prev,
                        [project.id]: newIdx,
                      }))
                    }
                    onExpand={() =>
                      setSelectedProject({ project, index: activeShotIdx })
                    }
                  />
                </div>

                {/* Product Narrative & Technical Metadata */}
                <div
                  className={`lg:col-span-5 flex flex-col justify-between ${
                    previewLeft ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[#FF793F]">
                        {project.category}
                      </span>
                      <span className="font-mono text-xs text-[#777380] tabular-nums shrink-0">
                        {project.index}
                      </span>
                    </div>

                    <h3 className="mt-2 sm:mt-3 font-display text-2xl sm:text-4xl font-semibold text-[#F5F3FA] tracking-[-0.03em]">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm font-medium text-[#A78BFA]">
                      {project.subtitle}
                    </p>

                    <p className="mt-3 sm:mt-4 text-sm sm:text-base text-[#A09CAB] leading-relaxed">
                      {project.description}
                    </p>

                    <ul className="mt-4 sm:mt-5 pt-4 sm:pt-5 border-t border-white/[0.07] space-y-1.5 sm:space-y-2 text-[13px] sm:text-sm text-[#A09CAB]">
                      {project.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2.5">
                          <span className="font-mono text-xs text-[#8B5CF6] mt-0.5 shrink-0">
                            —
                          </span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 sm:mt-6 pt-4 sm:pt-5 border-t border-white/[0.07]">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 sm:gap-x-2.5 sm:gap-y-1.5 text-[11px] sm:text-xs font-mono text-[#777380]">
                      {project.techStack.map((tech, techIdx) => (
                        <span key={tech} className="inline-flex items-center gap-2 sm:gap-2.5">
                          <span className="text-[#F5F3FA]/90">{tech}</span>
                          {techIdx < project.techStack.length - 1 && (
                            <span aria-hidden="true" className="text-[#5B21B6]">
                              /
                            </span>
                          )}
                        </span>
                      ))}
                    </div>

                    <div className="mt-5 sm:mt-6 flex flex-wrap items-center gap-2.5 sm:gap-3.5">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-1.5 px-4 min-h-[42px] py-2.5 rounded-lg bg-[#FF793F] hover:bg-[#FF9A5C] text-[#08080C] font-semibold text-xs sm:text-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF9A5C]"
                        >
                          <span>Live Demo</span>
                          <ArrowUpRight className="w-4 h-4" />
                        </a>
                      )}

                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 px-4 min-h-[42px] py-2.5 rounded-lg border border-[#8B5CF6]/35 bg-[#101016] text-[#F5F3FA] font-medium text-xs sm:text-sm hover:border-[#A78BFA] hover:bg-[#15141C] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
                      >
                        <Github className="w-4 h-4 text-[#A78BFA]" />
                        <span>GitHub</span>
                      </a>

                      <button
                        type="button"
                        onClick={() =>
                          setSelectedProject({ project, index: activeShotIdx })
                        }
                        className="nav-underline inline-flex items-center gap-1.5 px-2.5 min-h-[42px] py-2 text-xs sm:text-sm font-medium text-[#A78BFA] hover:text-[#F5F3FA] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
                      >
                        <Maximize2 className="w-3.5 h-3.5" />
                        <span>Architecture</span>
                      </button>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      <ProjectModal
        project={selectedProject?.project ?? null}
        initialIndex={selectedProject?.index ?? 0}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
