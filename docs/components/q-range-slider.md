# q-range-slider

Choose two inclusive endpoints on the same numeric scale. Set a visible group label and distinguish the two handles using lower-label and upper-label.

## Example

```html
<q-range-slider label="Opacity" min="0" max="1" step="0.05" lower="0.25" upper="0.8"></q-range-slider>
```

## Behavior

The defaults are 0 to 100 in increments of 1. Invalid steps fall back to 1. Endpoints snap to the permitted step and cannot cross. Equal bounds disable both handles. Use disabled to lock both controls. Arrow keys change a value and Home or End moves it to its allowed limit. The native controls support pointer and touch input in either text direction.

Listen to qInput for previews and qChange to commit. Both details contain numeric lower and upper values. Bind the values from the owning form. The component does not submit fields automatically. The lower, upper and selection parts expose the handles and selected interval.

[Generated API](../../src/browser/components/inputs/range-slider/readme.md) · [Component guides](./README.md)
