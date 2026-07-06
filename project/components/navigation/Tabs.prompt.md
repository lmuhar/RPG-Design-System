Top-level app navigation — the app's only two tabs, Active Quests and Inventory.

```jsx
<Tabs value={tab} onChange={setTab} tabs={[
  { value: 'quests', label: 'Active Quests', icon: <CheckCircle2 size={16} /> },
  { value: 'inventory', label: 'Inventory', icon: <Package size={16} /> },
]} />
```

Underline-style, not pills or a background fill — keeps the tab bar visually quiet above dense content.
