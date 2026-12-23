# Current public component contracts

Use this directory to reach each authored contract and generated API. Detailed state, styling, and data shapes live in the guide; generated tables are cross-checks against current source.

Shared [foundation rules](../foundation.md) define inherited control sizes, layout spacing, surfaces, and feedback. Each component documents whether it participates. Assign structured data and callbacks as JavaScript properties unless its guide explicitly supports JSON attributes.

### `q-accordion`

`q-accordion` coordinates direct native disclosures in single or multiple mode.

- [Authored guide](./q-accordion.md) · [Generated API](../../src/browser/components/data-display/accordion/readme.md)
- Status: Implemented.

### `q-alert`

`q-alert` shows an inline contextual message with optional actions and application-controlled dismissal.

- [Authored guide](./q-alert.md) · [Generated API](../../src/browser/components/communication/alert/readme.md)
- Status: Implemented; see guide limitations.

### `q-avatar`

`q-avatar` shows an identity image with initials or custom fallback content.

- [Authored guide](./q-avatar.md) · [Generated API](../../src/browser/components/media/avatar/readme.md)
- Status: Implemented; see guide limitations.

### `q-banner`

`q-banner` is a public content scaffold that currently projects consumer-owned content without its planned layout styling.

- [Authored guide](./q-banner.md) · [Generated API](../../src/browser/components/content/banner/readme.md)
- Status: Public scaffold; behavior incomplete.

### `q-button`

`q-button` runs an action or presents a destination as a button. Reset uses cancelable native/logical ownership and inherited disabling; native submit transport remains limited.

- [Authored guide](./q-button.md) · [Generated API](../../src/browser/components/actions/button/readme.md)
- Status: Implemented; see guide limitations.

### `q-card`

`q-card` groups consumer content in a raised surface with an optional header and button interaction.

- [Authored guide](./q-card.md) · [Generated API](../../src/browser/components/content/card/readme.md)
- Status: Implemented; see guide limitations.

### `q-carousel`

`q-carousel` lays out slotted slides in a horizontal scroll viewport with optional arrows and indicator buttons.

- [Authored guide](./q-carousel.md) · [Generated API](../../src/browser/components/content/carousel/readme.md)
- Status: Implemented; dynamic item-width limitation.

### `q-chip`

`q-chip` presents a status, category, or short summary, with optional selection, link, and removal behavior.

- [Authored guide](./q-chip.md) · [Generated API](../../src/browser/components/data-display/chip/readme.md)
- Status: Implemented; see guide limitations.

### `q-conversation-bubble`

`q-conversation-bubble` presents a conversation message with optional sender, timestamp, identity, metadata, and actions.

- [Authored guide](./q-conversation-bubble.md) · [Generated API](../../src/browser/components/communication/conversation-bubble/readme.md)
- Status: Implemented; see guide limitations.

### `q-data-table`

`q-data-table` displays records with optional sorting, selection, grouping, search, and row actions.

- [Authored guide](./q-data-table.md) · [Generated API](../../src/browser/components/data-display/data-table/readme.md)
- Status: Implemented; see guide limitations.

### `q-dialog`

`q-dialog` shows a modal message or confirmation surface with default actions and replaceable content regions.

- [Authored guide](./q-dialog.md) · [Generated API](../../src/browser/components/overlays/dialog/readme.md)
- Status: Implemented; see guide limitations.

### `q-dropdown`

`q-dropdown` chooses a string value from a floating option menu with optional local or external search.

- [Authored guide](./q-dropdown.md) · [Generated API](../../src/browser/components/inputs/dropdown/readme.md)
- Status: Implemented; see guide limitations.

### `q-form`

`q-form` validates current owned fields, including unnamed fields, and collects canonical successful values with typed grouped assignment. Reset uses one cancelable native event and field-owned defaults; direct property updates and inherited disabling synchronize field participation. Submission cancels the original default before readiness, emits one cancelable qSubmit snapshot and, when preventDefault=false, delivers that approved FormData once. Native/q-button submitters and originating eligible Enter share ownership and cancellation; dialog submission requires an actual native dialog.

- [Authored guide](./q-form.md) · [Generated API](../../src/browser/components/inputs/form/readme.md)
- Status: Implemented; see guide limitations.

### `q-breadcrumbs`

