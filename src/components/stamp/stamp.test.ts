import { expect, fixture, html } from '@open-wc/testing';
import type { IchabodStamp } from './stamp.js';

describe('<ichabod-stamp>', () => {
  it('does something', async () => {
    const el = await fixture<IchabodStamp>(html` <ichabod-stamp>Click me</ichabod-stamp> `);
    expect(customElements.get(el.localName)).to.not.be.undefined;
  });
});
