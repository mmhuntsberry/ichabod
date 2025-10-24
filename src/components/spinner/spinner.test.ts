import { expect, fixture, html } from '@open-wc/testing';
import '../../../dist/ichabod.js';
import type { IchabodSpinner } from './spinner.js';

describe('<ichabod-spinner>', () => {
  it('does something', async () => {
    const el = await fixture<IchabodSpinner>(html` <ichabod-spinner>Click me</ichabod-spinner> `);
    expect(customElements.get(el.localName)).to.not.be.undefined;
  });
});
