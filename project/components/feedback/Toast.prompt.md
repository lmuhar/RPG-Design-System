Transient bottom-corner confirmation — sync results, quest completion, save errors.

```jsx
<Toast tone="success" icon={<CheckCircle2 size={16} />} message="Inventory synced" />
<Toast tone="error" message="Sync failed — check your bookmarklet" onDismiss={dismiss} />
```

Plain confirmation copy only — no exclamation points, no "Great job!". State the fact.
