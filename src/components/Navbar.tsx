import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../config/portfolio';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-4 sm:px-6 pt-3 sm:pt-4 pointer-events-none">
      <div
        className={`pointer-events-auto mx-auto transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] rounded-full ${
          isScrolled || mobileOpen
            ? 'max-w-5xl bg-[#101016]/90 border border-[#8B5CF6]/25 px-5 sm:px-7 h-14 shadow-[0_12px_40px_-14px_rgba(139,92,246,0.28)]'
            : 'max-w-7xl bg-[#08080C]/55 border border-white/[0.08] px-5 sm:px-8 h-16'
        } flex items-center justify-between gap-6`}
      >
        {/* Typographic Logo */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#home');
          }}
          className="inline-flex items-center gap-2.5 font-display text-base sm:text-lg font-semibold tracking-tight text-[#F5F3FA] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] rounded-full"
        >
          <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#15141C] border border-[#8B5CF6]/40 font-mono text-xs text-[#A78BFA]">
            {PORTFOLIO_CONFIG.profile.monogram}
          </span>
          <span>
            {PORTFOLIO_CONFIG.profile.shortName}
            <span className="text-[#FF793F]">.</span>
          </span>
        </a>

        {/* Clean Horizontal Nav Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7"
        >
          {PORTFOLIO_CONFIG.navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.href);
              }}
              className="nav-underline py-1 text-sm font-medium text-[#A09CAB] hover:text-[#F5F3FA] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] rounded-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Orange Primary CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#contact');
            }}
            className="hidden md:inline-flex items-center justify-center px-4 py-2 rounded-full bg-[#FF793F] hover:bg-[#FF9A5C] text-[#08080C] text-xs font-semibold tracking-wide transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF9A5C]"
          >
            Let&apos;s Talk
          </a>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#8B5CF6]/30 bg-[#15141C] text-[#F5F3FA] hover:border-[#FF793F] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="pointer-events-auto md:hidden mt-2 mx-auto max-w-5xl rounded-xl border border-[#8B5CF6]/25 bg-[#101016]/95 p-5 shadow-2xl">
          <nav aria-label="Mobile Navigation" className="flex flex-col divide-y divide-white/[0.06]">
            {PORTFOLIO_CONFIG.navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className="py-3 font-display text-base font-medium text-[#A09CAB] hover:text-[#F5F3FA] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#contact');
            }}
            className="mt-4 inline-flex items-center justify-center w-full py-3 rounded-lg bg-[#FF793F] hover:bg-[#FF9A5C] text-[#08080C] text-xs uppercase tracking-[0.14em] font-semibold transition-colors"
          >
            Let&apos;s Talk
          </a>
        </div>
      )}
    </header>
  );
}
