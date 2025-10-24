import { fixture, html } from '@open-wc/testing';
import { sendKeys } from '@web/test-runner-commands';
import { clickOnElement, expectEvent } from '../../utilities/testing.js';
import type { IchabodSlider } from './slider.js';

describe('<ichabod-slider>', () => {
  it('should dispatch the `ichabod-input` and `input` events when the user moves the slider', async () => {
    const el = await fixture<IchabodSlider>(html`<ichabod-slider label="Test"></ichabod-slider>`);
    await expectEvent(
      el,
      ['ichabod-input', 'input'],
      async () => {
        await clickOnElement(el.track, 'center');
        await clickOnElement(el.track, 'right');
        await clickOnElement(el.track, 'left');
      },
      { count: 3 }
    );
  });

  it('should dispatch the `ichabod-change` and `change` events when the user moves the slider', async () => {
    const el = await fixture<IchabodSlider>(html`<ichabod-slider label="Test"></ichabod-slider>`);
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

  it('should dispatch the `ichabod-blur` and `ichabod-focus` events when entering and leaving the control', async () => {
    const el = await fixture<IchabodSlider>(html`<ichabod-slider label="Test"></ichabod-slider>`);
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
