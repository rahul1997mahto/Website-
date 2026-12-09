import { Suspense, lazy, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Phone, MessageCircle, ArrowDown } from 'lucide-react';
import { COMPANY } from '../data/siteContent';
import { MagneticButton } from './MagneticButton';

const HeroLogo3D = lazy(() => import('./HeroLogo3D'));

interface HeroSectionProps {
  scrollProgressRef: React.RefObject<number>;
  sectionRef: React.RefObject<HTMLElement | null>;
}

const HEADLINE = 'InSite Build';

/**
 * Full-screen pinned Hero section:
 * - Lazy-loaded real-time 3D logo canvas behind semantic DOM typography
 * - Letter-by-letter GSAP reveal for "InSite Build"
 * - Sliding red "ENGINEERS & CONTRACTORS" tagline
 * - Magnetic "Call Now" and "WhatsApp Us" primary actions
 */
export function HeroSection({ scrollProgressRef, sectionRef }: HeroSectionProps) {
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      const chars = headlineRef.current?.querySelectorAll('.hero-char');
      if (chars && chars.length > 0) {
        gsap.fromTo(
          chars,
          { yPercent: 110, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.035,
            ease: 'power3.out',
            delay: 0.15,
          },
        );
      }

      if (taglineRef.current) {
        gsap.fromTo(
          taglineRef.current,
          { x: -32, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.6, ease: 'power3.out', delay: 0.45 },
        );
      }

      if (bodyRef.current) {
        gsap.fromTo(
          bodyRef.current,
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out', delay: 0.58 },
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [sectionRef]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen w-full overflow-hidden bg-black pt-16 flex flex-col justify-end md:justify-center border-b-2 border-[#E10600]"
    >
      {/* Subtle architectural construction grid backdrop */}
      <div className="architectural-grid-bg absolute inset-0 opacity-60 pointer-events-none" aria-hidden="true" />

      {/* Real-time 3D logo canvas (lazy-loaded with graceful static logo fallback) */}
      <Suspense
        fallback={
          <div className="absolute inset-0 flex items-center justify-center md:justify-end md:pr-20 pointer-events-none">
            <img
              src={COMPANY.logoSrc}
              alt=""
              className="w-48 h-48 md:w-72 md:h-72 object-contain opacity-80"
            />
          </div>
        }
      >
        <HeroLogo3D scrollProgressRef={scrollProgressRef} />
      </Suspense>

      {/* Contrast scrim keeping upper mobile stage clear for the 3D logo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,#000000_0%,rgba(0,0,0,0.88)_38%,rgba(0,0,0,0.18)_68%,transparent_100%)] md:bg-gradient-to-r md:from-black md:via-black/75 md:to-transparent"
      />

      {/* Semantic Foreground Content */}
      <div className="relative z-10 max-w-[1280px] w-full mx-auto px-4 sm:px-6 lg:px-8 pb-20 pt-72 md:py-24">
        <div className="max-w-xl">
          <div className="mb-3 flex items-center gap-3 text-xs font-medium tracking-wide text-[#E6E6E6]">
            <span>{COMPANY.location}</span>
            <span aria-hidden="true" className="text-[#E10600]">·</span>
            <span>{COMPANY.owner}</span>
          </div>

          <h1
            ref={headlineRef}
            aria-label={HEADLINE}
            className="font-display font-extrabold tracking-tight text-white leading-[0.98] text-[clamp(2.75rem,6vw,5.25rem)] overflow-hidden"
          >
            {HEADLINE.split('').map((ch, idx) => (
              <span
                key={`${ch}-${idx}`}
                aria-hidden="true"
                className="hero-char inline-block"
              >
                {ch === ' ' ? '\u00A0' : ch}
              </span>
            ))}
          </h1>

          <p
            ref={taglineRef}
            className="mt-3 font-display text-sm sm:text-base font-bold uppercase tracking-[0.28em] text-[#E10600]"
          >
            {COMPANY.tagline}
          </p>

          <div ref={bodyRef} className="mt-6 space-y-7">
            <p className="text-base sm:text-lg text-[#E6E6E6] max-w-lg leading-relaxed">
              Precision civil engineering, monsoon-grade waterproofing, structural restoration, and turnkey contracting led on-site by a qualified civil engineer.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <MagneticButton
                href={COMPANY.phoneHref}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[48px] bg-[#E10600] text-white font-display text-sm font-bold uppercase tracking-wider hover:bg-white hover:text-black transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>Call Now</span>
              </MagneticButton>

              <MagneticButton
                href={COMPANY.whatsappDirectHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[48px] border border-white text-white font-display text-sm font-bold uppercase tracking-wider hover:border-[#E10600] hover:bg-[#E10600]/15 transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4 text-[#E10600]" aria-hidden="true" />
                <span>WhatsApp Us</span>
              </MagneticButton>
            </div>

            <div className="pt-2 hidden md:flex items-center gap-2 text-xs text-[#E6E6E6]/75">
              <ArrowDown className="w-3.5 h-3.5 text-[#E10600]" aria-hidden="true" />
              <span>Scroll to inspect our services &amp; completed work</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
