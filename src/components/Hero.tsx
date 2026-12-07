import { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Code2,
  Github,
  Linkedin,
  Mail,
} from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../config/portfolio';

export function Hero() {
  const { profile, socials } = PORTFOLIO_CONFIG;
  const [imageError, setImageError] = useState(false);

  const scrollToSection = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative lg:min-h-screen flex items-center pt-22 pb-14 sm:pt-28 sm:pb-20 overflow-hidden"
    >
      {/* Radial Violet & Orange Illumination */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-[12%] w-[320px] sm:w-[520px] h-[320px] sm:h-[520px] rounded-full bg-[#8B5CF6]/[0.14] blur-[120px] sm:blur-[150px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[8%] right-[12%] w-[260px] sm:w-[400px] h-[260px] sm:h-[400px] rounded-full bg-[#FF793F]/[0.10] blur-[110px] sm:blur-[140px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-center">
          {/* Left Column: Oversized Typography & Minimal CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col items-start"
          >
            <div className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em] sm:tracking-[0.18em] text-[#A09CAB] mb-3.5 sm:mb-5 flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className="text-[#FF793F]">SPIT MUMBAI</span>
              <span aria-hidden="true" className="text-[#777380]">/</span>
              <span>COMPUTER ENG.</span>
              <span aria-hidden="true" className="text-[#777380]">/</span>
              <span className="tabular-nums">CLASS OF {profile.graduationYear}</span>
            </div>

            <p className="text-sm sm:text-base font-medium text-[#A78BFA] mb-2 sm:mb-3 tracking-tight">
              {profile.intro}
            </p>

            <h1 className="font-display text-[2.1rem] sm:text-6xl xl:text-[4.35rem] font-bold tracking-[-0.035em] text-[#F5F3FA] leading-[1.06] sm:leading-[1.03] max-w-2xl">
              Engineering ideas into{' '}
              <span className="bg-gradient-to-r from-[#A78BFA] via-[#8B5CF6] to-[#FF793F] bg-clip-text text-transparent">
                real-world
              </span>{' '}
              solutions.
            </h1>

            <p className="mt-4 sm:mt-5 text-[13px] sm:text-base font-medium text-[#F5F3FA]/90 flex flex-wrap items-center gap-x-2.5 sm:gap-x-3 gap-y-1">
              {profile.supportingRoles.map((role, index) => (
                <span key={role} className="inline-flex items-center gap-2.5 sm:gap-3">
                  <span>{role}</span>
                  {index < profile.supportingRoles.length - 1 && (
                    <span aria-hidden="true" className="text-[#8B5CF6]">
                      |
                    </span>
                  )}
                </span>
              ))}
            </p>

            <p className="mt-3 sm:mt-4 text-sm sm:text-[17px] text-[#A09CAB] leading-relaxed max-w-xl">
              {profile.description}
            </p>

            {/* Primary CTAs */}
            <div className="mt-6 sm:mt-8 w-full sm:w-auto grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-3 sm:gap-4">
              <button
                type="button"
                onClick={() => scrollToSection('#projects')}
                className="inline-flex items-center justify-center gap-2 px-4 sm:px-6 min-h-[46px] py-3 sm:py-3.5 rounded-lg bg-[#FF793F] hover:bg-[#FF9A5C] text-[#08080C] font-semibold text-xs sm:text-sm transition-all duration-150 whitespace-nowrap shrink-0 shadow-[0_10px_30px_-8px_rgba(255,121,63,0.5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF9A5C]"
              >
                <span>Explore Work</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('#contact')}
                className="inline-flex items-center justify-center gap-2 px-4 sm:px-6 min-h-[46px] py-3 sm:py-3.5 rounded-lg border border-[#8B5CF6]/35 bg-[#101016]/80 text-[#F5F3FA] font-medium text-xs sm:text-sm hover:border-[#A78BFA] hover:bg-[#15141C] transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
              >
                <span>Let&apos;s Connect</span>
              </button>
            </div>

            {/* Social Links */}
            <div className="mt-7 sm:mt-9 pt-5 sm:pt-6 border-t border-white/[0.08] w-full max-w-xl grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-x-5 gap-y-2 sm:gap-x-6 sm:gap-y-3 text-xs sm:text-sm text-[#A09CAB]">
              <a
                href={socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="nav-underline min-h-[38px] inline-flex items-center gap-2 hover:text-[#F5F3FA] transition-colors whitespace-nowrap shrink-0"
              >
                <Github className="w-4 h-4 text-[#A78BFA]" />
                <span>GitHub</span>
              </a>

              <a
                href={socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="nav-underline min-h-[38px] inline-flex items-center gap-2 hover:text-[#F5F3FA] transition-colors whitespace-nowrap shrink-0"
              >
                <Linkedin className="w-4 h-4 text-[#A78BFA]" />
                <span>LinkedIn</span>
              </a>

              <a
                href={socials.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="nav-underline min-h-[38px] inline-flex items-center gap-2 hover:text-[#F5F3FA] transition-colors whitespace-nowrap shrink-0"
              >
                <Code2 className="w-4 h-4 text-[#A78BFA]" />
                <span>LeetCode</span>
              </a>

              <a
                href={`mailto:${socials.email}`}
                className="nav-underline min-h-[38px] inline-flex items-center gap-2 hover:text-[#F5F3FA] transition-colors whitespace-nowrap shrink-0"
              >
                <Mail className="w-4 h-4 text-[#FF793F]" />
                <span>Email</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Framed Portrait Composition */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[270px] sm:max-w-[350px] lg:max-w-[410px]">
              {/* Subtle Violet & Orange Ambient Rim Behind Portrait */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 sm:-inset-4 rounded-3xl bg-gradient-to-tr from-[#8B5CF6]/20 via-transparent to-[#FF793F]/15 blur-xl sm:blur-2xl"
              />

              <div className="relative rounded-2xl border border-[#8B5CF6]/35 bg-[#101016] p-1.5 sm:p-2 shadow-[0_24px_60px_-15px_rgba(8,8,12,0.95)]">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-[#15141C]">
                  {!imageError ? (
                    <img
                      src={profile.portraitUrl}
                      alt={profile.portraitAlt}
                      referrerPolicy="no-referrer"
                      onError={() => setImageError(true)}
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-[#15141C] text-[#A78BFA] font-display text-3xl font-semibold">
                      {profile.monogram}
                    </div>
                  )}

                  {/* Measured bottom scrim for legibility */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-20 sm:h-24 bg-gradient-to-t from-[#08080C]/85 via-[#08080C]/30 to-transparent"
                  />

                  <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-4 flex items-center justify-between text-xs">
                    <span className="font-display font-medium text-[#F5F3FA]">
                      {profile.shortName}
                    </span>
                    <span className="font-mono text-[#FF9A5C] tabular-nums">
                      SPIT &apos;{profile.graduationYear.slice(-2)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
