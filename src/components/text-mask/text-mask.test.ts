import { expect, fixture, html } from '@open-wc/testing';
import type { IchabodTextMask } from './text-mask.js';

describe('<ichabod-text-mask>', () => {
  it('does something', async () => {
    const el = await fixture<IchabodTextMask>(html` <ichabod-text-mask></ichabod-text-mask> `);
    expect(customElements.get(el.localName)).to.not.be.undefined;
  });
});
