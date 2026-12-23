import { afterEach, expect, it, vi } from 'vitest';
// @ts-ignore - the browser tests run against the generated Stencil loader.
import { defineCustomElements } from '../../../../../../packages/browser/components/dist/loader';

defineCustomElements();
afterEach(() => document.body.replaceChildren());

it('preserves the application links and announces its labelled landmark', async () => {
  const host = document.createElement('q-breadcrumbs');
  host.label = 'File path';
  host.innerHTML = '<a href="#files">Files</a><span aria-current="page">Draft</span>';
  document.body.append(host);
  await vi.waitFor(() => expect(host.shadowRoot?.querySelector('nav')?.ariaLabel).toBe('File path'));
  expect(host.shadowRoot!.querySelector('slot')!.assignedElements()).toHaveLength(2);
  expect(host.querySelector('a')?.hash).toBe('#files');
});
