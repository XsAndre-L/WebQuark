# q-accordion

Group native details elements in a single disclosure set.

## Example

```html
<q-accordion mode="single">
  <details open><summary>Overview</summary>Document overview</details>
  <details><summary>Changes</summary>Previous changes</details>
</q-accordion>
```

## Behavior

The default single mode closes other direct disclosures when a sibling opens. Changing from multiple to single keeps the first open item. Set mode="multiple" for independent sections. Nested groups are independent. Arbitrary slotted content remains visible.

Keep summary first in each details element. Browsers handle Enter, Space, focus and the native toggle event. The container styles direct disclosures with --q-accordion-spacing and --q-border-color.

[Generated API](../../src/browser/components/data-display/accordion/readme.md) · [Component guides](./README.md)
