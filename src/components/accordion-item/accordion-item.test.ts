import { expect, fixture, html } from '@open-wc/testing';
import type { IchabodAccordionItem } from './accordion-item.js';

describe('<ichabod-accordion-item>', () => {
  it('does something', async () => {
    const el = await fixture<IchabodAccordionItem>(html` <ichabod-accordion-item></ichabod-accordion-item> `);
    expect(customElements.get(el.localName)).to.not.be.undefined;
  });
});
