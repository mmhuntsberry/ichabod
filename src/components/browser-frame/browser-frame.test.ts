import { expect, fixture, html } from '@open-wc/testing';
import type { IchabodBrowserFrame } from './browser-frame.js';

describe('<ichabod-browser-frame>', () => {
  it('does something', async () => {
    const el = await fixture<IchabodBrowserFrame>(html` <ichabod-browser-frame></ichabod-browser-frame> `);
    expect(customElements.get(el.localName)).to.not.be.undefined;
  });
});
