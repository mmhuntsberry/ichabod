import { expect, fixture, html } from '@open-wc/testing';
import type { IchabodDivider } from './divider.js';

describe('<ichabod-divider>', () => {
  it('does something', async () => {
    const el = await fixture<IchabodDivider>(html` <ichabod-divider>Click me</ichabod-divider> `);
    expect(customElements.get(el.localName)).to.not.be.undefined;
  });
});
