import { expect, fixture, html } from '@open-wc/testing';
import type { IchabodTooltip } from './tooltip.js';

describe('<ichabod-tooltip>', () => {
  it('does something', async () => {
    const el = await fixture<IchabodTooltip>(html` <ichabod-tooltip>Click me</ichabod-tooltip> `);
    expect(customElements.get(el.localName)).to.not.be.undefined;
  });
});
