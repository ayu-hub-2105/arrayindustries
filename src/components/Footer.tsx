import { COMPANY_INFO } from '../data/company';

function SocialIcon({ label }: { label: string }) {
  switch (label) {
    case 'Instagram':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      );
    case 'Facebook':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      );
    case 'YouTube':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
          <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
          <path d="m10 15 5-3-5-3v6Z" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
  }
}

export default function Footer() {
  return (
    <footer className="bg-[#121D17] text-[#F3F0E7] border-t border-[#323D35] py-14 sm:py-16">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#323D35]">
          {/* Brand Summary */}
          <div className="md:col-span-5 space-y-4">
            <a
              href="#top"
              className="font-display text-2xl font-bold tracking-tight text-[#F3F0E7] inline-block"
            >
              {COMPANY_INFO.brandName}
            </a>
            <p className="text-sm text-[#F3F0E7]/70 max-w-sm leading-relaxed">
              {COMPANY_INFO.legalName} — Specialized laminate cleaning
              formulations, dual-action adhesive removers, fire-retardant wood
              treatments, and powdered resin engineering.
            </p>
            <p className="font-mono text-xs text-[#F3F0E7]/55">
              {COMPANY_INFO.headquartersShort}
            </p>
          </div>

          {/* Site Navigation */}
          <div className="md:col-span-3 space-y-3">
            <p className="font-mono text-xs uppercase tracking-wider text-[#C8E66B]">
              Navigation
            </p>
            <ul className="space-y-2 text-sm text-[#F3F0E7]/80">
              <li>
                <a href="#products" className="hover:text-[#C8E66B] transition-colors">
                  Products
                </a>
              </li>
              <li>
                <a href="#solutions" className="hover:text-[#C8E66B] transition-colors">
                  Solutions
                </a>
              </li>
              <li>
                <a href="#network" className="hover:text-[#C8E66B] transition-colors">
                  Our Network
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#C8E66B] transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#C8E66B] transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Direct Channels & Socials */}
          <div className="md:col-span-4 space-y-3">
            <p className="font-mono text-xs uppercase tracking-wider text-[#C8E66B]">
              Connect
            </p>
            <div className="space-y-1.5 text-sm text-[#F3F0E7]/80">
              <p>
                <a
                  href={`tel:+${COMPANY_INFO.phonePrimaryRaw}`}
                  className="hover:text-[#C8E66B] transition-colors"
                >
                  {COMPANY_INFO.phonePrimary}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${COMPANY_INFO.emailCorporate}`}
                  className="hover:text-[#C8E66B] transition-colors"
                >
                  {COMPANY_INFO.emailCorporate}
                </a>
              </p>
            </div>

            <div className="flex flex-wrap gap-3 pt-3">
              {COMPANY_INFO.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label === 'X' ? 'Twitter / X' : s.label}
                  title={s.label === 'X' ? 'Twitter / X' : s.label}
                  className="w-11 h-11 inline-flex items-center justify-center border border-[#323D35] text-[#F3F0E7]/80 hover:border-[#C8E66B] hover:text-[#C8E66B] transition-colors"
                >
                  <SocialIcon label={s.label} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#F3F0E7]/55">
          <p>&copy; 2026 {COMPANY_INFO.legalName}. All Rights Reserved.</p>
          <p className="font-mono">LLPIN {COMPANY_INFO.llpin}</p>
        </div>
      </div>
    </footer>
  );
}
