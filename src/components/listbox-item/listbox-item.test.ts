import { expect, fixture, html } from '@open-wc/testing';
import type { IchabodListboxItem } from './listbox-item.js';

describe('<ichabod-listbox-item>', () => {
  it('does something', async () => {
    const el = await fixture<IchabodListboxItem>(html` <ichabod-listbox-item></ichabod-listbox-item> `);
    expect(customElements.get(el.localName)).to.not.be.undefined;
  });
});
