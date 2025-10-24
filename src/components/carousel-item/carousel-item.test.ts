import { expect, fixture, html } from '@open-wc/testing';
import type { IchabodCarouselItem } from './carousel-item.js';

describe('<ichabod-carousel-item>', () => {
  it('does something', async () => {
    const el = await fixture<IchabodCarouselItem>(html` <ichabod-carousel-item></ichabod-carousel-item> `);
    expect(customElements.get(el.localName)).to.not.be.undefined;
  });
});
