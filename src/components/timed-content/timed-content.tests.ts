import { expect, fixture, html } from '@open-wc/testing';
import type { IchabodTimedContent } from './timed-content.js';

describe('<ichabod-timed-content>', () => {
  it('does something', async () => {
    const el = await fixture<IchabodTimedContent>(html`<ichabod-timed-content></ichabod-timed-content>`);
    expect(customElements.get(el.localName)).to.not.be.undefined;
  });
});
