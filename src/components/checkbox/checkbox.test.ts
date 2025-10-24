import { fixture, html } from '@open-wc/testing';
import { clickOnElement, expectEvent } from '../../utilities/testing.js';
import type { IchabodCheckbox } from './checkbox.js';

describe('<ichabod-checkbox>', () => {
  it('should dispatch the `ichabod-input` and `input` events when the checkbox is toggled', async () => {
    const el = await fixture<IchabodCheckbox>(html`<ichabod-checkbox label="Test"></ichabod-checkbox>`);
    await expectEvent(el, ['input', 'ichabod-input'], () => clickOnElement(el));
  });

  it('should dispatch the `ichabod-change` and `change` events when the checkbox is toggled', async () => {
    const el = await fixture<IchabodCheckbox>(html`<ichabod-checkbox label="Test"></ichabod-checkbox>`);
    await expectEvent(el, ['change', 'ichabod-change'], () => clickOnElement(el));
  });

  it('should dispatch the `ichabod-blur` and `ichabod-focus` events when entering and leaving the control', async () => {
    const el = await fixture<IchabodCheckbox>(html`<ichabod-checkbox label="Test"></ichabod-checkbox>`);
    await expectEvent(el, ['ichabod-focus', 'ichabod-blur'], () => {
      el.focus();
      el.blur();
    });
  });
});
