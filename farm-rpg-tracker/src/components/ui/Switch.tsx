interface SwitchProps {
  label?: string;
  checked: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
}

export function Switch({ label, checked, onChange, disabled = false }: SwitchProps) {
  return (
    <label
      className={[
        'inline-flex items-center gap-2.5 font-[var(--font-body)]',
        disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer',
      ].join(' ')}
    >
      <span
        onClick={() => !disabled && onChange?.(!checked)}
        className={[
          'relative shrink-0 w-[38px] h-[22px] rounded-[var(--radius-full)]',
          '[transition:var(--transition-fast)]',
          checked ? 'bg-[var(--accent-blue)]' : 'bg-[var(--slate-700)]',
        ].join(' ')}
      >
        <span
          className={[
            'absolute top-0.5 w-[18px] h-[18px] rounded-full bg-[var(--slate-100)]',
            '[transition:var(--transition-fast)]',
            checked ? 'left-[18px]' : 'left-0.5',
          ].join(' ')}
        />
      </span>
      {label && <span className="text-[length:var(--text-sm)] text-[var(--text-primary)]">{label}</span>}
    </label>
  );
}
