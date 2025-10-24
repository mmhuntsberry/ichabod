import { expect, fixture, html } from '@open-wc/testing';
import type { IchabodJoystick } from './joystick.js';

describe('<ichabod-joystick>', () => {
  it('does something', async () => {
    const el = await fixture<IchabodJoystick>(html` <ichabod-joystick></ichabod-joystick> `);
    expect(customElements.get(el.localName)).to.not.be.undefined;
  });
});
