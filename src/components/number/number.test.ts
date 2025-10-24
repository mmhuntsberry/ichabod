import { expect, fixture, html } from '@open-wc/testing';
import type { IchabodNumber } from './number.js';

describe('<ichabod-number>', () => {
  it('does something', async () => {
    const el = await fixture<IchabodNumber>(html` <ichabod-number>Click me</ichabod-number> `);
    expect(customElements.get(el.localName)).to.not.be.undefined;
  });
});
