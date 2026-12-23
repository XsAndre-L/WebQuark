# q-skeleton

Reserve space for a loading view.

## Example

```html
<section aria-busy="true">
  <q-skeleton shape="circle" width="3rem"></q-skeleton>
  <q-skeleton rows="3"></q-skeleton>
</section>
```

## Behavior

The default line shape supports 1 to 20 rows. Choose block for a rectangular region or circle for a square aspect ratio. Width and height accept CSS sizes. Motion follows the system preference.

Place a single status announcement on the owning region and clear aria-busy on completion. The placeholder is decorative. Customize the block part, --q-skeleton-radius and --q-skeleton-color.

[Generated API](../../src/browser/components/indicators/skeleton/readme.md) · [Component guides](./README.md)
