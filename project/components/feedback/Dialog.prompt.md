Modal confirm/detail surface — e.g. confirming quest deletion, crafting chain detail popout.

```jsx
<Dialog open={open} title="Delete quest?" onClose={close}
  footer={<><Button variant="secondary" onClick={close}>Cancel</Button><Button variant="destructive">Delete</Button></>}>
  This removes it from Active Quests. This can't be undone.
</Dialog>
```

Scrim is near-opaque slate-950 (no blur). One dialog open at a time.
