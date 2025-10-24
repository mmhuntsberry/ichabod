import { expect, fixture, html } from '@open-wc/testing';
import type { IchabodToast } from './toast.js';

describe('<ichabod-toast>', () => {
  it('does something', async () => {
    const el = await fixture<IchabodToast>(html` <ichabod-toast></ichabod-toast> `);
    expect(customElements.get(el.localName)).to.not.be.undefined;
  });
});
