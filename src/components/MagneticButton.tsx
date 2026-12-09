import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { useRef } from 'react';
import gsap from 'gsap';

type BaseProps = {
  children: ReactNode;
  className?: string;
  strength?: number;
};

type AnchorVariant = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    as?: 'a';
    href: string;
  };

type ButtonVariant = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    as: 'button';
  };

type MagneticButtonProps = AnchorVariant | ButtonVariant;

/**
 * Interactive CTA button with subtle magnetic pointer pull on desktop (`pointer: fine`).
 * Respects `prefers-reduced-motion` and leaves touch devices completely crisp.
 */
export function MagneticButton(props: MagneticButtonProps) {
  const elRef = useRef<HTMLElement>(null);
  const strength = props.strength ?? 0.24;

  const canMagnetize = () =>
    typeof window !== 'undefined' &&
    window.matchMedia('(pointer: fine)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!canMagnetize() || !elRef.current) return;
    const rect = elRef.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
    gsap.to(elRef.current, {
      x: dx,
      y: dy,
      duration: 0.25,
      ease: 'power2.out',
      overwrite: 'auto',
    });
  };

  const handleMouseLeave = () => {
    if (!elRef.current) return;
    gsap.to(elRef.current, {
      x: 0,
      y: 0,
      duration: 0.35,
      ease: 'power3.out',
      overwrite: 'auto',
    });
  };

  if (props.as === 'button') {
    const { as: _as, children, className = '', strength: _s, ...rest } = props;
    return (
      <button
        ref={elRef as React.RefObject<HTMLButtonElement>}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={className}
        {...rest}
      >
        {children}
      </button>
    );
  }

  const { as: _as, children, className = '', strength: _s, ...rest } = props;
  return (
    <a
      ref={elRef as React.RefObject<HTMLAnchorElement>}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={className}
      {...rest}
    >
      {children}
    </a>
  );
}
