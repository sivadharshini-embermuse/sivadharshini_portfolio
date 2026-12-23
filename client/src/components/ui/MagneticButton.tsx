import React from 'react';
import { useDeviceProfile } from '../../hooks/useDeviceProfile';
import { useMagnetic } from '../../hooks/useMagnetic';

interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  strength?: number;
  children: React.ReactNode;
}

export function MagneticButton({
  strength = 0.24,
  className = '',
  children,
  ...props
}: MagneticButtonProps) {
  const { isCoarsePointer, prefersReducedMotion } = useDeviceProfile();
  const { ref, offset, onMouseMove, onMouseLeave } = useMagnetic<HTMLButtonElement>(strength);
  const active = !isCoarsePointer && !prefersReducedMotion;

  return (
    <button
      ref={ref}
      onMouseMove={active ? onMouseMove : undefined}
      onMouseLeave={active ? onMouseLeave : undefined}
      style={
        active
          ? {
              transform: `translate3d(${offset.x.toFixed(1)}px, ${offset.y.toFixed(1)}px, 0)`,
              transition:
                offset.x === 0 && offset.y === 0
                  ? 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1)'
                  : 'transform 120ms ease-out',
            }
          : undefined
      }
      className={className}
      {...props}
    >
      {children}
    </button>
  );
}
