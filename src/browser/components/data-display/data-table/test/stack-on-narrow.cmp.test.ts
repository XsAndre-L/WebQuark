import { afterEach, describe, expect, it, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import { getDataTableCellSlotName } from '../data-table-cell';
// @ts-ignore Generated consumer API is verified after the package build.
import { defineCustomElements } from '../../../../../../packages/browser/components/dist/loader';

defineCustomElements();
afterEach(() => document.body.replaceChildren());

async function settle() {
  for (let index = 0; index < 4; index++) {
    await new Promise<void>(resolve => requestAnimationFrame(() => resolve()));
  }
}

async function mount() {
  const table = document.createElement('q-data-table');
  table.style.width = '320px';
  table.setAttribute('stack-on-narrow', '');
  table.columns = [{ key: 'name', header: 'Full name' }, { key: 'status' }];
  table.items = [{ id: 'a', name: 'A'.repeat(80), status: 'Ready' }];
  document.body.append(table);
  await table.componentOnReady();
  await settle();
  return table;
}

describe('data-table stacked rows', () => {
  it('responds to its own width and preserves slotted controls and headers', async () => {
    const table = await mount();
    const button = document.createElement('button');
    button.slot = getDataTableCellSlotName('status', 'a');
    button.textContent = 'Open';
    const action = vi.fn();
    button.onclick = action;
    table.append(button);
    await settle();

    const root = table.shadowRoot!;
    const labels = Array.from(root.querySelectorAll('.cell-label'));
    expect(labels.map(label => label.textContent)).toEqual(['Full name', 'Status']);
    expect(labels.every(label => label.getAttribute('aria-hidden') === 'true')).toBe(true);
    expect(getComputedStyle(labels[0]).display).toBe('block');
    const area = root.querySelector('.table-scroll-area')!;
    expect(area.scrollWidth).toBeLessThanOrEqual(area.clientWidth);
    expect(root.querySelectorAll('[role="columnheader"]')).toHaveLength(3);

    await userEvent.click(button);
    expect(action).toHaveBeenCalledOnce();
    table.style.width = '880px';
    await settle();
    expect(getComputedStyle(labels[0]).display).toBe('none');
    expect(getComputedStyle(root.querySelector('.row-el')!).display).toBe('table-row');
    expect(button.assignedSlot).toBeTruthy();
  });

  it('keeps sortable headers and selection controls visible on narrow screens', async () => {
    const table = await mount();
    table.columns = [{ key: 'name', sortable: true }];
    await settle();
    expect(table.shadowRoot!.querySelector('.cell-label')).toBeNull();
    expect(table.shadowRoot!.querySelector('.column-sort-button')).toBeTruthy();

    table.columns = [{ key: 'name' }];
    table.selectable = true;
    await settle();
    expect(table.shadowRoot!.querySelector('.cell-label')).toBeNull();
    expect(table.shadowRoot!.querySelector('thead input')).toBeTruthy();
  });
});
