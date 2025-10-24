import { expect, fixture, html } from '@open-wc/testing';
import type { IchabodTabList } from './tab-list.js';

describe('<ichabod-tab-list>', () => {
  it('does something', async () => {
    const el = await fixture<IchabodTabList>(html` <ichabod-tab-list>Click me</ichabod-tab-list> `);
    expect(customElements.get(el.localName)).to.not.be.undefined;
  });
});
