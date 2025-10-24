import { expect, fixture, html } from '@open-wc/testing';
import type { IchabodListbox } from './listbox.js';

describe('<ichabod-listbox>', () => {
  it('does something', async () => {
    const el = await fixture<IchabodListbox>(html` <ichabod-listbox></ichabod-listbox> `);
    expect(customElements.get(el.localName)).to.not.be.undefined;
  });
});
