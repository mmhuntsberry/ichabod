import { expect, fixture, html } from '@open-wc/testing';
import type { IchabodMutationObserver } from './mutation-observer.js';

describe('<ichabod-mutation-observer>', () => {
  it('does something', async () => {
    const el = await fixture<IchabodMutationObserver>(html` <ichabod-mutation-observer></ichabod-mutation-observer> `);
    expect(customElements.get(el.localName)).to.not.be.undefined;
  });
});
