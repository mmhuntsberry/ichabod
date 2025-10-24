import { expect, fixture, html } from '@open-wc/testing';
import type { IchabodCarousel } from './carousel.js';

describe('<ichabod-carousel>', () => {
  it('does something', async () => {
    const el = await fixture<IchabodCarousel>(html` <ichabod-carousel></ichabod-carousel> `);
    expect(customElements.get(el.localName)).to.not.be.undefined;
  });
});
