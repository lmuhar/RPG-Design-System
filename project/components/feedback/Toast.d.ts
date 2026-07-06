import React from 'react';

export interface ToastProps {
  message: string;
  /** @startingPoint section="Feedback" subtitle="Transient confirmation/error message" viewport="700x100" */
  tone?: 'success' | 'error' | 'info';
  icon?: React.ReactNode;
  onDismiss?: () => void;
}
