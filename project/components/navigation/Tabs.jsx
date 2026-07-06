import React from 'react';

export function Tabs({ tabs = [], value, onChange }) {
  return (
    <div style={{ display: 'flex', gap: '4px', borderBottom: '1px solid var(--border-subtle)', fontFamily: 'var(--font-body)' }}>
      {tabs.map((tab) => {
        const active = tab.value === value;
        return (
          <button
            key={tab.value}
            onClick={() => onChange && onChange(tab.value)}
            style={{
              background: 'none',
              border: 'none',
              borderBottom: `2px solid ${active ? 'var(--accent-blue)' : 'transparent'}`,
              color: active ? 'var(--text-primary)' : 'var(--text-muted)',
              fontWeight: active ? 600 : 500,
              fontSize: 'var(--text-base)',
              padding: '10px 4px',
              marginBottom: '-1px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              transition: 'var(--transition-fast)',
            }}
          >
            {tab.icon}
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
