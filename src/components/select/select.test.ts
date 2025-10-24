import { expect, fixture, html } from '@open-wc/testing';
import type { IchabodSelect } from './select.js';

describe('<ichabod-select>', () => {
  it('does something', async () => {
    const el = await fixture<IchabodSelect>(html` <ichabod-select>Click me</ichabod-select> `);
    expect(customElements.get(el.localName)).to.not.be.undefined;
  });
});
