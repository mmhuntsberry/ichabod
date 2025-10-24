import { expect, fixture, html } from '@open-wc/testing';
import type { IchabodSlideActivator } from './slide-activator.js';

describe('<ichabod-slide-activator>', () => {
  it('does something', async () => {
    const el = await fixture<IchabodSlideActivator>(html` <ichabod-slide-activator>Click me</ichabod-slide-activator> `);
    expect(customElements.get(el.localName)).to.not.be.undefined;
  });
});
