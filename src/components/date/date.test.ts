import { expect, fixture, html } from '@open-wc/testing';
import type { IchabodDate } from './date.js';

describe('<ichabod-date>', () => {
  it('does something', async () => {
    const el = await fixture<IchabodDate>(html` <ichabod-date>Click me</ichabod-date> `);
    expect(customElements.get(el.localName)).to.not.be.undefined;
  });
});
