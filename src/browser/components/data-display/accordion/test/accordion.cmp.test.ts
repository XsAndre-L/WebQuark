import { afterEach, expect, it, vi } from 'vitest';
// @ts-ignore - the browser tests run against the generated Stencil loader.
import { defineCustomElements } from '../../../../../../packages/browser/components/dist/loader';

defineCustomElements();
afterEach(() => document.body.replaceChildren());

it('coordinates direct native disclosures without closing nested content', async () => {
  const host = document.createElement('q-accordion');
  host.innerHTML = '<details open><summary>A</summary></details><details><summary>B</summary><details open><summary>C</summary></details></details>';
  document.body.append(host);
  await host.componentOnReady();
  const [first, second, inner] = Array.from(host.querySelectorAll('details'));

  second.open = true;
  await vi.waitFor(() => expect(first.open).toBe(false));
  expect(inner.open).toBe(true);

  host.mode = 'multiple';
  first.open = true;
  await new Promise(resolve => requestAnimationFrame(resolve));
  expect(second.open).toBe(true);

  host.mode = 'single';
  await vi.waitFor(() => expect(second.open).toBe(false));
});
