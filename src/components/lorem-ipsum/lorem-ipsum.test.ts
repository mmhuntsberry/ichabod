import { expect, fixture, html } from '@open-wc/testing';
import type { IchabodLoremIpsum } from './lorem-ipsum.js';

describe('<ichabod-lorem-ipsum>', () => {
  it('does something', async () => {
    const el = await fixture<IchabodLoremIpsum>(html` <ichabod-lorem-ipsum>Click me</ichabod-lorem-ipsum> `);
    expect(customElements.get(el.localName)).to.not.be.undefined;
  });
});
