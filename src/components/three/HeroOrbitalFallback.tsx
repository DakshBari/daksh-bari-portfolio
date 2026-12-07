export function HeroOrbitalFallback() {
  return (
    <div
      aria-hidden="true"
      className="w-full h-full flex items-center justify-center relative select-none"
    >
      <div className="absolute w-72 h-72 rounded-full bg-[#8B5CF6]/15 blur-[90px]" />
      <div className="absolute w-44 h-44 rounded-full bg-[#FF793F]/12 blur-[70px] translate-x-10 -translate-y-8" />

      <svg
        viewBox="0 0 360 360"
        className="w-72 h-72 sm:w-96 sm:h-96 relative z-10"
      >
        <defs>
          <linearGradient id="fbVioletOrange" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#A78BFA" />
            <stop offset="55%" stopColor="#8B5CF6" />
            <stop offset="100%" stopColor="#FF793F" />
          </linearGradient>
        </defs>

        <ellipse
          cx="180"
          cy="180"
          rx="145"
          ry="52"
          transform="rotate(-24 180 180)"
          fill="none"
          stroke="url(#fbVioletOrange)"
          strokeOpacity="0.55"
          strokeWidth="1.25"
        />
        <ellipse
          cx="180"
          cy="180"
          rx="125"
          ry="44"
          transform="rotate(32 180 180)"
          fill="none"
          stroke="#A78BFA"
          strokeOpacity="0.45"
          strokeWidth="1"
        />
        <circle
          cx="180"
          cy="180"
          r="98"
          fill="none"
          stroke="#8B5CF6"
          strokeOpacity="0.25"
          strokeDasharray="4 6"
          strokeWidth="1"
        />
        <polygon
          points="180,126 227,153 227,207 180,234 133,207 133,153"
          fill="#15141C"
          stroke="#8B5CF6"
          strokeWidth="1.5"
        />
        <polygon
          points="180,148 208,164 208,196 180,212 152,196 152,164"
          fill="none"
          stroke="#FF793F"
          strokeOpacity="0.85"
          strokeWidth="1.25"
        />
        <circle cx="180" cy="180" r="8" fill="#FF793F" />
        <circle cx="294" cy="126" r="4" fill="#A78BFA" />
        <circle cx="76" cy="240" r="3.5" fill="#FF793F" />
      </svg>
    </div>
  );
}
