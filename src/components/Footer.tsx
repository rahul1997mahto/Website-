import { COMPANY } from '../data/siteContent';

const QUICK_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
] as const;

interface FooterProps {
  onNavigate?: (href: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(href);
    }
  };

  return (
    <footer className="bg-black border-t-2 border-[#E10600] pb-20 md:pb-8">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-white/15">
          <div className="flex items-center gap-3.5">
            <img
              src={COMPANY.logoSrc}
              alt="InSite Build logo"
              width={44}
              height={44}
              className="w-11 h-11 object-contain"
            />
            <div>
              <div className="font-display text-lg font-bold text-white">
                {COMPANY.name}
              </div>
              <div className="font-display text-xs font-bold uppercase tracking-[0.24em] text-[#E10600]">
                {COMPANY.tagline}
              </div>
            </div>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6 text-sm text-[#E6E6E6]">
            {QUICK_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleLink(e, item.href)}
                className="hover:text-white transition-colors whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#E6E6E6]/75">
          <div>
            {COMPANY.owner} · {COMPANY.location}
          </div>
          <div className="flex items-center gap-4">
            <a href={COMPANY.phoneHref} className="hover:text-white tabular-nums">
              Call / WhatsApp: {COMPANY.phoneDisplay}
            </a>
            <span aria-hidden="true">·</span>
            <span>© {new Date().getFullYear()} {COMPANY.brandShort}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
