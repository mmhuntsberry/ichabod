import { expect, fixture, html } from '@open-wc/testing';
import type { IchabodTypewriter } from './typewriter.js';

describe('<ichabod-typewriter>', () => {
  it('does something', async () => {
    const el = await fixture<IchabodTypewriter>(html` <ichabod-typewriter></ichabod-typewriter> `);
    expect(customElements.get(el.localName)).to.not.be.undefined;
  });
});
