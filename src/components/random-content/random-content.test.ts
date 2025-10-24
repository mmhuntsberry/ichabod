import { expect, fixture, html } from '@open-wc/testing';
import type { IchabodRandomContent } from './random-content.js';

describe('<ichabod-random-content>', () => {
  it('does something', async () => {
    const el = await fixture<IchabodRandomContent>(html` <ichabod-random-content></ichabod-random-content> `);
    expect(customElements.get(el.localName)).to.not.be.undefined;
  });
});
