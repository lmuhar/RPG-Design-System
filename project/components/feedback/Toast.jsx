import React from 'react';

const TONES = {
  success: { border: 'var(--accent-green-border)', color: 'var(--accent-green)' },
  error: { border: 'var(--accent-red-border)', color: 'var(--accent-red)' },
  info: { border: 'var(--accent-blue-border)', color: 'var(--accent-blue)' },
};

export function Toast({ message, tone = 'info', icon, onDismiss }) {
  const t = TONES[tone] || TONES.info;
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        background: 'var(--surface-card)',
        border: `1px solid ${t.border}`,
        borderRadius: 'var(--radius-md)',
        boxShadow: 'var(--shadow-md)',
        padding: '10px 14px',
        fontFamily: 'var(--font-body)',
        fontSize: 'var(--text-sm)',
        color: 'var(--text-primary)',
        minWidth: '240px',
      }}
    >
      {icon && <span style={{ color: t.color, display: 'flex' }}>{icon}</span>}
      <span style={{ flex: 1 }}>{message}</span>
      {onDismiss && (
        <button
          onClick={onDismiss}
          style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: '14px' }}
        >
          ✕
        </button>
      )}
    </div>
  );
}
