import { expect, fixture, html } from '@open-wc/testing';
import type { IchabodHotkey } from './hotkey.js';

describe('<ichabod-hotkey>', () => {
  it('does something', async () => {
    const el = await fixture<IchabodHotkey>(html` <ichabod-hotkey></ichabod-hotkey> `);
    expect(customElements.get(el.localName)).to.not.be.undefined;
  });
});
