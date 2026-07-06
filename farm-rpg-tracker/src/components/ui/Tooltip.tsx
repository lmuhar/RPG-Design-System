import type { ReactNode } from 'react';

type TooltipSide = 'top' | 'bottom';

const SIDE_CLASSES: Record<TooltipSide, string> = {
  top: 'bottom-[calc(100%+6px)] left-1/2 -translate-x-1/2',
  bottom: 'top-[calc(100%+6px)] left-1/2 -translate-x-1/2',
};

interface TooltipProps {
  children?: ReactNode;
  label: string;
  side?: TooltipSide;
}

export function Tooltip({ children, label, side = 'top' }: TooltipProps) {
  return (
    <span className="group relative inline-flex">
      {children}
      <span
        className={[
          'absolute z-10 whitespace-nowrap px-2 py-1 rounded-[var(--radius-sm)] border border-[var(--border-default)]',
          'bg-[var(--slate-950)] text-[var(--text-primary)] font-[var(--font-body)] text-[length:var(--text-xs)]',
          '[box-shadow:var(--shadow-md)] [transition:var(--transition-fast)]',
          'opacity-0 invisible group-hover:opacity-100 group-hover:visible',
          SIDE_CLASSES[side],
        ].join(' ')}
      >
        {label}
      </span>
    </span>
  );
}
