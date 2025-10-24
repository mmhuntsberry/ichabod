import { expect, fixture, html } from '@open-wc/testing';
import '../../../dist/ichabod.js';
import type { IchabodProgress } from './progress.js';

describe('<ichabod-progress>', () => {
  it('does something', async () => {
    const el = await fixture<IchabodProgress>(html` <ichabod-progress>Click me</ichabod-progress> `);
    expect(customElements.get(el.localName)).to.not.be.undefined;
  });
});
