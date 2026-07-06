import React from 'react';

export interface Tab {
  value: string;
  label: string;
  icon?: React.ReactNode;
}

export interface TabsProps {
  tabs: Tab[];
  value: string;
  /** @startingPoint section="Navigation" subtitle="Top tab bar — Active Quests / Inventory" viewport="700x100" */
  onChange?: (value: string) => void;
}
