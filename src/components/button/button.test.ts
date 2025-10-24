import { expect, fixture, html } from '@open-wc/testing';
import type { IchabodButton } from './button.js';

describe('<ichabod-button>', () => {
  it('does something', async () => {
    const el = await fixture<IchabodButton>(html` <ichabod-button>Click me</ichabod-button> `);
    expect(customElements.get(el.localName)).to.not.be.undefined;
  });
});
