# q-breadcrumbs

Display a labelled navigation landmark with a wrapping sequence of destinations.

## Example

```html
<q-breadcrumbs label="Document location">
  <a href="/library">Library</a>
  <span aria-current="page">Guide</span>
</q-breadcrumbs>
```

## Behavior

Use direct child anchors or router links. The application supplies destinations, labels and aria-current on the current location. Navigation, keyboard operation and modified clicks retain native link behavior.

The label property defaults to Breadcrumbs. Separators are decorative and the nav part exposes the landmark.

[Generated API](../../src/browser/components/layout/breadcrumbs/readme.md) · [Component guides](./README.md)
