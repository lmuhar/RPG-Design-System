import React from 'react';

export function Switch({ label, checked, onChange, disabled = false }) {
  return (
    <label
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '10px',
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.5 : 1,
        fontFamily: 'var(--font-body)',
      }}
    >
      <span
        onClick={() => !disabled && onChange && onChange(!checked)}
        style={{
          width: '38px',
          height: '22px',
          borderRadius: 'var(--radius-full)',
          background: checked ? 'var(--accent-blue)' : 'var(--slate-700)',
          position: 'relative',
          transition: 'var(--transition-fast)',
          flexShrink: 0,
        }}
      >
        <span
          style={{
            position: 'absolute',
            top: '2px',
            left: checked ? '18px' : '2px',
            width: '18px',
            height: '18px',
            borderRadius: '50%',
            background: 'var(--slate-100)',
            transition: 'var(--transition-fast)',
          }}
        />
      </span>
      {label && <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-primary)' }}>{label}</span>}
    </label>
  );
}
