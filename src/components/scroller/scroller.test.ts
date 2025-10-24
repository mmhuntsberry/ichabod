import { expect, fixture, html } from '@open-wc/testing';
import type { IchabodScroller } from './scroller.js';

describe('<ichabod-scroller>', () => {
  it('does something', async () => {
    const el = await fixture<IchabodScroller>(html` <ichabod-scroller></ichabod-scroller> `);
    expect(customElements.get(el.localName)).to.not.be.undefined;
  });
});
