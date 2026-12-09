import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

interface LoaderOverlayProps {
  onComplete?: () => void;
}

/**
 * Short industrial loader animation:
 * 1. The folded S-bar SVG path draws itself in white.
 * 2. The #E10600 red dot drops in above the fold to complete the "iS" mark.
 * Skipped immediately when `?autostart=1` or `prefers-reduced-motion: reduce`.
 */
export function LoaderOverlay({ onComplete }: LoaderOverlayProps) {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') return false;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    return true;
  });

  const overlayRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const dotRef = useRef<SVGCircleElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!visible) {
      onComplete?.();
      return;
    }

    const path = pathRef.current;
    const dot = dotRef.current;
    const overlay = overlayRef.current;
    const label = labelRef.current;
    if (!path || !dot || !overlay) {
      setVisible(false);
      onComplete?.();
      return;
    }

    const totalLen = path.getTotalLength();
    gsap.set(path, {
      strokeDasharray: totalLen,
      strokeDashoffset: totalLen,
    });
    gsap.set(dot, {
      y: -36,
      opacity: 0,
      scale: 0.4,
      transformOrigin: 'center center',
    });
    if (label) {
      gsap.set(label, { opacity: 0, y: 8 });
    }

    const tl = gsap.timeline({
      onComplete: () => {
        setVisible(false);
        onComplete?.();
      },
    });

    tl.to(path, {
      strokeDashoffset: 0,
      duration: 0.65,
      ease: 'power3.inOut',
    })
      .to(
        dot,
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.32,
          ease: 'back.out(1.8)',
        },
        '-=0.12',
      )
      .to(
        label,
        {
          opacity: 1,
          y: 0,
          duration: 0.24,
          ease: 'power2.out',
        },
        '-=0.18',
      )
      .to(overlay, {
        yPercent: -100,
        duration: 0.45,
        delay: 0.14,
        ease: 'power3.inOut',
      });

    return () => {
      tl.kill();
    };
  }, [visible, onComplete]);

  if (!visible) return null;

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black border-b-2 border-[#E10600]"
    >
      <div className="relative flex flex-col items-center gap-4">
        <svg
          width="116"
          height="116"
          viewBox="0 0 120 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="overflow-visible"
        >
          {/* Folded S-bar centerline rotated ~42 deg matching brand logo */}
          <g transform="translate(60 64) rotate(-42)">
            <path
              ref={pathRef}
              d="M 10 -22 L -24 -22 A 11 11 0 0 0 -24 0 L 24 0 A 11 11 0 0 1 24 22 L -10 22"
              stroke="#FFFFFF"
              strokeWidth="15"
              strokeLinecap="butt"
              strokeLinejoin="round"
            />
          </g>
          {/* Red dot forming the "i" */}
          <circle ref={dotRef} cx="60" cy="24" r="10.5" fill="#E10600" />
        </svg>

        <span
          ref={labelRef}
          className="font-display text-xs font-bold tracking-[0.28em] uppercase text-[#E10600]"
        >
          INSITE BUILD
        </span>
      </div>
    </div>
  );
}
