import { expect, fixture, html } from '@open-wc/testing';
import type { IchabodTabPanel } from './tab-panel.js';

describe('<ichabod-tab-panel>', () => {
  it('does something', async () => {
    const el = await fixture<IchabodTabPanel>(html` <ichabod-tab-panel>Click me</ichabod-tab-panel> `);
    expect(customElements.get(el.localName)).to.not.be.undefined;
  });
});
