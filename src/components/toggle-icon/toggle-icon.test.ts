import { expect, fixture, html } from '@open-wc/testing';
import type { IchabodToggleIcon } from './toggle-icon.js';

describe('<ichabod-toggle-icon>', () => {
  it('does something', async () => {
    const el = await fixture<IchabodToggleIcon>(html` <ichabod-toggle-icon></ichabod-toggle-icon> `);
    expect(customElements.get(el.localName)).to.not.be.undefined;
  });
});
