import { expect, fixture, html } from '@open-wc/testing';
import type { IchabodFitText } from './fit-text.js';

describe('<ichabod-fit-text>', () => {
  it('does something', async () => {
    const el = await fixture<IchabodFitText>(html` <ichabod-fit-text>Click me</ichabod-fit-text> `);
    expect(customElements.get(el.localName)).to.not.be.undefined;
  });
});
