import { expect, fixture, html } from '@open-wc/testing';
import type { IchabodTransitionGroup } from './transition-group.js';

describe('<ichabod-transition-group>', () => {
  it('does something', async () => {
    const el = await fixture<IchabodTransitionGroup>(html` <ichabod-transition-group>Click me</ichabod-transition-group> `);
    expect(customElements.get(el.localName)).to.not.be.undefined;
  });
});