A navigation landmark for a sequence of links.

- [Authored guide](./q-breadcrumbs.md) · [Generated API](../../src/browser/components/layout/breadcrumbs/readme.md)
- Status: Implemented.

### `q-grid`

`q-grid` arranges content in a responsive grid constrained by a maximum column count.

- [Authored guide](./q-grid.md) · [Generated API](../../src/browser/components/layout/grid/readme.md)
- Status: Implemented; see guide limitations.

### `q-icon`

`q-icon` renders registered SVG definitions or loads named remote/local icon assets.

- [Authored guide](./q-icon.md) · [Generated API](../../src/browser/components/media/icon/readme.md)
- Status: Implemented; see guide limitations.

### `q-image-comparison`

`q-image-comparison` reveals Before from the left over a complete After image in a fixed aspect-ratio frame.

- [Authored guide](./q-image-comparison.md) · [Generated API](../../src/browser/components/media/image-comparison/readme.md)
- Status: Implemented; see guide limitations.

### `q-inline`

`q-inline` arranges actions or content in a wrapping horizontal row.

- [Authored guide](./q-inline.md) · [Generated API](../../src/browser/components/layout/inline/readme.md)
- Status: Implemented; see guide limitations.

### `q-input`

`q-input` collects a single value with a visible label, validation messages, and optional inline controls.

- [Authored guide](./q-input.md) · [Generated API](../../src/browser/components/inputs/input/readme.md)
- Status: Implemented; see guide limitations.

### `q-link`

`q-link` renders an inline destination with optional icon slots and an external-link cue.

- [Authored guide](./q-link.md) · [Generated API](../../src/browser/components/actions/link/readme.md)
- Status: Implemented; see guide limitations.

### `q-map`

`q-map` displays an interactive Leaflet map with configurable imagery, markers, clustering, and selected-location state.

- [Authored guide](./q-map.md) · [Generated API](../../src/browser/components/data-display/map/readme.md)
- Status: Implemented; see guide limitations.

### `q-media`

`q-media` provides a scaffold that projects application-owned media and fallback content without rendering media itself.

- [Authored guide](./q-media.md) · [Generated API](../../src/browser/components/media/media/readme.md)
- Status: Public scaffold; behavior incomplete.

### `q-navbar`

`q-navbar` displays brand, navigation items, and actions with optional edge placement and a responsive mobile menu.

- [Authored guide](./q-navbar.md) · [Generated API](../../src/browser/components/layout/navbar/readme.md)
- Status: Implemented; see guide limitations.

### `q-pagination`

`q-pagination` requests previous and next pages and displays the current item range.

- [Authored guide](./q-pagination.md) · [Generated API](../../src/browser/components/data-display/pagination/readme.md)
- Status: Implemented; see guide limitations.

### `q-panel`

`q-panel` groups header, body, and footer content in a configurable surface with optional scrolling.

- [Authored guide](./q-panel.md) · [Generated API](../../src/browser/components/layout/panel/readme.md)
- Status: Implemented; see guide limitations.

### `q-skeleton`

Reserves space while a region loads.

- [Authored guide](./q-skeleton.md) · [Generated API](../../src/browser/components/indicators/skeleton/readme.md)
- Status: Implemented.

### `q-progress`

`q-progress` shows how much of a task is complete as a horizontal bar or a circular ring.

- [Authored guide](./q-progress.md) · [Generated API](../../src/browser/components/indicators/progress/readme.md)
- Status: Implemented; see guide limitations.

### `q-quantity-selector`

`q-quantity-selector` edits a number using step buttons and a bounded text field.

- [Authored guide](./q-quantity-selector.md) · [Generated API](../../src/browser/components/inputs/quantity-selector/readme.md)
- Status: Implemented; see guide limitations.

### `q-range-slider`

Selects a pair of numeric endpoints using keyboard or pointer controls.

- [Authored guide](./q-range-slider.md) · [Generated API](../../src/browser/components/inputs/range-slider/readme.md)
- Status: Implemented.

### `q-radio-group`

`q-radio-group` chooses one value from a short set of connected radio options.

- [Authored guide](./q-radio-group.md) · [Generated API](../../src/browser/components/inputs/radio-group/readme.md)
- Status: Implemented; see guide limitations.

### `q-reel`

