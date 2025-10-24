import type { CSSResultGroup } from 'lit';
import { html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import hostStyles from '../../styles/host.styles.js';
import { IchabodElement } from '../../utilities/ichabod-element.js';
import styles from './callout.styles.js';

/**
 * <ichabod-callout>
 *
 * @summary Draws attention to important information, provides context, or prompts users to take action.
 * @documentation https://ichabodui.org/docs/components/callout
 * @status stable
 * @since 1.0
 *
 * @slot - Content to show in the callout.
 * @slot icon - An optional icon to show in the callout. Works well with `<ichabod-icon>` and `<svg>` elements.
 *
 * @csspart icon - The container the wraps the icon.
 * @csspart body - The container that wraps the callout's content.
 */
@customElement('ichabod-callout')
export class IchabodCallout extends IchabodElement {
  static observeSlots = true;
  static styles: CSSResultGroup = [hostStyles, styles];

  firstUpdated() {
    this.setAttribute('role', 'note');
  }

  /** The type of callout to render. */
  @property({ reflect: true }) variant: 'neutral' | 'primary' | 'constructive' | 'destructive' = 'neutral';

  render() {
    return html`
      ${this.whenSlotted(
        'icon',
        html`
          <div id="icon" part="icon">
            <slot name="icon"></slot>
          </div>
        `
      )}

      <div id="body" part="body">
        <slot></slot>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'ichabod-callout': IchabodCallout;
  }
}
