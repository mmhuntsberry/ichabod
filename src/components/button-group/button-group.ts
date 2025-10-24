import type { CSSResultGroup, PropertyValues } from 'lit';
import { html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import hostStyles from '../../styles/host.styles.js';
import { IchabodElement } from '../../utilities/ichabod-element.js';
import type { IchabodButton } from '../button/button.js';
import styles from './button-group.styles.js';

/**
 * <ichabod-button-group>
 *
 * @summary Displays related buttons in a stylized group.
 * @documentation https://ichabodui.org/docs/components/button-group
 * @status stable
 * @since 1.0
 *
 * @slot - One or more `<ichabod-button>` elements to place in the button group.
 */
@customElement('ichabod-button-group')
export class IchabodButtonGroup extends IchabodElement {
  static styles: CSSResultGroup = [hostStyles, styles];

  /**
   * An accessible label for the tab list. This won't be visible, but it will be read to assistive devices so it's
   * usually a good idea to include one.
   */
  @property() label = '';

  /** The button group's orientation. */
  @property({ reflect: true }) orientation: 'horizontal' | 'vertical' = 'horizontal';

  firstUpdated() {
    this.setAttribute('role', 'group');
  }

  updated(changedProperties: PropertyValues<this>) {
    if (changedProperties.has('label')) {
      if (this.label) {
        this.setAttribute('aria-label', this.label);
      } else {
        this.removeAttribute('aria-label');
      }
      this.updateClassNames();
    }

    if (changedProperties.has('orientation')) {
      this.setAttribute('aria-orientation', this.orientation);
      this.updateClassNames();
    }
  }

  /** Gets an array of buttons slotted into the button group. Includes slotted buttons, such as dropdown triggers. */
  private getButtons() {
    return [...this.querySelectorAll<IchabodButton>('ichabod-button')];
  }

  /** Updates slotted button class names so they get the correct button styles. */
  private updateClassNames() {
    const buttons = this.getButtons();

    buttons.forEach((button, index) => {
      // Set orientational attributes
      button.toggleAttribute('data-button-group-horizontal', this.orientation === 'horizontal');
      button.toggleAttribute('data-button-group-vertical', this.orientation === 'vertical');

      // Set positional attributes
      button.toggleAttribute('data-button-group-first', index === 0);
      button.toggleAttribute('data-button-group-middle', index > 0 && index < buttons.length - 1);
      button.toggleAttribute('data-button-group-last', index === buttons.length - 1);
    });
  }

  render() {
    return html`<slot @slotchange=${this.updateClassNames}></slot>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'ichabod-button-group': IchabodButtonGroup;
  }
}
