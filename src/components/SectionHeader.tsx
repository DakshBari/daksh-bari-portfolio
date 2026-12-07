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
      <div className="flex items-center gap-3 mb-4">
        <span className="font-mono text-xs text-[#FF793F] tabular-nums">{index}</span>
        <span aria-hidden="true" className="w-7 h-px bg-[#8B5CF6]/45" />
        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#A09CAB]">
          {label}
        </span>
      </div>
      <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#F5F3FA] leading-[1.08]">
        {renderTitle()}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base sm:text-lg text-[#A09CAB] leading-relaxed max-w-2xl">
          {subtitle}
        </p>
      )}
    </div>
  );
}
