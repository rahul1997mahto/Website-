import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check } from 'lucide-react';
import { COMPANY, STATS } from '../data/siteContent';

gsap.registerPlugin(ScrollTrigger);

const TRUST_POINTS = [
  'Direct civil engineer supervision on site—no unverified subcontracting',
  'Written itemized BOQ before work starts with clear material brand specifications',
  'IS-code curing intervals, flood-test verification, and clean daily site handover',
] as const;

/**
 * Why Choose Us section with GSAP animated counters and engineer-led trust message.
 */
export function WhyChooseUsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      const counters = section.querySelectorAll<HTMLElement>('[data-counter-target]');
      counters.forEach((el) => {
        const target = Number(el.dataset.counterTarget || '0');
        const suffix = el.dataset.counterSuffix || '';
        const state = { val: 0 };

        gsap.to(state, {
          val: target,
          duration: 1.4,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 76%',
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${Math.round(state.val)}${suffix}`;
          },
        });
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="why-us"
      ref={sectionRef}
      className="relative py-20 sm:py-28 bg-black border-b-2 border-[#E10600]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Engineer-led statement */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="font-display text-xs font-bold uppercase tracking-[0.26em] text-[#E10600] mb-3">
                WHY CHOOSE US
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight text-balance">
                Accountable Engineering Over Guesswork
              </h2>
            </div>

            <p className="text-base text-[#E6E6E6] leading-relaxed">
              Led personally by <strong className="text-white font-semibold">{COMPANY.owner}</strong> in{' '}
              <strong className="text-white font-semibold">{COMPANY.location}</strong>, every structure is diagnosed at root cause before a single coat or slab pour begins.
            </p>

            <ul className="space-y-3.5 pt-2">
              {TRUST_POINTS.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm text-[#E6E6E6]">
                  <Check className="w-4 h-4 text-[#E10600] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column: Animated counters */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-5">
            {STATS.map((stat) => (
              <div
                key={stat.id}
                className="p-6 sm:p-7 bg-[#080808] border border-white/15 flex flex-col justify-between gap-6"
              >
                <div
                  data-counter-target={stat.value}
                  data-counter-suffix={stat.suffix}
                  className="font-display text-4xl sm:text-5xl font-extrabold text-white tabular-nums tracking-tight"
                >
                  {stat.value}
                  {stat.suffix}
                </div>

                <div className="space-y-2 border-t border-white/10 pt-4">
                  <div className="font-display text-sm font-bold uppercase tracking-wider text-[#E10600]">
                    {stat.label}
                  </div>
                  <p className="text-xs text-[#E6E6E6]/80 leading-relaxed">
                    {stat.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
