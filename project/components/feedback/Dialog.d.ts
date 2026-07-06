import React from 'react';

export interface DialogProps {
  open: boolean;
  title: string;
  children: React.ReactNode;
  onClose?: () => void;
  /** @startingPoint section="Feedback" subtitle="Modal confirm/detail dialog" viewport="700x260" */
  footer?: React.ReactNode;
}
