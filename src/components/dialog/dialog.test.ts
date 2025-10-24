import { expect, fixture, html } from '@open-wc/testing';
import '../../../dist/ichabod.js';
import type { IchabodDialog } from './dialog.js';

describe('<ichabod-dialog>', () => {
  it('does something', async () => {
    const el = await fixture<IchabodDialog>(html` <ichabod-dialog>Click me</ichabod-dialog> `);
    expect(customElements.get(el.localName)).to.not.be.undefined;
  });
});
