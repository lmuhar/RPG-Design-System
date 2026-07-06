import type { InputHTMLAttributes, ReactNode } from 'react';

interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'value' | 'onChange'> {
  label?: string;
  icon?: ReactNode;
  error?: string;
  value?: string;
  onChange?: (value: string) => void;
}

export function Input({
  label,
  icon,
  error,
  disabled = false,
  value,
  onChange,
  ...rest
}: InputProps) {
  return (
    <div className="flex flex-col gap-1.5 font-[var(--font-body)]">
      {label && (
        <label className="text-[length:var(--text-sm)] text-[var(--text-secondary)] font-medium">
          {label}
        </label>
      )}
      <div
        className={[
          'flex items-center gap-2 h-[38px] px-3 rounded-[var(--radius-md)] bg-[var(--surface-inset)]',
          '[transition:var(--transition-fast)]',
          disabled ? 'opacity-50' : '',
          error
            ? 'border border-[var(--accent-red-border)]'
            : 'border border-[var(--border-default)] focus-within:border-[var(--accent-blue)] focus-within:[box-shadow:var(--shadow-focus)]',
        ].join(' ')}
      >
        {icon && <span className="flex text-[var(--text-muted)]">{icon}</span>}
        <input
          value={value}
          disabled={disabled}
          onChange={(e) => onChange?.(e.target.value)}
          className="flex-1 bg-transparent border-none outline-none text-[var(--text-primary)] text-[length:var(--text-base)] font-[var(--font-body)]"
          {...rest}
        />
      </div>
      {error && <span className="text-[length:var(--text-xs)] text-[var(--accent-red)]">{error}</span>}
    </div>
  );
}
