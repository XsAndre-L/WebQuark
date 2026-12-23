import { Component, Element, h, Host, Prop, Watch } from '@stencil/core';
import type { QAccordionMode } from './accordion.types';

/**
 * Groups native disclosures while retaining summary keyboard and focus behavior.
 * @slot - Direct details elements, each with a summary and its content.
 */
@Component({ tag: 'q-accordion', styleUrl: 'accordion.css', shadow: true })
export class QAccordion {
  @Prop({ reflect: true }) mode: QAccordionMode = 'single';

  @Element() host!: HTMLElement;

  connectedCallback() {
    this.host.addEventListener('toggle', this.onToggle, true);
    this.reconcile();
  }

  disconnectedCallback() {
    this.host.removeEventListener('toggle', this.onToggle, true);
  }

  @Watch('mode')
  modeChanged() {
    this.reconcile();
  }

  private onToggle = (event: Event) => {
    const item = event.target;
    if (item instanceof HTMLDetailsElement && item.parentElement === this.host && item.open) {
      this.reconcile(item);
    }
  };

  private reconcile(preferred?: HTMLDetailsElement) {
    if (this.mode !== 'single') return;

    const open = this.host.querySelectorAll<HTMLDetailsElement>(':scope > details[open]');
    const current = preferred ?? open[0];
    open.forEach(item => {
      if (item !== current) item.open = false;
    });
  }

  render() {
    return (
      <Host>
        <slot onSlotchange={() => this.reconcile()} />
      </Host>
    );
  }
}
