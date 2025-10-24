import { expect, fixture, html } from '@open-wc/testing';
import type { IchabodTab } from './tab.js';

describe('<ichabod-tab>', () => {
  it('does something', async () => {
    const el = await fixture<IchabodTab>(html` <ichabod-tab>Click me</ichabod-tab> `);
    expect(customElements.get(el.localName)).to.not.be.undefined;
  });
});
