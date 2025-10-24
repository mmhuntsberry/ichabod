import { expect, fixture, html } from '@open-wc/testing';
import type { IchabodBytes } from './bytes.js';

describe('<ichabod-bytes>', () => {
  it('does something', async () => {
    const el = await fixture<IchabodBytes>(html` <ichabod-bytes>Click me</ichabod-bytes> `);
    expect(customElements.get(el.localName)).to.not.be.undefined;
  });
});
