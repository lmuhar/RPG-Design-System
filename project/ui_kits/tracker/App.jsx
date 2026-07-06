function Icon({ name, size = 16, color = 'currentColor', style }) {
  const [svg, setSvg] = React.useState('');
  React.useEffect(() => {
    try {
      const def = window.lucide && window.lucide.icons && window.lucide.icons[name];
      if (def) setSvg(def.toSvg({ width: size, height: size, stroke: color, 'stroke-width': 2 }));
    } catch (e) { /* icon lib not ready */ }
  }, [name, size, color]);
  return <span style={{ display: 'inline-flex', flexShrink: 0, ...style }} dangerouslySetInnerHTML={{ __html: svg }} />;
}

const { Button, Input, Badge, Card, ProgressBar, Tabs } = window.FarmRPGTrackerDS;

const sampleQuestlines = [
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

const sampleInventory = [
  { name: 'Golden Wheat', qty: 3, flaggedBy: 'active', deficit: 5 },
  { name: 'Refined Sugar', qty: 4, flaggedBy: 'active', deficit: 0 },
  { name: 'Butter', qty: 0, flaggedBy: 'active', deficit: 2 },
  { name: 'Silk Thread', qty: 12, flaggedBy: 'locked', neededIn: 3 },
  { name: 'Iron Ore', qty: 20, flaggedBy: null },
  { name: 'Fresh Eggs', qty: 2, flaggedBy: 'active', deficit: 8 },
];

function QuestlineCard({ ql }) {
  const [expanded, setExpanded] = React.useState(false);
  return (
    <Card padding="0px">
      <div style={{ padding: '16px 18px' }}>
        <div style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--text-xs)', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '4px' }}>
          {ql.name}
        </div>
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'var(--text-lg)', color: 'var(--text-primary)', marginBottom: '14px' }}>
          {ql.active.name}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {ql.active.items.map((item) => {
            const done = item.have >= item.need;
            return (
              <div key={item.name}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                  <span style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--text-sm)', color: 'var(--text-primary)' }}>{item.name}</span>
                  {item.crafted && <Badge tone="info">crafted</Badge>}
                </div>
                <ProgressBar value={item.have} max={item.need} tone={done ? 'success' : 'deficit'} />
                {item.crafted && (
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--text-muted)', marginTop: '4px' }}>
                    requires: {item.crafted.join(', ')}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
      <button
        onClick={() => setExpanded((v) => !v)}
        style={{
          width: '100%', background: 'none', border: 'none', borderTop: '1px solid var(--border-subtle)',
          padding: '10px 18px', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          color: 'var(--text-muted)', fontFamily: 'var(--font-body)', fontSize: 'var(--text-xs)', cursor: 'pointer',
        }}
      >
        <span>Upcoming quests ({ql.upcoming.length})</span>
        <Icon name="chevron-down" size={14} style={{ transform: expanded ? 'rotate(180deg)' : 'none', transition: 'var(--transition-fast)' }} />
      </button>
      {expanded && (
        <div style={{ padding: '4px 18px 14px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
          {ql.upcoming.map((q) => (
            <div key={q} style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>{q}</div>
          ))}
        </div>
      )}
    </Card>
  );
}

function ActiveQuestsScreen() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', padding: '20px' }}>
      {sampleQuestlines.map((ql) => <QuestlineCard key={ql.name} ql={ql} />)}
    </div>
  );
}

function InventoryRow({ item }) {
  const [open, setOpen] = React.useState(false);
  return (
    <div>
      <div
        onClick={() => setOpen((v) => !v)}
        style={{
          display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 14px',
          borderBottom: '1px solid var(--border-subtle)', cursor: 'pointer',
        }}
      >
        <span style={{ flex: 1, fontFamily: 'var(--font-body)', fontSize: 'var(--text-base)', color: 'var(--text-primary)' }}>{item.name}</span>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-base)', color: 'var(--text-secondary)', width: '48px', textAlign: 'right' }}>{item.qty}</span>
        {item.flaggedBy === 'active' && (
          item.deficit > 0
            ? <Badge tone="deficit">-{item.deficit}</Badge>
            : <Badge tone="success">fulfilled</Badge>
        )}
        {item.flaggedBy === 'locked' && (
          <Badge tone="locked" icon={<Icon name="lock" size={12} />}>needed ×{item.neededIn}</Badge>
        )}
        <Icon name="chevron-down" size={14} color="var(--text-muted)" style={{ transform: open ? 'rotate(180deg)' : 'none', transition: 'var(--transition-fast)' }} />
      </div>
      {open && (
        <div style={{ padding: '10px 14px 14px 26px', background: 'var(--surface-inset)', borderBottom: '1px solid var(--border-subtle)' }}>
          <div style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--text-xs)', color: 'var(--text-muted)', marginBottom: '6px' }}>Needed by</div>
          <div style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>Sweet Tooth III — active</div>
        </div>
      )}
    </div>
  );
}

function InventoryScreen() {
  const [search, setSearch] = React.useState('');
  const filtered = sampleInventory.filter((i) => i.name.toLowerCase().includes(search.toLowerCase()));
  return (
    <div style={{ padding: '20px', maxWidth: '560px' }}>
      <div style={{ marginBottom: '14px', display: 'flex', gap: '10px' }}>
        <Input placeholder="Search items…" value={search} onChange={setSearch} icon={<Icon name="search" size={14} color="var(--text-muted)" />} />
        <Button variant="secondary" icon={<Icon name="refresh-cw" size={14} />}>Sync</Button>
      </div>
      <Card padding="0px">
        {filtered.map((item) => <InventoryRow key={item.name} item={item} />)}
      </Card>
    </div>
  );
}

function App() {
  const [tab, setTab] = React.useState('quests');
  return (
    <div style={{ minHeight: '100vh', background: 'var(--surface-app)' }}>
      <div style={{ padding: '16px 20px 0', borderBottom: '1px solid var(--border-subtle)' }}>
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'var(--text-lg)', color: 'var(--text-primary)', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ width: 8, height: 8, borderRadius: 2, background: 'var(--accent-green)', display: 'inline-block' }} />
          Farm RPG Tracker
        </div>
        <Tabs
          value={tab}
          onChange={setTab}
          tabs={[
            { value: 'quests', label: 'Active Quests', icon: <Icon name="check-circle-2" size={16} /> },
            { value: 'inventory', label: 'Inventory', icon: <Icon name="package" size={16} /> },
          ]}
        />
      </div>
      {tab === 'quests' ? <ActiveQuestsScreen /> : <InventoryScreen />}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('app')).render(<App />);
