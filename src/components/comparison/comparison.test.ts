import { expect, fixture, html } from '@open-wc/testing';
import type { IchabodComparison } from './comparison.js';

describe('<ichabod-comparison>', () => {
  it('does something', async () => {
    const el = await fixture<IchabodComparison>(html` <ichabod-comparison></ichabod-comparison> `);
    expect(customElements.get(el.localName)).to.not.be.undefined;
  });
});
