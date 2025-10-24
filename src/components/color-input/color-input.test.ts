import { expect, fixture, html } from '@open-wc/testing';
import type { IchabodColorInput } from './color-input.js';

describe('<ichabod-color-input>', () => {
  it('does something', async () => {
    const el = await fixture<IchabodColorInput>(html` <ichabod-color-input></ichabod-color-input> `);
    expect(customElements.get(el.localName)).to.not.be.undefined;
  });
});
