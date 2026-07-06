interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps {
  label?: string;
  value: string;
  onChange?: (value: string) => void;
  options?: SelectOption[];
  disabled?: boolean;
}

export function Select({ label, value, onChange, options = [], disabled = false }: SelectProps) {
  return (
    <div className="flex flex-col gap-1.5 font-[var(--font-body)]">
      {label && (
        <label className="text-[length:var(--text-sm)] text-[var(--text-secondary)] font-medium">
          {label}
        </label>
      )}
      <select
        value={value}
        disabled={disabled}
        onChange={(e) => onChange?.(e.target.value)}
        className={[
          'h-[38px] px-3 rounded-[var(--radius-md)] bg-[var(--surface-inset)] border border-[var(--border-default)]',
          'text-[var(--text-primary)] text-[length:var(--text-base)] font-[var(--font-body)]',
          disabled ? 'opacity-50' : '',
        ].join(' ')}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}
