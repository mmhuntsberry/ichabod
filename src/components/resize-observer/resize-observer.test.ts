import { expect, fixture, html } from '@open-wc/testing';
import type { IchabodResizeObserver } from './resize-observer.js';

describe('<ichabod-resize-observer>', () => {
  it('does something', async () => {
    const el = await fixture<IchabodResizeObserver>(html` <ichabod-resize-observer></ichabod-resize-observer> `);
    expect(customElements.get(el.localName)).to.not.be.undefined;
  });
});
