import { Component, h, Prop } from '@stencil/core';

/**
 * A wrapping navigation trail. The host application owns its links and routing.
 * @slot - Links followed by a label or link with aria-current="page".
 * @part nav - The navigation landmark.
 */
@Component({ tag: 'q-breadcrumbs', styleUrl: 'breadcrumbs.css', shadow: true })
export class QBreadcrumbs {
  /** Name of this navigation landmark. */
  @Prop() label: string = 'Breadcrumbs';

  render() {
    return (
      <nav aria-label={this.label || 'Breadcrumbs'} part="nav">
        <slot />
      </nav>
    );
  }
}
