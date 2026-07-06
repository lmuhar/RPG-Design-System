export interface QuestItem {
  name: string;
  have: number;
  need: number;
  crafted?: string[];
}

export interface ActiveQuest {
  name: string;
  items: QuestItem[];
}

export interface Questline {
  name: string;
  active: ActiveQuest;
  upcoming: string[];
}

export interface InventoryItem {
  name: string;
  qty: number;
  flaggedBy: 'active' | 'locked' | null;
  deficit?: number;
  neededIn?: number;
}

// Representative placeholder content carried over from the design prototype —
// not real game data.
export const sampleQuestlines: Questline[] = [
  {
    name: 'Sweet Tooth',
    active: {
      name: 'Sweet Tooth III',
      items: [
        { name: 'Golden Wheat', have: 3, need: 8 },
        { name: 'Refined Sugar', have: 4, need: 4 },
        { name: 'Butter', have: 0, need: 2, crafted: ['Milk x4', 'Salt x1'] },
      ],
    },
    upcoming: ['Sweet Tooth IV', 'Sweet Tooth V'],
  },
  {
    name: 'Barnyard Basics',
    active: {
      name: 'Barnyard Basics II',
      items: [
        { name: 'Chicken Feed', have: 6, need: 6 },
        { name: 'Fresh Eggs', have: 2, need: 10 },
      ],
    },
    upcoming: ['Barnyard Basics III'],
  },
];

export const sampleInventory: InventoryItem[] = [
  { name: 'Golden Wheat', qty: 3, flaggedBy: 'active', deficit: 5 },
  { name: 'Refined Sugar', qty: 4, flaggedBy: 'active', deficit: 0 },
  { name: 'Butter', qty: 0, flaggedBy: 'active', deficit: 2 },
  { name: 'Silk Thread', qty: 12, flaggedBy: 'locked', neededIn: 3 },
  { name: 'Iron Ore', qty: 20, flaggedBy: null },
  { name: 'Fresh Eggs', qty: 2, flaggedBy: 'active', deficit: 8 },
];
