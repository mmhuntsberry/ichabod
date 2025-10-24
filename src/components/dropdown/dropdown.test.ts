import { expect, fixture, html } from '@open-wc/testing';
import type { IchabodDropdown } from './dropdown.js';

describe('<ichabod-dropdown>', () => {
  it('does something', async () => {
    const el = await fixture<IchabodDropdown>(html` <ichabod-dropdown>Click me</ichabod-dropdown> `);
    expect(customElements.get(el.localName)).to.not.be.undefined;
  });
});
