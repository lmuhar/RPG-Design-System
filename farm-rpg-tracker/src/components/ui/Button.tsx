import type { ButtonHTMLAttributes, ReactNode } from 'react';

type Variant = 'primary' | 'secondary' | 'ghost' | 'destructive';
type Size = 'sm' | 'md' | 'lg';

const SIZE_CLASSES: Record<Size, string> = {
  sm: 'h-8 px-3 text-[length:var(--text-sm)]',
  md: 'h-[38px] px-4 text-[length:var(--text-base)]',
  lg: 'h-11 px-5 text-[length:var(--text-md)]',
};

const VARIANT_CLASSES: Record<Variant, string> = {
  primary:
    'bg-[var(--accent-blue)] text-[var(--slate-950)] border border-transparent hover:bg-[oklch(0.76_0.15_230)]',
  secondary:
    'bg-[var(--surface-card)] text-[var(--text-primary)] border border-[var(--border-default)] hover:bg-[var(--surface-card-hover)]',
  ghost:
    'bg-transparent text-[var(--text-secondary)] border border-transparent hover:bg-[var(--surface-card)]',
  destructive:
    'bg-[var(--accent-red-bg)] text-[var(--accent-red)] border border-[var(--accent-red-border)] hover:bg-[oklch(0.7_0.19_25_/_0.22)]',
};

interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  children?: ReactNode;
  variant?: Variant;
  size?: Size;
  icon?: ReactNode;
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  icon,
  disabled = false,
  className = '',
  type = 'button',
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled}
      className={[
        'inline-flex items-center gap-2 rounded-[var(--radius-md)] font-[var(--font-body)] font-semibold',
        '[transition:var(--transition-fast)] active:scale-[0.98]',
        'focus-visible:[box-shadow:var(--shadow-focus)]',
        disabled ? 'opacity-50 cursor-not-allowed pointer-events-none' : 'cursor-pointer',
        SIZE_CLASSES[size],
        VARIANT_CLASSES[variant],
        className,
      ].join(' ')}
      {...rest}
    >
      {icon}
      {children}
    </button>
  );
}
