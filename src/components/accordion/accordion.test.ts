import { expect, fixture, html } from '@open-wc/testing';
import type { IchabodAccordion } from './accordion.js';

describe('<ichabod-accordion>', () => {
  it('does something', async () => {
    const el = await fixture<IchabodAccordion>(html` <ichabod-accordion></ichabod-accordion> `);
    expect(customElements.get(el.localName)).to.not.be.undefined;
  });
});
