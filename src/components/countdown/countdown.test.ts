import { expect, fixture, html } from '@open-wc/testing';
import type { IchabodCountdown } from './countdown.js';

describe('<ichabod-countdown>', () => {
  it('does something', async () => {
    const el = await fixture<IchabodCountdown>(html` <ichabod-countdown></ichabod-countdown> `);
    expect(customElements.get(el.localName)).to.not.be.undefined;
  });
});
