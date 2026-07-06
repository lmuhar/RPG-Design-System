Text/number field — used for item quantity entry and inventory search.

```jsx
<Input label="Golden Wheat" type="number" value={qty} onChange={setQty} />
<Input placeholder="Search items…" icon={<Search size={16} />} />
```

`type="number"` for inventory quantity cells (pair with the mono font in the surrounding row for alignment). `error` shows a red message beneath. Focus state always shows the accent-blue ring — keep it, this is a keyboard-driven tool.
