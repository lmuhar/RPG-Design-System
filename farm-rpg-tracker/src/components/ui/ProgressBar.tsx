export type ProgressTone = 'success' | 'deficit' | 'active' | 'info';

const TONE_COLORS: Record<ProgressTone, string> = {
  success: 'var(--accent-green)',
  deficit: 'var(--accent-orange)',
  active: 'var(--accent-yellow)',
  info: 'var(--accent-blue)',
};

interface ProgressBarProps {
  value: number;
  max: number;
  tone?: ProgressTone;
  showLabel?: boolean;
}

export function ProgressBar({ value, max, tone = 'info', showLabel = true }: ProgressBarProps) {
  const pct = max > 0 ? Math.min(100, (value / max) * 100) : 0;
  const color = TONE_COLORS[tone];
  return (
    <div className="flex flex-col gap-1 font-[var(--font-body)]">
      <div className="h-2 rounded-[var(--radius-full)] bg-[var(--slate-750)] overflow-hidden">
        <div
          style={{ width: `${pct}%`, background: color }}
          className="h-full rounded-[var(--radius-full)] [transition:var(--transition-default)]"
        />
      </div>
      {showLabel && (
        <span className="font-[var(--font-mono)] text-[length:var(--text-xs)] text-[var(--text-muted)]">
          {value}/{max} collected
        </span>
      )}
    </div>
  );
}
