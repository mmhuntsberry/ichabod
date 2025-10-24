import { expect, fixture, html } from '@open-wc/testing';
import type { IchabodNumberTicker } from './number-ticker.js';

describe('<ichabod-number-ticker>', () => {
  it('does something', async () => {
    const el = await fixture<IchabodNumberTicker>(html` <ichabod-number-ticker></ichabod-number-ticker> `);
    expect(customElements.get(el.localName)).to.not.be.undefined;
  });
});
