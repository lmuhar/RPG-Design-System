interface CheckboxProps {
  label?: string;
  checked: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
}

export function Checkbox({ label, checked, onChange, disabled = false }: CheckboxProps) {
  return (
    <label
      className={[
        'inline-flex items-center gap-2 font-[var(--font-body)]',
        disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer',
      ].join(' ')}
    >
      <span
        onClick={() => !disabled && onChange?.(!checked)}
        className={[
          'flex items-center justify-center shrink-0 w-[18px] h-[18px] rounded-[5px] border',
          '[transition:var(--transition-fast)]',
          checked
            ? 'bg-[var(--accent-blue)] border-[var(--accent-blue)]'
            : 'bg-[var(--surface-inset)] border-[var(--border-default)]',
        ].join(' ')}
      >
        {checked && (
          <svg width="11" height="9" viewBox="0 0 11 9" fill="none">
            <path
              d="M1 4.5L4 7.5L10 1"
              stroke="var(--slate-950)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </span>
      {label && <span className="text-[length:var(--text-sm)] text-[var(--text-primary)]">{label}</span>}
    </label>
  );
}
