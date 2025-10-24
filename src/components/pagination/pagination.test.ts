import { expect, fixture, html } from '@open-wc/testing';
import type { IchabodPagination } from './pagination.js';

describe('<ichabod-pagination>', () => {
  it('does something', async () => {
    const el = await fixture<IchabodPagination>(html` <ichabod-pagination></ichabod-pagination> `);
    expect(customElements.get(el.localName)).to.not.be.undefined;
  });
});
