import { expect, fixture, html } from '@open-wc/testing';
import type { IchabodCombobox } from './combobox.js';

describe('<ichabod-combobox>', () => {
  it('does something', async () => {
    const el = await fixture<IchabodCombobox>(html` <ichabod-combobox></ichabod-combobox> `);
    expect(customElements.get(el.localName)).to.not.be.undefined;
  });
});
