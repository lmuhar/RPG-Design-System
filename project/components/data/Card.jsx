import React from 'react';

export function Card({ children, interactive = false, padding = '16px' }) {
  const [hovered, setHovered] = React.useState(false);
  return (
    <div
      onMouseEnter={() => interactive && setHovered(true)}
      onMouseLeave={() => interactive && setHovered(false)}
      style={{
        background: hovered ? 'var(--surface-card-hover)' : 'var(--surface-card)',
        border: `1px solid ${hovered ? 'var(--border-default)' : 'var(--border-subtle)'}`,
        borderRadius: 'var(--radius-md)',
        boxShadow: 'var(--shadow-sm)',
        padding,
        transition: 'var(--transition-fast)',
        cursor: interactive ? 'pointer' : 'default',
        fontFamily: 'var(--font-body)',
      }}
    >
      {children}
    </div>
  );
}
