import { expect, fixture, html } from '@open-wc/testing';
import type { IchabodZoomableFrame } from './zoomable-frame.js';

describe('<ichabod-zoomable-frame>', () => {
  it('does something', async () => {
    const el = await fixture<IchabodZoomableFrame>(html` <ichabod-zoomable-frame></ichabod-zoomable-frame> `);
    expect(customElements.get(el.localName)).to.not.be.undefined;
  });
});
