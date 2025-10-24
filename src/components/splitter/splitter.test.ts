import { expect, fixture, html } from '@open-wc/testing';
import type { IchabodSplitter } from './splitter.js';

describe('<ichabod-splitter>', () => {
  it('does something', async () => {
    const el = await fixture<IchabodSplitter>(html` <ichabod-splitter></ichabod-splitter> `);
    expect(customElements.get(el.localName)).to.not.be.undefined;
  });
});
