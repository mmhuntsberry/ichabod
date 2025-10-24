import { expect, fixture, html } from '@open-wc/testing';
import type { IchabodBreadcrumb } from './breadcrumb.js';

describe('<ichabod-breadcrumb>', () => {
  it('does something', async () => {
    const el = await fixture<IchabodBreadcrumb>(html` <ichabod-breadcrumb>Click me</ichabod-breadcrumb> `);
    expect(customElements.get(el.localName)).to.not.be.undefined;
  });
});
