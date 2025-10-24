import { expect, fixture, html } from '@open-wc/testing';
import type { IchabodQr } from './qr.js';

describe('<ichabod-qr>', () => {
  it('does something', async () => {
    const el = await fixture<IchabodQr>(html` <ichabod-qr>Click me</ichabod-qr> `);
    expect(customElements.get(el.localName)).to.not.be.undefined;
  });
});
