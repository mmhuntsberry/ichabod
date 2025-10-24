import { expect, fixture, html } from '@open-wc/testing';
import type { IchabodCopy } from './copy.js';

describe('<ichabod-copy>', () => {
  it('does something', async () => {
    const el = await fixture<IchabodCopy>(html` <ichabod-copy>Click me</ichabod-copy> `);
    expect(customElements.get(el.localName)).to.not.be.undefined;
  });
});
