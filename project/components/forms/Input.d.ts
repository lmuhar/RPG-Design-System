import React from 'react';

export interface InputProps {
  label?: string;
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  /** @startingPoint section="Forms" subtitle="Text input with label, icon, and error state" viewport="700x160" */
  type?: 'text' | 'number' | 'search' | 'email';
  icon?: React.ReactNode;
  error?: string;
  disabled?: boolean;
}
