import { create } from 'zustand';

export type TrackerTab = 'quests' | 'inventory';

interface UIState {
  tab: TrackerTab;
  setTab: (tab: TrackerTab) => void;

  expandedQuestlines: Record<string, boolean>;
  toggleQuestline: (name: string) => void;

  expandedInventoryItem: string | null;
  toggleInventoryItem: (name: string) => void;

  inventorySearch: string;
  setInventorySearch: (value: string) => void;
}

export const useUIStore = create<UIState>((set) => ({
  tab: 'quests',
  setTab: (tab) => set({ tab }),

  expandedQuestlines: {},
  toggleQuestline: (name) =>
    set((state) => ({
      expandedQuestlines: { ...state.expandedQuestlines, [name]: !state.expandedQuestlines[name] },
    })),

  expandedInventoryItem: null,
  toggleInventoryItem: (name) =>
    set((state) => ({
      expandedInventoryItem: state.expandedInventoryItem === name ? null : name,
    })),

  inventorySearch: '',
  setInventorySearch: (value) => set({ inventorySearch: value }),
}));
