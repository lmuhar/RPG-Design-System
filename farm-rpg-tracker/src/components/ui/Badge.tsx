import type { ReactNode } from 'react';

export type BadgeTone = 'success' | 'deficit' | 'active' | 'locked' | 'info' | 'neutral';

const TONE_CLASSES: Record<BadgeTone, string> = {
  success: 'bg-[var(--accent-green-bg)] border-[var(--accent-green-border)] text-[var(--accent-green)]',
  deficit: 'bg-[var(--accent-orange-bg)] border-[var(--accent-orange-border)] text-[var(--accent-orange)]',
  active: 'bg-[var(--accent-yellow-bg)] border-[var(--accent-yellow-border)] text-[var(--accent-yellow)]',
  locked: 'bg-[var(--accent-purple-bg)] border-[var(--accent-purple-border)] text-[var(--accent-purple)]',
  info: 'bg-[var(--accent-blue-bg)] border-[var(--accent-blue-border)] text-[var(--accent-blue)]',
  neutral: 'bg-[var(--slate-750)] border-[var(--border-default)] text-[var(--text-secondary)]',
};

interface BadgeProps {
  children?: ReactNode;
  tone?: BadgeTone;
  icon?: ReactNode;
}

export function Badge({ children, tone = 'neutral', icon }: BadgeProps) {
  return (
    <span
      className={[
        'inline-flex items-center gap-1 rounded-[var(--radius-full)] border px-2 py-[3px]',
        'font-[var(--font-mono)] text-[length:var(--text-xs)] font-medium leading-[1.4]',
        TONE_CLASSES[tone],
      ].join(' ')}
    >
      {icon}
      {children}
    </span>
  );
}
