import { fixture, html } from '@open-wc/testing';
import { sendKeys } from '@web/test-runner-commands';
import { expectEvent } from '../../utilities/testing.js';
import type { IchabodPasscode } from './passcode.js';

describe('<ichabod-passcode>', () => {
  it('should dispatch the `ichabod-input` and `input` events when the user enters a value', async () => {
    const el = await fixture<IchabodPasscode>(html`<ichabod-passcode label="Test"></ichabod-passcode>`);
    await expectEvent(
      el,
      ['ichabod-input', 'input'],
      async () => {
        el.focus();
        await sendKeys({ type: '123' });
        await el.updateComplete;
      },
      { count: 3 }
    );
  });

  it('should dispatch the `ichabod-change` and `change` events when the user commits a value', async () => {
    const el = await fixture<IchabodPasscode>(html`<ichabod-passcode label="Test"></ichabod-passcode>`);
    await expectEvent(
      el,
      ['ichabod-change', 'change'],
      async () => {
        el.focus();
        await sendKeys({ type: '123' });
        await el.updateComplete;
        el.blur();
      },
      { count: 1 }
    );
  });

  it('should dispatch the `ichabod-blur` and `ichabod-focus` events when entering and leaving the control', async () => {
    const el = await fixture<IchabodPasscode>(html`<ichabod-passcode label="Test"></ichabod-passcode>`);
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
