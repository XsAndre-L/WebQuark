import { afterEach, expect, it, vi } from 'vitest';
// @ts-ignore - the browser tests run against the generated Stencil loader.
import { defineCustomElements } from '../../../../../../packages/browser/components/dist/loader';

defineCustomElements();
afterEach(() => document.body.replaceChildren());

it('keeps independently named endpoints ordered on a fractional axis', async () => {
  const host = document.createElement('q-range-slider');
  Object.assign(host, { min: -1, max: 1, step: 0.1, lower: -0.55, upper: 0.6 });
  const change = vi.fn();
  host.addEventListener('qChange', event => change(event.detail));
  document.body.append(host);
  await host.componentOnReady();
  const [lower, upper] = Array.from(host.shadowRoot!.querySelectorAll('input'));

  expect(lower.getAttribute('aria-label')).toBe('Minimum');
  expect(upper.getAttribute('aria-label')).toBe('Maximum');
  lower.value = '0.9';
  lower.dispatchEvent(new Event('input'));
  lower.dispatchEvent(new Event('change'));
  expect(change).toHaveBeenLastCalledWith({ lower: 0.6, upper: 0.6 });

  host.disabled = true;
  await vi.waitFor(() => expect(upper.disabled).toBe(true));
  expect(lower.disabled).toBe(true);
});
