import { Phone, MessageCircle } from 'lucide-react';
import { COMPANY } from '../data/siteContent';

/**
 * Mobile sticky bottom CTA bar (56px high, keeping combined sticky height < 15% of 844px mobile viewport).
 */
export function MobileBottomBar() {
  return (
    <div
      role="region"
      aria-label="Quick contact actions"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 h-14 bg-black border-t-2 border-[#E10600] grid grid-cols-2"
    >
      <a
        href={COMPANY.phoneHref}
        className="flex items-center justify-center gap-2 bg-[#E10600] text-white font-display text-xs font-bold uppercase tracking-wider active:bg-white active:text-black"
      >
        <Phone className="w-4 h-4" aria-hidden="true" />
        <span>Call Now</span>
      </a>
      <a
        href={COMPANY.whatsappDirectHref}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-2 bg-black text-white font-display text-xs font-bold uppercase tracking-wider border-l border-white/15 active:bg-white/10"
      >
        <MessageCircle className="w-4 h-4 text-[#E10600]" aria-hidden="true" />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}
