import { expect, fixture, html } from '@open-wc/testing';
import type { IchabodToolbar } from './toolbar.js';

describe('<ichabod-toolbar>', () => {
  it('does something', async () => {
    const el = await fixture<IchabodToolbar>(html` <ichabod-toolbar>Click me</ichabod-toolbar> `);
    expect(customElements.get(el.localName)).to.not.be.undefined;
  });
});
