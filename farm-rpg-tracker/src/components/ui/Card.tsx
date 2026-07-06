import type { CSSProperties, ReactNode } from 'react';

interface CardProps {
  children?: ReactNode;
  interactive?: boolean;
  padding?: CSSProperties['padding'];
  className?: string;
}

export function Card({ children, interactive = false, padding = '16px', className = '' }: CardProps) {
  return (
    <div
      style={{ padding }}
      className={[
        'bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-[var(--radius-md)]',
        '[box-shadow:var(--shadow-sm)] [transition:var(--transition-fast)] font-[var(--font-body)]',
        interactive
          ? 'cursor-pointer hover:bg-[var(--surface-card-hover)] hover:border-[var(--border-default)]'
          : 'cursor-default',
        className,
      ].join(' ')}
    >
      {children}
    </div>
  );
}
