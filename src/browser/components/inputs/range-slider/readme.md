# q-range-slider



<!-- Auto Generated Below -->


## Overview

Two independently labelled, keyboard accessible handles on one numeric axis.

## Properties

| Property     | Attribute     | Description | Type      | Default     |
| ------------ | ------------- | ----------- | --------- | ----------- |
| `disabled`   | `disabled`    |             | `boolean` | `false`     |
| `label`      | `label`       |             | `string`  | `'Range'`   |
| `lower`      | `lower`       |             | `number`  | `undefined` |
| `lowerLabel` | `lower-label` |             | `string`  | `'Minimum'` |
| `max`        | `max`         |             | `number`  | `100`       |
| `min`        | `min`         |             | `number`  | `0`         |
| `step`       | `step`        |             | `number`  | `1`         |
| `upper`      | `upper`       |             | `number`  | `undefined` |
| `upperLabel` | `upper-label` |             | `string`  | `'Maximum'` |


## Events

| Event     | Description | Type                       |
| --------- | ----------- | -------------------------- |
| `qChange` |             | `CustomEvent<QRangeValue>` |
| `qInput`  |             | `CustomEvent<QRangeValue>` |


## Shadow Parts

| Part          | Description            |
| ------------- | ---------------------- |
| `"lower"`     | Lower range input.     |
| `"selection"` | The selected interval. |
| `"upper"`     | Upper range input.     |


----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
