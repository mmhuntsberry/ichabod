import { expect, fixture, html } from '@open-wc/testing';
import type { IchabodAvatar } from './avatar.js';

describe('<ichabod-avatar>', () => {
  it('does something', async () => {
    const el = await fixture<IchabodAvatar>(html` <ichabod-avatar>Click me</ichabod-avatar> `);
    expect(customElements.get(el.localName)).to.not.be.undefined;
  });
});
