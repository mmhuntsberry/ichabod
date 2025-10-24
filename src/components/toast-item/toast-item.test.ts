import { expect, fixture, html } from '@open-wc/testing';
import type { IchabodToastItem } from './toast-item.js';

describe('<ichabod-toast-item>', () => {
  it('does something', async () => {
    const el = await fixture<IchabodToastItem>(html` <ichabod-toast-item></ichabod-toast-item> `);
    expect(customElements.get(el.localName)).to.not.be.undefined;
  });
});
