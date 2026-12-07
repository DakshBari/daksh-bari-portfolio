import { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  FileText,
  Github,
  Linkedin,
  Mail,
} from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../config/portfolio';

interface ContactProps {
  onResumeClick: () => void;
  resumeNotice: string | null;
}

export function Contact({ onResumeClick, resumeNotice }: ContactProps) {
  const { contact, socials, profile } = PORTFOLIO_CONFIG;
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(socials.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${socials.email}`;
    }
  };

  return (
    <section
      id="contact"
      className="relative pt-24 sm:pt-36 pb-16 bg-[#101016] border-t border-white/[0.06] overflow-hidden"
    >
      {/* Subtle Violet & Orange Ambient Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 w-[480px] h-[480px] rounded-full bg-[#8B5CF6]/[0.11] blur-[160px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-[12%] w-[360px] h-[360px] rounded-full bg-[#FF793F]/[0.08] blur-[150px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex items-center gap-3 mb-5">
            <span className="font-mono text-xs text-[#FF793F] tabular-nums">07</span>
            <span aria-hidden="true" className="w-7 h-px bg-[#8B5CF6]/45" />
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#A09CAB]">
              Contact
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8">
              <h2 className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-bold tracking-[-0.035em] leading-[1.05] text-[#F5F3FA] max-w-3xl">
                Have an idea? Let&apos;s build something{' '}
                <span className="bg-gradient-to-r from-[#A78BFA] to-[#FF793F] bg-clip-text text-transparent">
                  meaningful
                </span>
                .
              </h2>
              <p className="mt-5 text-base sm:text-lg text-[#A09CAB] leading-relaxed max-w-2xl">
                {contact.description}
              </p>
            </div>

            <div className="lg:col-span-4 lg:text-right">
              <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#777380] mb-2">
                Direct Email
              </div>
              <a
                href={`mailto:${socials.email}`}
                className="nav-underline inline-block font-display text-xl sm:text-2xl font-semibold text-[#F5F3FA] hover:text-[#FF9A5C] transition-colors break-all"
              >
                {socials.email}
              </a>
            </div>
          </div>

          {/* Primary Actions */}
          <div className="mt-12 pt-10 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="flex flex-wrap items-center gap-3.5">
              <a
                href={`mailto:${socials.email}`}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#FF793F] hover:bg-[#FF9A5C] text-[#08080C] font-semibold text-sm transition-colors whitespace-nowrap shrink-0 shadow-[0_10px_30px_-8px_rgba(255,121,63,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF9A5C]"
              >
                <Mail className="w-4 h-4" />
                <span>Send an Email</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg border border-[#8B5CF6]/35 bg-[#15141C] text-[#F5F3FA] font-mono text-xs sm:text-sm hover:border-[#A78BFA] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[#FF793F]" />
                    <span className="text-[#FF9A5C]">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[#A78BFA]" />
                    <span>Copy Address</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={onResumeClick}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg border border-[#8B5CF6]/35 bg-[#15141C] text-[#F5F3FA] font-medium text-sm hover:border-[#FF793F] hover:text-[#FF9A5C] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
              >
                <FileText className="w-4 h-4 text-[#FF793F]" />
                <span>Resume</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-7 text-sm text-[#A09CAB]">
              <a
                href={socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="nav-underline inline-flex items-center gap-2 hover:text-[#F5F3FA] transition-colors whitespace-nowrap shrink-0"
              >
                <Linkedin className="w-4 h-4 text-[#A78BFA]" />
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#777380]" />
              </a>

              <a
                href={socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="nav-underline inline-flex items-center gap-2 hover:text-[#F5F3FA] transition-colors whitespace-nowrap shrink-0"
              >
                <Github className="w-4 h-4 text-[#A78BFA]" />
                <span>GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#777380]" />
              </a>

              <a
                href={socials.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="nav-underline inline-flex items-center gap-2 hover:text-[#F5F3FA] transition-colors whitespace-nowrap shrink-0"
              >
                <Code2 className="w-4 h-4 text-[#A78BFA]" />
                <span>LeetCode</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#777380]" />
              </a>
            </div>
          </div>

          {resumeNotice && (
            <p role="status" className="mt-4 text-xs sm:text-sm text-[#FF9A5C]">
              {resumeNotice}
            </p>
          )}
        </motion.div>

        {/* Minimal Footer */}
        <footer className="mt-20 pt-8 border-t border-white/[0.08] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#777380]">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-medium text-[#F5F3FA]">{profile.fullName}</span>
            <span aria-hidden="true">·</span>
            <span>{profile.institution}</span>
          </div>

          <div className="flex items-center">
            <span className="font-mono tabular-nums">
              &copy; {new Date().getFullYear()} {profile.shortName}
            </span>
          </div>
        </footer>
      </div>
    </section>
  );
}
