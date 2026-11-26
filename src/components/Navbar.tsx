import { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { COMPANY_INFO } from '../data/company';

interface NavbarProps {
  onNavigateContact: () => void;
}

const NAV_LINKS = [
  { label: 'Products', href: '#products' },
  { label: 'Solutions', href: '#solutions' },
  { label: 'Our Network', href: '#network' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ onNavigateContact }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#17251E]/95 backdrop-blur-md border-b border-[#323D35] py-3'
            : 'bg-transparent py-5 lg:py-6'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#top"
            className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#F3F0E7] whitespace-nowrap shrink-0 hover:text-[#C8E66B] transition-colors"
          >
            {COMPANY_INFO.brandName}
          </a>

          {/* Zone 2: 5 Single-line Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-7 lg:gap-9 text-sm font-medium text-[#F3F0E7]/85"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.href);
                }}
                className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#F3F0E7] transition-colors group"
              >
                {link.label}
                <span className="absolute left-0 bottom-0 h-[1.5px] w-0 bg-[#C8E66B] transition-all duration-200 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 Primary Action CTA */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onNavigateContact();
              }}
              className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 bg-[#C8E66B] text-[#17251E] text-sm font-semibold tracking-tight rounded-sm hover:bg-[#d8f08a] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Let&apos;s Talk
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#F3F0E7] border border-[#323D35] rounded-sm hover:border-[#C8E66B] transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Editorial Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 bg-[#17251E] text-[#F3F0E7] flex flex-col justify-between pt-24 pb-10 px-6 md:hidden overflow-y-auto"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-2">
              {NAV_LINKS.map((link, idx) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.href);
                  }}
                  className="group flex items-baseline justify-between py-4 border-b border-[#323D35] font-display text-3xl font-bold tracking-tight text-[#F3F0E7] hover:text-[#C8E66B] transition-colors"
                >
                  <span>{link.label}</span>
                  <span className="font-mono text-xs text-[#F3F0E7]/50 tabular-nums">
                    0{idx + 1}
                  </span>
                </a>
              ))}
            </nav>

            <div className="pt-8 space-y-5">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onNavigateContact();
                }}
                className="w-full flex items-center justify-center gap-2 py-4 px-6 bg-[#C8E66B] text-[#17251E] font-semibold text-base rounded-sm cursor-pointer"
              >
                Let&apos;s Talk
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <div className="flex flex-col gap-1 text-sm text-[#F3F0E7]/70">
                <span>{COMPANY_INFO.headquartersShort}</span>
                <a
                  href={`tel:+${COMPANY_INFO.phonePrimaryRaw}`}
                  className="text-[#F3F0E7] font-medium hover:text-[#C8E66B]"
                >
                  {COMPANY_INFO.phonePrimary}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
