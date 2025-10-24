import { expect, fixture, html } from '@open-wc/testing';
import type { IchabodSpoiler } from './spoiler.js';

describe('<ichabod-spoiler>', () => {
  it('does something', async () => {
    const el = await fixture<IchabodSpoiler>(html` <ichabod-spoiler>Click me</ichabod-spoiler> `);
    expect(customElements.get(el.localName)).to.not.be.undefined;
  });
});
