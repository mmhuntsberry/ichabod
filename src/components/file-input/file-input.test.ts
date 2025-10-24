import { expect, fixture, html } from '@open-wc/testing';
import type { IchabodFileInput } from './file-input.js';

describe('<ichabod-file-input>', () => {
  it('does something', async () => {
    const el = await fixture<IchabodFileInput>(html` <ichabod-file-input>Click me</ichabod-file-input> `);
    expect(customElements.get(el.localName)).to.not.be.undefined;
  });
});
