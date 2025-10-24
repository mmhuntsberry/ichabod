import { expect, fixture, html } from '@open-wc/testing';
import '../../../dist/ichabod.js';
import type { IchabodIcon } from './icon.js';

describe('<ichabod-icon>', () => {
  it('does something', async () => {
    const el = await fixture<IchabodIcon>(html` <ichabod-icon>Click me</ichabod-icon> `);
    expect(customElements.get(el.localName)).to.not.be.undefined;
  });
});
