Base surface container for quest summaries, item rows, grow-queue entries.

```jsx
<Card interactive onClick={openLookup}>
  <div style={{ fontWeight: 600 }}>Golden Wheat</div>
</Card>
```

No colored left-border accents — separation comes from the border + subtle surface step, not stripes. `interactive` adds the hover surface-step (no lift/scale).
