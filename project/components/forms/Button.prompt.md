Primary interactive action — use for syncing inventory, marking a quest complete, submitting quantity edits.

```jsx
<Button variant="primary" onClick={syncInventory}>Sync inventory</Button>
<Button variant="secondary" size="sm">Cancel</Button>
<Button variant="destructive" icon={<Trash2 size={16} />}>Delete quest</Button>
```

Variants: `primary` (accent-blue fill, main CTA — one per view), `secondary` (bordered card surface, default choice for most actions), `ghost` (text-only, low emphasis, toolbars), `destructive` (red, delete/clear actions). Sizes: `sm` / `md` / `lg`. Pass `icon` for a leading Lucide icon.
