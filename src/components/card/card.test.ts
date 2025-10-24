import { expect, fixture, html } from '@open-wc/testing';
import type { IchabodCard } from './card.js';

describe('<ichabod-card>', () => {
  it('does something', async () => {
    const el = await fixture<IchabodCard>(html` <ichabod-card>Click me</ichabod-card> `);
    expect(customElements.get(el.localName)).to.not.be.undefined;
  });
});
