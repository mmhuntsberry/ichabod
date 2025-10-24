import { expect, fixture, html } from '@open-wc/testing';
import type { IchabodShare } from './share.js';

describe('<ichabod-share>', () => {
  it('does something', async () => {
    const el = await fixture<IchabodShare>(html` <ichabod-share></ichabod-share> `);
    expect(customElements.get(el.localName)).to.not.be.undefined;
  });
});
