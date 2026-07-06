import type { ReactNode } from 'react';

interface Tab {
  value: string;
  label: string;
  icon?: ReactNode;
}

interface TabsProps {
  tabs?: Tab[];
  value: string;
  onChange?: (value: string) => void;
}

export function Tabs({ tabs = [], value, onChange }: TabsProps) {
  return (
    <div className="flex gap-1 border-b border-[var(--border-subtle)] font-[var(--font-body)]">
      {tabs.map((tab) => {
        const active = tab.value === value;
        return (
          <button
            key={tab.value}
            onClick={() => onChange?.(tab.value)}
            className={[
              'flex items-center gap-1.5 -mb-px py-2.5 px-1 bg-none border-0 border-b-2 cursor-pointer',
              'text-[length:var(--text-base)] [transition:var(--transition-fast)]',
              active
                ? 'border-[var(--accent-blue)] text-[var(--text-primary)] font-semibold'
                : 'border-transparent text-[var(--text-muted)] font-medium',
            ].join(' ')}
          >
            {tab.icon}
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
