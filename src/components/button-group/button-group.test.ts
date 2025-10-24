import { expect, fixture, html } from '@open-wc/testing';
import type { IchabodButtonGroup } from './button-group.js';

describe('<ichabod-button-group>', () => {
  it('does something', async () => {
    const el = await fixture<IchabodButtonGroup>(html` <ichabod-button-group>Click me</ichabod-button-group> `);
    expect(customElements.get(el.localName)).to.not.be.undefined;
  });
});
