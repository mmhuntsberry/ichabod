import { fixture, html } from '@open-wc/testing';
import { sendKeys } from '@web/test-runner-commands';
import { clickOnElement, expectEvent } from '../../utilities/testing.js';
import type { IchabodRating } from './rating.js';

describe('<ichabod-rating>', () => {
  it('should dispatch the `ichabod-input` and `input` events when the user moves the rating', async () => {
    const el = await fixture<IchabodRating>(html`<ichabod-rating label="Test"></ichabod-rating>`);
    await expectEvent(
      el,
      ['ichabod-input', 'input'],
      async () => {
        await clickOnElement(el.rating, 'center');
        await clickOnElement(el.rating, 'right');
        await clickOnElement(el.rating, 'left');
      },
      { count: 3 }
    );
  });

  it('should dispatch the `ichabod-change` and `change` events when the user moves the rating', async () => {
    const el = await fixture<IchabodRating>(html`<ichabod-rating label="Test"></ichabod-rating>`);
    await expectEvent(
      el,
      ['ichabod-change', 'change'],
      async () => {
        el.focus();
        await sendKeys({ press: 'ArrowUp' });
        await sendKeys({ press: 'ArrowUp' });
        await sendKeys({ press: 'ArrowUp' });
        el.blur();
      },
      { count: 3 }
    );
  });

  it('should dispatch the `ichabod-focus` and `ichabod-blur` events when entering and leaving the control', async () => {
    const el = await fixture<IchabodRating>(html`<ichabod-rating label="Test"></ichabod-rating>`);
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