`q-reel` arranges thumbnail children in a grid or scrolling row and can open a built-in media viewer.

- [Authored guide](./q-reel.md) · [Generated API](../../src/browser/components/media/reel/readme.md)
- Status: Implemented.

### `q-scrollable`

`q-scrollable` provides a bounded scroll viewport with a custom vertical thumb or styled native scrollbars.

- [Authored guide](./q-scrollable.md) · [Generated API](../../src/browser/components/layout/scrollable/readme.md)
- Status: Implemented; see guide limitations.

### `q-section`

`q-section` is a public content scaffold that currently projects consumer-owned content without its planned layout styling.

- [Authored guide](./q-section.md) · [Generated API](../../src/browser/components/layout/section/readme.md)
- Status: Public scaffold; behavior incomplete.

### `q-sidepanel`

`q-sidepanel` provides hierarchical navigation, a persistent content panel, or a dismissible drawer.

- [Authored guide](./q-sidepanel.md) · [Generated API](../../src/browser/components/layout/sidepanel/readme.md)
- Status: Implemented; drawer transition and resize limitations.

### `q-stack`

`q-stack` arranges content in a vertical stack with consistent spacing.

- [Authored guide](./q-stack.md) · [Generated API](../../src/browser/components/layout/stack/readme.md)
- Status: Implemented; see guide limitations.

### `q-step-diagram`

`q-step-diagram` arranges interactive step items into a vertical or horizontal sequence.

- [Authored guide](./q-step-diagram.md) · [Generated API](../../src/browser/components/indicators/step-diagram/readme.md)
- Status: Implemented; see guide limitations.

### `q-step-diagram-item`

`q-step-diagram-item` renders a focusable step with a decorative badge, connector, title, and body.

- [Authored guide](./q-step-diagram-item.md) · [Generated API](../../src/browser/components/indicators/step-diagram-item/readme.md)
- Status: Implemented.

### `q-syntax-box`

`q-syntax-box` displays highlighted code or an editable, form-associated code field. It adds a tab selector when the box contains multiple views.

- [Authored guide](./q-syntax-box.md) · [Generated API](../../src/browser/components/data-display/syntax-box/readme.md)

### `q-syntax-view`

`q-syntax-view` declares one view with its own content, header actions and optional editable form value.

- [Composing views](./q-syntax-box.md#switch-between-views) · [Generated API](../../src/browser/components/data-display/syntax-view/readme.md)

### `q-tabs`

`q-tabs` renders a keyboard-operable tab selector while the application owns its selected value and content panels.

- [Authored guide](./q-tabs.md) · [Generated API](../../src/browser/components/layout/tabs/readme.md)
- Status: Implemented; see guide limitations.

### `q-textarea`

`q-textarea` collects multiline text with automatic growth, optional manual resizing, and form validation.

- [Authored guide](./q-textarea.md) · [Generated API](../../src/browser/components/inputs/textarea/readme.md)
- Status: Implemented; see guide limitations.

### `q-thumbnail`

`q-thumbnail` shows an interactive image preview that requests maximization through an event.

- [Authored guide](./q-thumbnail.md) · [Generated API](../../src/browser/components/media/thumbnail/readme.md)
- Status: Implemented; see guide limitations.

### `q-toast`

`q-toast` hosts application notifications with queued display, timed dismissal, and a shared polite live region.

- [Authored guide](./q-toast.md) · [Generated API](../../src/browser/components/communication/toast/readme.md)
- Status: Implemented; see guide limitations.

### `q-toggle`

`q-toggle` switches a Boolean preference using switch or checkbox presentation.

- [Authored guide](./q-toggle.md) · [Generated API](../../src/browser/components/inputs/toggle/readme.md)
- Status: Implemented; see guide limitations.

### `q-toolbar`

`q-toolbar` arranges consumer-owned controls and content along a horizontal or vertical edge.

- [Authored guide](./q-toolbar.md) · [Generated API](../../src/browser/components/layout/toolbar/readme.md)
- Status: Implemented; see guide limitations.

### `q-tooltip`

`q-tooltip` adds a noninteractive description to its immediate parent on hover or focus.

- [Authored guide](./q-tooltip.md) · [Generated API](../../src/browser/components/overlays/tooltip/readme.md)
- Status: Implemented; dismissal and accessible-description limitations.
