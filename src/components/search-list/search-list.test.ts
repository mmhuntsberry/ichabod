import { expect, fixture, html } from '@open-wc/testing';
import type { IchabodSearchList } from './search-list.js';

describe('<ichabod-search-list>', () => {
  it('does something', async () => {
    const el = await fixture<IchabodSearchList>(html` <ichabod-search-list></ichabod-search-list> `);
    expect(customElements.get(el.localName)).to.not.be.undefined;
  });
});
