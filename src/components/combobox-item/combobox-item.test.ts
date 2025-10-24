import { expect, fixture, html } from '@open-wc/testing';
import type { IchabodComboboxItem } from './combobox-item.js';

describe('<ichabod-combobox-item>', () => {
  it('does something', async () => {
    const el = await fixture<IchabodComboboxItem>(html` <ichabod-combobox-item></ichabod-combobox-item> `);
    expect(customElements.get(el.localName)).to.not.be.undefined;
  });
});
