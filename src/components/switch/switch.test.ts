import { fixture, html } from '@open-wc/testing';
import { clickOnElement, expectEvent } from '../../utilities/testing.js';
import type { IchabodSwitch } from './switch.js';

describe('<ichabod-switch>', () => {
  it('should dispatch the `ichabod-input` and `input` events when the switch is toggled', async () => {
    const el = await fixture<IchabodSwitch>(html`<ichabod-switch label="Test"></ichabod-switch>`);
    await expectEvent(
      el,
      ['ichabod-input', 'input'],
      async () => {
        await clickOnElement(el);
      },
      { count: 1 }
    );
  });

  it('should dispatch the `ichabod-change` and `change` events when the switch is toggled', async () => {
    const el = await fixture<IchabodSwitch>(html`<ichabod-switch label="Test"></ichabod-switch>`);
    await expectEvent(
      el,
      ['ichabod-change', 'change'],
      async () => {
        await clickOnElement(el);
      },
      { count: 1 }
    );
  });

  it('should dispatch the `ichabod-blur` and `ichabod-focus` events when entering and leaving the control', async () => {
    const el = await fixture<IchabodSwitch>(html`<ichabod-switch label="Test"></ichabod-switch>`);
    await expectEvent(
      el,
      ['ichabod-focus', 'ichabod-blur'],
      async () => {
        el.focus();
        el.blur();
      },
      { count: 1 }
    );
  });
});
