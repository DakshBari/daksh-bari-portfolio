import { useEffect, useState } from 'react';
import { ArrowUpRight, Github, X } from 'lucide-react';
import type { ProjectItem } from '../config/portfolio';
import { ProjectShowcase3D } from './ProjectShowcase3D';

interface ProjectModalProps {
  project: ProjectItem | null;
  initialIndex?: number;
  onClose: () => void;
}

export function ProjectModal({
  project,
  initialIndex = 0,
  onClose,
}: ProjectModalProps) {
  const [activeIndex, setActiveIndex] = useState(initialIndex);

  useEffect(() => {
    setActiveIndex(initialIndex);
  }, [project, initialIndex]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#08080C]/85 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl border border-[#8B5CF6]/30 bg-[#101016] p-6 sm:p-8 shadow-2xl text-[#F5F3FA]"
      >
        <div className="flex items-start justify-between gap-4 pb-6 border-b border-white/[0.08]">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#FF793F]">
              {project.category}
            </p>
            <h3
              id="project-modal-title"
              className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold text-[#F5F3FA] tracking-tight"
            >
              {project.title}
            </h3>
            <p className="mt-1 text-sm text-[#A09CAB]">{project.subtitle}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#8B5CF6]/30 bg-[#15141C] text-[#A09CAB] hover:text-[#F5F3FA] hover:border-[#FF793F] transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-6">
          <ProjectShowcase3D
            title={project.title}
            screenshots={project.screenshots}
            activeIndex={activeIndex}
            onSelectIndex={setActiveIndex}
          />
        </div>

        <div className="mt-6 space-y-4">
          <p className="text-base text-[#F5F3FA]/90 leading-relaxed">
            {project.description}
          </p>
          <div className="rounded-xl bg-[#15141C] border border-[#8B5CF6]/20 p-4">
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#A78BFA]">
              Architecture Overview
            </div>
            <p className="mt-1.5 text-sm text-[#A09CAB] leading-relaxed">
              {project.architectureNote}
            </p>
          </div>
        </div>

        <div className="mt-6">
          <h4 className="font-display text-sm font-semibold text-[#F5F3FA]">
            Key Capabilities
          </h4>
          <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[#A09CAB]">
            {project.features.map((feature) => (
              <li key={feature} className="flex items-start gap-2.5">
                <span className="font-mono text-xs text-[#FF793F] mt-0.5">—</span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 pt-5 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-mono text-[#A09CAB]">
            {project.techStack.map((tech, idx) => (
              <span key={tech} className="inline-flex items-center gap-3">
                <span className="text-[#F5F3FA]">{tech}</span>
                {idx < project.techStack.length - 1 && (
                  <span aria-hidden="true" className="text-[#777380]">
                    /
                  </span>
                )}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#FF793F] hover:bg-[#FF9A5C] text-[#08080C] font-semibold text-xs sm:text-sm transition-colors whitespace-nowrap shrink-0"
              >
                <span>Live Demo</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            )}
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#8B5CF6]/35 bg-[#15141C] text-[#F5F3FA] font-medium text-xs sm:text-sm hover:border-[#A78BFA] transition-colors whitespace-nowrap shrink-0"
            >
              <Github className="w-4 h-4" />
              <span>View Source</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
