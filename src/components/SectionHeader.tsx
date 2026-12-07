interface SectionHeaderProps {
  index: string;
  label: string;
  title: string;
  highlightWord?: string;
  subtitle?: string;
}

export function SectionHeader({
  index,
  label,
  title,
  highlightWord,
  subtitle,
}: SectionHeaderProps) {
  const renderTitle = () => {
    if (!highlightWord || !title.includes(highlightWord)) {
      return title;
    }
    const parts = title.split(highlightWord);
    return (
      <>
        {parts[0]}
        <span className="bg-gradient-to-r from-[#A78BFA] to-[#FF793F] bg-clip-text text-transparent">
          {highlightWord}
        </span>
        {parts.slice(1).join(highlightWord)}
      </>
    );
  };

  return (
    <div className="max-w-4xl">
      <div className="flex items-center gap-2.5 sm:gap-3 mb-3 sm:mb-4">
        <span className="font-mono text-xs text-[#FF793F] tabular-nums">{index}</span>
        <span aria-hidden="true" className="w-6 sm:w-7 h-px bg-[#8B5CF6]/45" />
        <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] sm:tracking-[0.18em] text-[#A09CAB]">
          {label}
        </span>
      </div>
      <h2 className="font-display text-[1.75rem] sm:text-4xl lg:text-5xl font-semibold tracking-[-0.03em] text-[#F5F3FA] leading-[1.1]">
        {renderTitle()}
      </h2>
      {subtitle && (
        <p className="mt-3 sm:mt-4 text-sm sm:text-base lg:text-lg text-[#A09CAB] leading-relaxed max-w-2xl">
          {subtitle}
        </p>
      )}
    </div>
  );
}
