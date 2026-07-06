import React from 'react';

export interface BadgeProps {
  children: React.ReactNode;
  /** @startingPoint section="Feedback" subtitle="Status pill — fixed-meaning tones" viewport="700x100" */
  tone?: 'success' | 'deficit' | 'active' | 'locked' | 'info' | 'neutral';
  icon?: React.ReactNode;
}
