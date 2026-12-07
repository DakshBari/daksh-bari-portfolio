import { useRef, useState, type MouseEvent } from 'react';
import type { ProjectScreenshot } from '../config/portfolio';
import { useIsMobileViewport, usePrefersReducedMotion } from '../utils/webgl';

interface ProjectShowcase3DProps {
  title: string;
  screenshots: ProjectScreenshot[];
  activeIndex: number;
  onSelectIndex: (index: number) => void;
  onExpand?: () => void;
}

export function ProjectShowcase3D({
  title,
  screenshots,
  activeIndex,
  onSelectIndex,
  onExpand,
}: ProjectShowcase3DProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const isMobile = useIsMobileViewport();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 50, hovering: false });
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const activeShot = screenshots[activeIndex] ?? screenshots[0];

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || isMobile || !frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    const ry = (px - 0.5) * 9;
    const rx = -(py - 0.5) * 7;

    setTilt({
      rx,
      ry,
      mx: px * 100,
      my: py * 100,
      hovering: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt((prev) => ({ ...prev, rx: 0, ry: 0, hovering: false }));
  };

  return (
    <div className="space-y-3 sm:space-y-4">
      {/* 3D Perspective Tilt Container */}
      <div
        ref={frameRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform:
            reducedMotion || isMobile
              ? undefined
              : `perspective(1200px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transition: tilt.hovering
            ? 'transform 80ms linear'
            : 'transform 400ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
        className="relative rounded-2xl border border-[#8B5CF6]/25 bg-[#15141C] p-2.5 sm:p-4 shadow-[0_28px_60px_-20px_rgba(8,8,12,0.95)] will-change-transform"
      >
        {/* Cursor-Following Violet / Orange Ambient Spotlight */}
        {!reducedMotion && (
          <div
            aria-hidden="true"
            style={{
              background: `radial-gradient(420px circle at ${tilt.mx}% ${tilt.my}%, rgba(139, 92, 246, 0.16), rgba(255, 121, 63, 0.06) 45%, transparent 72%)`,
              opacity: tilt.hovering ? 1 : 0,
            }}
            className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300"
          />
        )}

        {/* Top Bar Inside Product Frame */}
        <div className="relative z-10 flex items-center justify-between gap-2 pb-2.5 mb-2.5 sm:pb-3 sm:mb-3 border-b border-white/[0.06]">
          <div className="flex items-center gap-1.5 sm:gap-2 min-w-0 text-[11px] sm:text-xs font-mono text-[#A09CAB]">
            <span className="text-[#A78BFA] truncate">{title}</span>
            <span aria-hidden="true" className="text-[#777380] shrink-0">/</span>
            <span className="text-[#F5F3FA] truncate">{activeShot.label}</span>
          </div>

          {onExpand && (
            <button
              type="button"
              onClick={onExpand}
              className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.12em] text-[#FF9A5C] hover:text-[#F5F3FA] transition-colors whitespace-nowrap shrink-0 py-1 px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] rounded-sm"
            >
              Inspect View
            </button>
          )}
        </div>

        {/* Screenshot Viewport */}
        <div
          onClick={onExpand}
          className={`relative z-10 aspect-[4/3] sm:aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/[0.07] ${
            activeShot.tone === 'light' ? 'bg-white' : 'bg-[#09090D]'
          } ${onExpand ? 'cursor-pointer' : ''}`}
        >
          {!failedImages[activeShot.src] ? (
            <img
              key={activeShot.src}
              src={activeShot.src}
              alt={`${title} — ${activeShot.label}`}
              referrerPolicy="no-referrer"
              onError={() =>
                setFailedImages((prev) => ({ ...prev, [activeShot.src]: true }))
              }
              className={`w-full h-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                activeShot.fit === 'contain'
                  ? 'object-contain p-1 sm:p-3'
                  : 'object-cover object-top group-hover:scale-[1.02]'
              }`}
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center text-center p-6 text-[#A09CAB]">
              <span className="font-display text-lg font-semibold text-[#F5F3FA]">
                {title}
              </span>
              <span className="mt-1 text-xs">{activeShot.caption}</span>
            </div>
          )}
        </div>

        {/* Caption Bar */}
        <p className="relative z-10 mt-2.5 sm:mt-3 text-[11px] sm:text-xs text-[#A09CAB] leading-relaxed">
          {activeShot.caption}
        </p>
      </div>

      {/* Interactive View Switcher Tabs when project has multiple screenshots */}
      {screenshots.length > 1 && (
        <div
          role="tablist"
          aria-label={`${title} product screens`}
          className="flex overflow-x-auto no-scrollbar sm:flex-wrap gap-2 pb-1"
        >
          {screenshots.map((shot, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={shot.label}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectIndex(idx)}
                className={`px-3.5 min-h-[38px] sm:min-h-[34px] py-1.5 rounded-lg text-xs font-medium border transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] ${
                  isActive
                    ? 'bg-[#8B5CF6]/20 text-[#F5F3FA] border-[#8B5CF6]/60'
                    : 'bg-[#101016] text-[#A09CAB] border-white/[0.08] hover:text-[#F5F3FA] hover:border-[#8B5CF6]/35'
                }`}
              >
                {shot.label}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
