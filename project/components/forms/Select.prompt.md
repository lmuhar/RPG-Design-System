Dropdown for a small set of choices — e.g. sort order in inventory, questline filter.

```jsx
<Select label="Sort by" value={sort} onChange={setSort}
  options={[{ value: 'name', label: 'Name' }, { value: 'deficit', label: 'Deficit' }]} />
```

Native `<select>` under the hood (fast, accessible, no custom popover needed) styled to match inputs.
