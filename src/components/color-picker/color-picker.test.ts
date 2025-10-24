import { expect, fixture, html } from '@open-wc/testing';
import type { IchabodColorPicker } from './color-picker.js';

describe('<ichabod-color-picker>', () => {
  it('does something', async () => {
    const el = await fixture<IchabodColorPicker>(html` <ichabod-color-picker>Click me</ichabod-color-picker> `);
    expect(customElements.get(el.localName)).to.not.be.undefined;
  });
});
