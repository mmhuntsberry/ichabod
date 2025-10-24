import { expect, fixture, html } from '@open-wc/testing';
import type { IchabodRadioItem } from './radio-item.js';

describe('<ichabod-radio-item>', () => {
  it('does something', async () => {
    const el = await fixture<IchabodRadioItem>(html` <ichabod-radio-item>Click me</ichabod-radio-item> `);
    expect(customElements.get(el.localName)).to.not.be.undefined;
  });
});
