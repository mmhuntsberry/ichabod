import { expect, fixture, html } from '@open-wc/testing';
import type { IchabodExpander } from './expander.js';

describe('<ichabod-expander>', () => {
  it('does something', async () => {
    const el = await fixture<IchabodExpander>(html` <ichabod-expander></ichabod-expander> `);
    expect(customElements.get(el.localName)).to.not.be.undefined;
  });
});
