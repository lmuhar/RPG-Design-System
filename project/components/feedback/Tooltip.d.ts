import React from 'react';

export interface TooltipProps {
  children: React.ReactNode;
  label: string;
  /** @startingPoint section="Feedback" subtitle="Hover label for icon-only controls" viewport="700x100" */
  side?: 'top' | 'bottom';
}
