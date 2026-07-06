import { CheckCircle2, Package } from 'lucide-react';
import { Tabs } from '@/components/ui/Tabs';
import { useUIStore } from '@/store/uiStore';
import { ActiveQuestsScreen } from '@/features/tracker/ActiveQuestsScreen';
import { InventoryScreen } from '@/features/tracker/InventoryScreen';

function App() {
  const tab = useUIStore((s) => s.tab);
  const setTab = useUIStore((s) => s.setTab);

  return (
    <div className="min-h-screen bg-[var(--surface-app)]">
      <div className="border-b border-[var(--border-subtle)] px-5 pt-4">
        <div className="mb-3 flex items-center gap-2 font-[var(--font-display)] font-bold text-[length:var(--text-lg)] text-[var(--text-primary)]">
          <span className="inline-block h-2 w-2 rounded-[2px] bg-[var(--accent-green)]" />
          Farm RPG Tracker
        </div>
        <Tabs
          value={tab}
          onChange={(value) => setTab(value as 'quests' | 'inventory')}
          tabs={[
            { value: 'quests', label: 'Active Quests', icon: <CheckCircle2 size={16} /> },
            { value: 'inventory', label: 'Inventory', icon: <Package size={16} /> },
          ]}
        />
      </div>
      {tab === 'quests' ? <ActiveQuestsScreen /> : <InventoryScreen />}
    </div>
  );
}

export default App;
