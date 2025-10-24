import { expect, fixture, html } from '@open-wc/testing';
import type { IchabodPopover } from './popover.js';

describe('<ichabod-popover>', () => {
  it('does something', async () => {
    const el = await fixture<IchabodPopover>(html` <ichabod-popover>Click me</ichabod-popover> `);
    expect(customElements.get(el.localName)).to.not.be.undefined;
  });
});
