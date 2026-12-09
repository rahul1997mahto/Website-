import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { COMPANY } from '../data/siteContent';

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
] as const;

interface NavbarProps {
  onNavigate?: (href: string) => void;
}

/**
 * 3-zone Top Bar Contract:
 * [Brand wordmark] — [5 single-line nav links] — [1 primary CTA]
 */
export function Navbar({ onNavigate }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    setMobileMenuOpen(false);
    if (onNavigate) {
      e.preventDefault();
      onNavigate(href);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 h-14 md:h-16 bg-black border-b border-white/15">
      {/* Top red industrial gate-banner accent rule */}
      <div className="h-[2px] w-full bg-[#E10600]" aria-hidden="true" />

      <div className="max-w-[1280px] mx-auto h-[calc(100%-2px)] px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8">
        {/* Zone 1: Brand lockup (single line, no descriptor/badge) */}
        <a
          href="#hero"
          onClick={(e) => handleLinkClick(e, '#hero')}
          className="flex items-center gap-2.5 text-white whitespace-nowrap shrink-0"
        >
          <img
            src={COMPANY.logoSrc}
            alt="InSite Build mark"
            width={28}
            height={28}
            className="w-7 h-7 object-contain"
          />
          <span className="font-display text-base sm:text-lg font-bold tracking-tight">
            {COMPANY.brandShort}
          </span>
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleLinkClick(e, item.href)}
              className="text-sm font-medium text-[#E6E6E6] hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-[#E10600] hover:after:w-full after:transition-all after:duration-150"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary CTA (plus mobile menu toggle on small viewports) */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, '#contact')}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-display font-bold tracking-wider uppercase bg-[#E10600] text-white hover:bg-white hover:text-black transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Get Quote
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-white border border-white/20 hover:border-[#E10600] transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden bg-black border-b-2 border-[#E10600] px-4 py-4 flex flex-col gap-1"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleLinkClick(e, item.href)}
              className="py-3 px-2 text-base font-medium text-[#E6E6E6] hover:text-white border-b border-white/10 last:border-b-0"
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
