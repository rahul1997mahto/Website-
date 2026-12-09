import { useEffect, useRef } from 'react';
import gsap from 'gsap';

/**
 * Industrial reticle custom cursor for desktop fine-pointer devices only.
 * Disabled automatically on touchscreens and when prefers-reduced-motion is enabled.
 */
export function CustomCursor() {
  const outerRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || reducedMotion) return;

    const outer = outerRef.current;
    const dot = dotRef.current;
    if (!outer || !dot) return;

    document.body.classList.add('custom-cursor-active');

    const moveOuterX = gsap.quickTo(outer, 'x', { duration: 0.24, ease: 'power3.out' });
    const moveOuterY = gsap.quickTo(outer, 'y', { duration: 0.24, ease: 'power3.out' });
    const moveDotX = gsap.quickTo(dot, 'x', { duration: 0.08, ease: 'power2.out' });
    const moveDotY = gsap.quickTo(dot, 'y', { duration: 0.08, ease: 'power2.out' });

    const onPointerMove = (e: PointerEvent) => {
      outer.style.opacity = '1';
      dot.style.opacity = '1';
      moveOuterX(e.clientX);
      moveOuterY(e.clientY);
      moveDotX(e.clientX);
      moveDotY(e.clientY);

      const target = e.target as HTMLElement | null;
      const isInteractive = Boolean(
        target?.closest('a, button, input, select, textarea, [role="slider"], [data-cursor="expand"]'),
      );
      const state = isInteractive ? 'true' : 'false';
      outer.dataset.active = state;
      dot.dataset.active = state;
    };

    const onPointerLeave = () => {
      outer.style.opacity = '0';
      dot.style.opacity = '0';
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerleave', onPointerLeave);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-50 hidden md:block">
      <div
        ref={outerRef}
        data-active="false"
        style={{ opacity: 0 }}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-7 h-7 border border-white/60 transition-[width,height,border-color] duration-150 data-[active=true]:w-11 data-[active=true]:h-11 data-[active=true]:border-[#E10600]"
      />
      <div
        ref={dotRef}
        data-active="false"
        style={{ opacity: 0 }}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-[#E10600] transition-opacity duration-150 data-[active=true]:opacity-0"
      />
    </div>
  );
}
