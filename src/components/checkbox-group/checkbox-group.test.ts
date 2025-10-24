import { expect, fixture, html } from '@open-wc/testing';
import type { IchabodCheckboxGroup } from './checkbox-group.js';

describe('<ichabod-checkbox-group>', () => {
  it('does something', async () => {
    const el = await fixture<IchabodCheckboxGroup>(html` <ichabod-checkbox-group>Click me</ichabod-checkbox-group> `);
    expect(customElements.get(el.localName)).to.not.be.undefined;
  });
});
