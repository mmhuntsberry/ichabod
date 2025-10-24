import { expect, fixture, html } from '@open-wc/testing';
import type { IchabodEmptyState } from './empty-state.js';

describe('<ichabod-empty-state>', () => {
  it('does something', async () => {
    const el = await fixture<IchabodEmptyState>(html` <ichabod-empty-state></ichabod-empty-state> `);
    expect(customElements.get(el.localName)).to.not.be.undefined;
  });
});
