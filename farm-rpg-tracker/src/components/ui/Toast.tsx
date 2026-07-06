import type { ReactNode } from 'react';
import { X } from 'lucide-react';

type ToastTone = 'success' | 'error' | 'info';

const TONE_CLASSES: Record<ToastTone, { border: string; color: string }> = {
  success: { border: 'border-[var(--accent-green-border)]', color: 'text-[var(--accent-green)]' },
  error: { border: 'border-[var(--accent-red-border)]', color: 'text-[var(--accent-red)]' },
  info: { border: 'border-[var(--accent-blue-border)]', color: 'text-[var(--accent-blue)]' },
};

interface ToastProps {
  message: string;
  tone?: ToastTone;
  icon?: ReactNode;
  onDismiss?: () => void;
}

export function Toast({ message, tone = 'info', icon, onDismiss }: ToastProps) {
  const t = TONE_CLASSES[tone];
  return (
    <div
      className={[
        'flex items-center gap-2.5 min-w-[240px] px-3.5 py-2.5 rounded-[var(--radius-md)] border',
        'bg-[var(--surface-card)] [box-shadow:var(--shadow-md)] font-[var(--font-body)]',
        'text-[length:var(--text-sm)] text-[var(--text-primary)]',
        t.border,
      ].join(' ')}
    >
      {icon && <span className={['flex', t.color].join(' ')}>{icon}</span>}
      <span className="flex-1">{message}</span>
      {onDismiss && (
        <button
          onClick={onDismiss}
          aria-label="Dismiss"
          className="bg-none border-0 cursor-pointer text-[var(--text-muted)]"
        >
          <X size={14} />
        </button>
      )}
    </div>
  );
}
