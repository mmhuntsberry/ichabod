import { expect, fixture, html } from '@open-wc/testing';
import type { IchabodInfiniteScroller } from './infinite-scroller.js';

describe('<ichabod-infinite-scroller>', () => {
  it('does something', async () => {
    const el = await fixture<IchabodInfiniteScroller>(html` <ichabod-infinite-scroller></ichabod-infinite-scroller> `);
    expect(customElements.get(el.localName)).to.not.be.undefined;
  });
});
