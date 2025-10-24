import { fixture, html } from '@open-wc/testing';
import { sendKeys } from '@web/test-runner-commands';
import { expectEvent } from '../../utilities/testing.js';
import type { IchabodTextField } from './text-field.js';

describe('<ichabod-text-field>', () => {
  it('should dispatch the `ichabod-input` and `input` events when the user enters a value', async () => {
    const el = await fixture<IchabodTextField>(html`<ichabod-text-field label="Test"></ichabod-text-field>`);
    await expectEvent(
      el,
      ['ichabod-input', 'input'],
      async () => {
        el.focus();
        await sendKeys({ type: 'qui' });
        await el.updateComplete;
      },
      { count: 3 }
    );
  });

  it('should dispatch the `ichabod-change` and `change` events when the user commits a value', async () => {
    const el = await fixture<IchabodTextField>(html`<ichabod-text-field label="Test"></ichabod-text-field>`);
    await expectEvent(
      el,
      ['ichabod-change', 'change'],
      async () => {
        el.focus();
        await sendKeys({ type: 'qui' });
        await el.updateComplete;
        el.blur();
      },
      { count: 1 }
    );
  });

  it('should dispatch the `ichabod-blur`, `blur`, `ichabod-focus`, and `focus` events when entering and leaving the control', async () => {
    const el = await fixture<IchabodTextField>(html`<ichabod-text-field label="Test"></ichabod-text-field>`);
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
