import React from 'react';

const SIZES = {
  sm: { padding: '6px 12px', fontSize: 'var(--text-sm)', height: '32px' },
  md: { padding: '8px 16px', fontSize: 'var(--text-base)', height: '38px' },
  lg: { padding: '10px 20px', fontSize: 'var(--text-md)', height: '44px' },
};

function variantStyle(variant) {
  switch (variant) {
    case 'secondary':
      return {
        background: 'var(--surface-card)',
        color: 'var(--text-primary)',
        border: '1px solid var(--border-default)',
      };
    case 'ghost':
      return {
        background: 'transparent',
        color: 'var(--text-secondary)',
        border: '1px solid transparent',
      };
    case 'destructive':
      return {
        background: 'var(--accent-red-bg)',
        color: 'var(--accent-red)',
        border: '1px solid var(--accent-red-border)',
      };
    case 'primary':
    default:
      return {
        background: 'var(--accent-blue)',
        color: 'var(--slate-950)',
        border: '1px solid transparent',
      };
  }
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  icon,
  disabled = false,
  onClick,
  type = 'button',
}) {
  const [pressed, setPressed] = React.useState(false);
  const [hovered, setHovered] = React.useState(false);
  const sizeStyle = SIZES[size] || SIZES.md;
  const vStyle = variantStyle(variant);

  const hoverBg = {
    primary: 'oklch(0.76 0.15 230)',
    secondary: 'var(--surface-card-hover)',
    ghost: 'var(--surface-card)',
    destructive: 'oklch(0.7 0.19 25 / 0.22)',
  }[variant] || 'var(--surface-card-hover)';

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => { setHovered(false); setPressed(false); }}
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      style={{
        fontFamily: 'var(--font-body)',
        fontWeight: 600,
        borderRadius: 'var(--radius-md)',
        cursor: disabled ? 'not-allowed' : 'pointer',
        display: 'inline-flex',
        alignItems: 'center',
        gap: '8px',
        transition: 'var(--transition-fast)',
        opacity: disabled ? 0.5 : 1,
        transform: pressed && !disabled ? 'scale(0.98)' : 'scale(1)',
        ...sizeStyle,
        ...vStyle,
        background: hovered && !disabled ? hoverBg : vStyle.background,
      }}
    >
      {icon}
      {children}
    </button>
  );
}
