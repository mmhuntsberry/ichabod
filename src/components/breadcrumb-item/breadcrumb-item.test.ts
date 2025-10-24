import { expect, fixture, html } from '@open-wc/testing';
import type { IchabodBreadcrumbItem } from './breadcrumb-item.js';

describe('<ichabod-breadcrumb-item>', () => {
  it('does something', async () => {
    const el = await fixture<IchabodBreadcrumbItem>(html` <ichabod-breadcrumb-item>Click me</ichabod-breadcrumb-item> `);
    expect(customElements.get(el.localName)).to.not.be.undefined;
  });
});
