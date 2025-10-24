import { expect, fixture, html } from '@open-wc/testing';
import type { IchabodFlipCard } from './flip-card.js';

describe('<ichabod-flip-card>', () => {
  it('does something', async () => {
    const el = await fixture<IchabodFlipCard>(html` <ichabod-flip-card>Click me</ichabod-flip-card> `);
    expect(customElements.get(el.localName)).to.not.be.undefined;
  });
});
