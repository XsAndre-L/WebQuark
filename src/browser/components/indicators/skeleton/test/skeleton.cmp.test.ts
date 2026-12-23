import { afterEach, expect, it, vi } from 'vitest';
// @ts-ignore - the browser tests run against the generated Stencil loader.
import { defineCustomElements } from '../../../../../../packages/browser/components/dist/loader';

defineCustomElements();
afterEach(() => document.body.replaceChildren());

it('keeps placeholders decorative and changes shape without extra rows', async () => {
  const host = document.createElement('q-skeleton');
  host.rows = 3;
  document.body.append(host);
  await host.componentOnReady();
  expect(host.shadowRoot!.querySelectorAll('[aria-hidden="true"] span')).toHaveLength(3);
  host.shape = 'circle';
  await vi.waitFor(() => expect(host.shadowRoot!.querySelectorAll('span')).toHaveLength(1));
});
