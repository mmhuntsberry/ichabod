import { expect, fixture, html } from '@open-wc/testing';
import type { IchabodVeil } from './veil.js';

describe('<ichabod-veil>', () => {
  it('does something', async () => {
    const el = await fixture<IchabodVeil>(html` <ichabod-veil></ichabod-veil> `);
    expect(customElements.get(el.localName)).to.not.be.undefined;
  });
});
