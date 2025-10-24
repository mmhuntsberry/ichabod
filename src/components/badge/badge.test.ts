import { expect, fixture, html } from '@open-wc/testing';
import type { IchabodBadge } from './badge.js';

describe('<ichabod-badge>', () => {
  it('does something', async () => {
    const el = await fixture<IchabodBadge>(html` <ichabod-badge>Click me</ichabod-badge> `);
    expect(customElements.get(el.localName)).to.not.be.undefined;
  });
});
