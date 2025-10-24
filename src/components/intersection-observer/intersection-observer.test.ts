import { expect, fixture, html } from '@open-wc/testing';
import type { IchabodIntersectionObserver } from './intersection-observer.js';

describe('<ichabod-intersection-observer>', () => {
  it('does something', async () => {
    const el = await fixture<IchabodIntersectionObserver>(html` <ichabod-intersection-observer></ichabod-intersection-observer> `);
    expect(customElements.get(el.localName)).to.not.be.undefined;
  });
});
