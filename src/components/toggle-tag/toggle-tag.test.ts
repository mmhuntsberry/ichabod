import { expect, fixture, html } from '@open-wc/testing';
import type { IchabodToggleTag } from './toggle-tag.js';

describe('<ichabod-toggle-tag>', () => {
  it('does something', async () => {
    const el = await fixture<IchabodToggleTag>(html` <ichabod-toggle-tag></ichabod-toggle-tag> `);
    expect(customElements.get(el.localName)).to.not.be.undefined;
  });
});
