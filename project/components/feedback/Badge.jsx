import React from 'react';

const TONES = {
  success: { bg: 'var(--accent-green-bg)', border: 'var(--accent-green-border)', color: 'var(--accent-green)' },
  deficit: { bg: 'var(--accent-orange-bg)', border: 'var(--accent-orange-border)', color: 'var(--accent-orange)' },
  active: { bg: 'var(--accent-yellow-bg)', border: 'var(--accent-yellow-border)', color: 'var(--accent-yellow)' },
  locked: { bg: 'var(--accent-purple-bg)', border: 'var(--accent-purple-border)', color: 'var(--accent-purple)' },
  info: { bg: 'var(--accent-blue-bg)', border: 'var(--accent-blue-border)', color: 'var(--accent-blue)' },
  neutral: { bg: 'var(--slate-750)', border: 'var(--border-default)', color: 'var(--text-secondary)' },
};

export function Badge({ children, tone = 'neutral', icon }) {
  const t = TONES[tone] || TONES.neutral;
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '4px',
        fontFamily: 'var(--font-mono)',
        fontSize: 'var(--text-xs)',
        fontWeight: 500,
        padding: '3px 8px',
        borderRadius: 'var(--radius-full)',
        background: t.bg,
        border: `1px solid ${t.border}`,
        color: t.color,
        lineHeight: 1.4,
      }}
    >
      {icon}
      {children}
    </span>
  );
}
