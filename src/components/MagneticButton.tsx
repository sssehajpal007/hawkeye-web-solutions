import { useRef, type AnchorHTMLAttributes, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

type MagneticAnchorProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  as?: 'a';
  children: ReactNode;
  strength?: number;
};

type MagneticButtonElementProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  as: 'button';
  children: ReactNode;
  strength?: number;
};

type MagneticButtonProps = MagneticAnchorProps | MagneticButtonElementProps;

export function MagneticButton(props: MagneticButtonProps) {
  const ref = useRef<HTMLElement>(null);
  const strength = props.strength ?? 0.22;

  const canMagnetize = () =>
    typeof window !== 'undefined' &&
    window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!canMagnetize() || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
    ref.current.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
  };

  const handlePointerLeave = () => {
    if (!ref.current) return;
    ref.current.style.transform = 'translate3d(0px, 0px, 0)';
  };

  if (props.as === 'button') {
    const { as: _as, children, className, strength: _s, ...rest } = props;
    return (
      <button
        ref={ref as React.RefObject<HTMLButtonElement>}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className={cn('will-change-transform', className)}
        {...rest}
      >
        {children}
      </button>
    );
  }

  const { as: _as, children, className, strength: _s, ...rest } = props;
  return (
    <a
      ref={ref as React.RefObject<HTMLAnchorElement>}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={cn('will-change-transform', className)}
      {...rest}
    >
      {children}
    </a>
  );
}
