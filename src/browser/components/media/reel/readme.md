# q-reel



<!-- Auto Generated Below -->


## Overview

Gallery layout for q-thumbnail children with an optional modal lightbox.

## Properties

| Property   | Attribute  | Description                                                   | Type                   | Default  |
| ---------- | ---------- | ------------------------------------------------------------- | ---------------------- | -------- |
| `layout`   | `layout`   |                                                               | `"carousel" \| "grid"` | `'grid'` |
| `lightbox` | `lightbox` | Opens the built-in lightbox when thumbnails emit `qMaximize`. | `boolean`              | `true`   |


## Events

| Event            | Description                                                                                              | Type                  |
| ---------------- | -------------------------------------------------------------------------------------------------------- | --------------------- |
| `qLightboxClose` |                                                                                                          | `CustomEvent<void>`   |
| `qLightboxOpen`  |                                                                                                          | `CustomEvent<void>`   |
| `qSelect`        | Zero-based thumbnail selected by activation or viewer navigation, including when the viewer is disabled. | `CustomEvent<number>` |


## Slots

| Slot | Description                       |
| ---- | --------------------------------- |
|      | One or more q-thumbnail elements. |


----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
