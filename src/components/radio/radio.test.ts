import { expect, fixture, html } from '@open-wc/testing';
import { clickOnElement, expectEvent } from '../../utilities/testing.js';
import type { IchabodRadio } from './radio.js';

describe('<ichabod-radio>', () => {
  it('should dispatch the `ichabod-input`, `input`, `ichabod-change`, and `change` events when the user selects a radio item', async () => {
    const el = await fixture<IchabodRadio>(html`
      <ichabod-radio label="Test">
        <ichabod-radio-item value="a">A</ichabod-radio-item>
        <ichabod-radio-item value="b">B</ichabod-radio-item>
        <ichabod-radio-item value="c">C</ichabod-radio-item>
      </ichabod-radio>
    `);
    const item1 = el.querySelector(':nth-child(1)')!;
    const item2 = el.querySelector(':nth-child(2)')!;
    const item3 = el.querySelector(':nth-child(3)')!;

    await expectEvent(
      el,
      ['ichabod-input', 'input', 'ichabod-change', 'change'],
      async () => {
        await clickOnElement(item1);
        await el.updateComplete;
        await clickOnElement(item2);
        await el.updateComplete;
        await clickOnElement(item3);
        await el.updateComplete;
      },
      { count: 3 }
    );

    expect(customElements.get(el.localName)).to.not.be.undefined;
  });
});
