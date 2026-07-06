import { ChevronDown, Lock } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { useUIStore } from '@/store/uiStore';
import type { InventoryItem } from './data';

export function InventoryRow({ item }: { item: InventoryItem }) {
  const open = useUIStore((s) => s.expandedInventoryItem === item.name);
  const toggleInventoryItem = useUIStore((s) => s.toggleInventoryItem);

  return (
    <div>
      <div
        onClick={() => toggleInventoryItem(item.name)}
        className="flex cursor-pointer items-center gap-3 border-b border-[var(--border-subtle)] px-3.5 py-3"
      >
        <span className="flex-1 font-[var(--font-body)] text-[length:var(--text-base)] text-[var(--text-primary)]">
          {item.name}
        </span>
        <span className="w-12 text-right font-[var(--font-mono)] text-[length:var(--text-base)] text-[var(--text-secondary)]">
          {item.qty}
        </span>
        {item.flaggedBy === 'active' &&
          (item.deficit && item.deficit > 0 ? (
            <Badge tone="deficit">-{item.deficit}</Badge>
          ) : (
            <Badge tone="success">fulfilled</Badge>
          ))}
        {item.flaggedBy === 'locked' && (
          <Badge tone="locked" icon={<Lock size={12} />}>
            needed &times;{item.neededIn}
          </Badge>
        )}
        <ChevronDown
          size={14}
          color="var(--text-muted)"
          className="[transition:var(--transition-fast)]"
          style={{ transform: open ? 'rotate(180deg)' : 'none' }}
        />
      </div>
      {open && (
        <div className="border-b border-[var(--border-subtle)] bg-[var(--surface-inset)] px-3.5 py-3.5 pl-[26px]">
          <div className="mb-1.5 font-[var(--font-body)] text-[length:var(--text-xs)] text-[var(--text-muted)]">
            Needed by
          </div>
          <div className="font-[var(--font-body)] text-[length:var(--text-sm)] text-[var(--text-secondary)]">
            Sweet Tooth III — active
          </div>
        </div>
      )}
    </div>
  );
}
