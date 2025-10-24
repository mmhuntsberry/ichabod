import { expect, fixture, html } from '@open-wc/testing';
import type { IchabodSparkline } from './sparkline.js';

describe('<ichabod-sparkline>', () => {
  it('does something', async () => {
    const el = await fixture<IchabodSparkline>(html` <ichabod-sparkline></ichabod-sparkline> `);
    expect(customElements.get(el.localName)).to.not.be.undefined;
  });
});
