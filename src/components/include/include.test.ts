import { expect, fixture, html } from '@open-wc/testing';
import type { IchabodInclude } from './include.js';

describe('<ichabod-include>', () => {
  it('does something', async () => {
    const el = await fixture<IchabodInclude>(html` <ichabod-include>Click me</ichabod-include> `);
    expect(customElements.get(el.localName)).to.not.be.undefined;
  });
});
