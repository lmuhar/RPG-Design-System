import { ChevronDown } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { useUIStore } from '@/store/uiStore';
import type { Questline } from './data';

export function QuestlineCard({ ql }: { ql: Questline }) {
  const expanded = useUIStore((s) => s.expandedQuestlines[ql.name] ?? false);
  const toggleQuestline = useUIStore((s) => s.toggleQuestline);

  return (
    <Card padding="0px">
      <div className="px-[18px] py-4">
        <div className="mb-1 font-[var(--font-body)] text-[length:var(--text-xs)] uppercase tracking-[0.04em] text-[var(--text-muted)]">
          {ql.name}
        </div>
        <div className="mb-3.5 font-[var(--font-display)] font-bold text-[length:var(--text-lg)] text-[var(--text-primary)]">
          {ql.active.name}
        </div>
        <div className="flex flex-col gap-3">
          {ql.active.items.map((item) => {
            const done = item.have >= item.need;
            return (
              <div key={item.name}>
                <div className="mb-1.5 flex items-center justify-between">
                  <span className="font-[var(--font-body)] text-[length:var(--text-sm)] text-[var(--text-primary)]">
                    {item.name}
                  </span>
                  {item.crafted && <Badge tone="info">crafted</Badge>}
                </div>
                <ProgressBar value={item.have} max={item.need} tone={done ? 'success' : 'deficit'} />
                {item.crafted && (
                  <div className="mt-1 font-[var(--font-mono)] text-[length:var(--text-xs)] text-[var(--text-muted)]">
                    requires: {item.crafted.join(', ')}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
      <button
        onClick={() => toggleQuestline(ql.name)}
        className={[
          'flex w-full items-center justify-between border-0 border-t border-[var(--border-subtle)]',
          'bg-none px-[18px] py-2.5 cursor-pointer font-[var(--font-body)] text-[length:var(--text-xs)]',
          'text-[var(--text-muted)]',
        ].join(' ')}
      >
        <span>Upcoming quests ({ql.upcoming.length})</span>
        <ChevronDown
          size={14}
          className="[transition:var(--transition-fast)]"
          style={{ transform: expanded ? 'rotate(180deg)' : 'none' }}
        />
      </button>
      {expanded && (
        <div className="flex flex-col gap-1.5 px-[18px] pb-3.5 pt-1">
          {ql.upcoming.map((q) => (
            <div key={q} className="font-[var(--font-body)] text-[length:var(--text-sm)] text-[var(--text-secondary)]">
              {q}
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}
