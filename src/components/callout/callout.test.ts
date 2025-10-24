import { expect, fixture, html } from '@open-wc/testing';
import type { IchabodCallout } from './callout.js';

describe('<ichabod-callout>', () => {
  it('does something', async () => {
    const el = await fixture<IchabodCallout>(html` <ichabod-callout>Click me</ichabod-callout> `);
    expect(customElements.get(el.localName)).to.not.be.undefined;
  });
});
