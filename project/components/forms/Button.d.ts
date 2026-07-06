import React from 'react';

export interface ButtonProps {
  /** Button label content */
  children: React.ReactNode;
  /** @startingPoint section="Forms" subtitle="Primary action button with variants" viewport="700x140" */
  variant?: 'primary' | 'secondary' | 'ghost' | 'destructive';
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
  disabled?: boolean;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
}
