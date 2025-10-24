import type { CSSResultGroup } from 'lit';
import { html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import hostStyles from '../../styles/host.styles.js';
import { IchabodElement } from '../../utilities/ichabod-element.js';
import styles from './badge.styles.js';

/**
 * <ichabod-badge>
 *
 * @summary Displays useful information or notifications such as a new feature or an unread message count.
 * @documentation https://ichabodui.org/docs/components/badge
 * @status stable
 * @since 1.0
 *
 * @slot - The badge's content.
 *
 * @cssproperty [--attention-duration=1.5s] - The speed at which the attention animation will run.
 * @cssproperty [--attention-easing=ease] - The easing to use for the attention animation.
 */
@customElement('ichabod-badge')
export class IchabodBadge extends IchabodElement {
  static styles: CSSResultGroup = [hostStyles, styles];

  /** The type of badge to draw. */
  @property({ reflect: true }) variant: 'neutral' | 'primary' | 'constructive' | 'destructive' = 'neutral';

  /** Determines the badges's appearance. */
  @property({ reflect: true }) appearance: 'normal' | 'outline' = 'normal';

  /** Draws attention to the badge using an animation. */
  @property({ reflect: true }) attention: 'tap' | 'shake' | 'sparkle';

  render() {
    return html`<slot></slot>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'ichabod-badge': IchabodBadge;
  }
}
