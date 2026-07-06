import { Search, RefreshCw } from 'lucide-react';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { useUIStore } from '@/store/uiStore';
import { sampleInventory } from './data';
import { InventoryRow } from './InventoryRow';

export function InventoryScreen() {
  const search = useUIStore((s) => s.inventorySearch);
  const setInventorySearch = useUIStore((s) => s.setInventorySearch);
  const filtered = sampleInventory.filter((i) => i.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="max-w-[560px] p-5">
      <div className="mb-3.5 flex gap-2.5">
        <Input
          placeholder="Search items…"
          value={search}
          onChange={setInventorySearch}
          icon={<Search size={14} color="var(--text-muted)" />}
        />
        <Button variant="secondary" icon={<RefreshCw size={14} />}>
          Sync
        </Button>
      </div>
      <Card padding="0px">
        {filtered.map((item) => (
          <InventoryRow key={item.name} item={item} />
        ))}
      </Card>
    </div>
  );
}
