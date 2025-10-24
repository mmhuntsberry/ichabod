import { expect, fixture, html } from '@open-wc/testing';
import type { IchabodNavicon } from './navicon.js';

describe('<ichabod-navicon>', () => {
  it('does something', async () => {
    const el = await fixture<IchabodNavicon>(html` <ichabod-navicon></ichabod-navicon> `);
    expect(customElements.get(el.localName)).to.not.be.undefined;
  });
});
