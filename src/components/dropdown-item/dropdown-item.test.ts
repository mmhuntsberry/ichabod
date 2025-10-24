import { expect, fixture, html } from '@open-wc/testing';
import type { IchabodDropdownItem } from './dropdown-item.js';

describe('<ichabod-dropdown-item>', () => {
  it('does something', async () => {
    const el = await fixture<IchabodDropdownItem>(html` <ichabod-dropdown-item>Click me</ichabod-dropdown-item> `);
    expect(customElements.get(el.localName)).to.not.be.undefined;
  });
});
