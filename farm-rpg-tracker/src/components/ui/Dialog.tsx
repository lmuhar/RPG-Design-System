import type { ReactNode } from 'react';

interface DialogProps {
  open: boolean;
  title: string;
  children?: ReactNode;
  onClose?: () => void;
  footer?: ReactNode;
}

export function Dialog({ open, title, children, onClose, footer }: DialogProps) {
  if (!open) return null;
  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[var(--surface-overlay)]"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={[
          'w-[360px] max-w-[90vw] bg-[var(--surface-card)] border border-[var(--border-default)]',
          'rounded-[var(--radius-lg)] [box-shadow:var(--shadow-lg)] font-[var(--font-body)]',
        ].join(' ')}
      >
        <div className="px-5 py-4 border-b border-[var(--border-subtle)]">
          <h3 className="m-0 font-[var(--font-display)] text-[length:var(--text-lg)] font-semibold text-[var(--text-primary)]">
            {title}
          </h3>
        </div>
        <div className="p-5 text-[length:var(--text-base)] text-[var(--text-secondary)]">{children}</div>
        {footer && (
          <div className="flex justify-end gap-2 px-5 py-3.5 border-t border-[var(--border-subtle)]">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}
