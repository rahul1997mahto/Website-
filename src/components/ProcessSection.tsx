import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROCESS_STEPS } from '../data/siteContent';

gsap.registerPlugin(ScrollTrigger);

/**
 * How We Work — scroll-driven 4-stage workflow timeline.
 * The logo's bent S-bar conduit path draws itself continuously as the user scrolls.
 */
export function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const svgPathRef = useRef<SVGPathElement>(null);
  const dotRef = useRef<SVGCircleElement>(null);

  useEffect(() => {
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const section = sectionRef.current;
    const path = svgPathRef.current;
    const dot = dotRef.current;
    if (!section || !path || reducedMotion) return;

    const totalLen = path.getTotalLength();
    gsap.set(path, {
      strokeDasharray: totalLen,
      strokeDashoffset: totalLen,
    });

    const ctx = gsap.context(() => {
      gsap.to(path, {
        strokeDashoffset: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top 65%',
          end: 'bottom 70%',
          scrub: 0.6,
        },
      });

      if (dot) {
        gsap.fromTo(
          dot,
          { scale: 0.4, opacity: 0.3 },
          {
            scale: 1.15,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 50%',
              end: 'bottom 70%',
              scrub: true,
            },
          },
        );
      }

      const items = section.querySelectorAll('.process-step');
      if (items.length > 0) {
        gsap.fromTo(
          items,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.12,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 72%',
              once: true,
            },
          },
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative py-20 sm:py-28 bg-[#050505] border-b border-white/15 overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14 sm:mb-18">
          <p className="font-display text-xs font-bold uppercase tracking-[0.26em] text-[#E10600] mb-3">
            HOW WE WORK
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight text-balance">
            Four Disciplined Stages from Inspection to Handover
          </h2>
        </div>

        {/* Continuous folded-bar conduit SVG that draws on scroll */}
        <div className="relative">
          <div className="hidden lg:block mb-10" aria-hidden="true">
            <svg
              viewBox="0 0 1200 120"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-24 overflow-visible"
            >
              {/* Subtle reference rail */}
              <path
                d="M 40 30 L 290 30 A 28 28 0 0 1 290 86 L 600 86 A 28 28 0 0 0 600 30 L 900 30 A 28 28 0 0 1 900 86 L 1160 86"
                stroke="rgba(255,255,255,0.12)"
                strokeWidth="12"
                strokeLinecap="butt"
              />
              {/* Scroll-drawn folded white bar inspired by logo geometry */}
              <path
                ref={svgPathRef}
                d="M 40 30 L 290 30 A 28 28 0 0 1 290 86 L 600 86 A 28 28 0 0 0 600 30 L 900 30 A 28 28 0 0 1 900 86 L 1160 86"
                stroke="#FFFFFF"
                strokeWidth="12"
                strokeLinecap="butt"
              />
              {/* Red terminal benchmark dot */}
              <circle ref={dotRef} cx="1160" cy="30" r="11" fill="#E10600" />
            </svg>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS_STEPS.map((step) => (
              <article
                key={step.number}
                className="process-step relative p-6 bg-black border border-white/15 hover:border-[#E10600] transition-colors duration-200 flex flex-col justify-between gap-5"
              >
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <span className="font-display text-2xl font-extrabold text-[#E10600] tabular-nums">
                    {step.number}
                  </span>
                  <span className="w-2.5 h-2.5 bg-white/25" aria-hidden="true" />
                </div>

                <div>
                  <h3 className="font-display text-xl font-bold text-white mb-2.5">
                    {step.title}
                  </h3>
                  <p className="text-sm text-[#E6E6E6] leading-relaxed">
                    {step.summary}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
