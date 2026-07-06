import React from 'react';

const TONE_COLORS = {
  success: 'var(--accent-green)',
  deficit: 'var(--accent-orange)',
  active: 'var(--accent-yellow)',
  info: 'var(--accent-blue)',
};

export function ProgressBar({ value, max, tone = 'info', showLabel = true }) {
  const pct = max > 0 ? Math.min(100, (value / max) * 100) : 0;
  const color = TONE_COLORS[tone] || TONE_COLORS.info;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontFamily: 'var(--font-body)' }}>
      <div style={{ height: '8px', borderRadius: 'var(--radius-full)', background: 'var(--slate-750)', overflow: 'hidden' }}>
        <div style={{ height: '100%', width: `${pct}%`, background: color, borderRadius: 'var(--radius-full)', transition: 'var(--transition-default)' }} />
      </div>
      {showLabel && (
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>
          {value}/{max} collected
        </span>
      )}
    </div>
  );
}
