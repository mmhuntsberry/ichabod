// veil.ts
import type { CSSResultGroup, PropertyValues } from 'lit';
import { html } from 'lit';
import { customElement, property, query } from 'lit/decorators.js';
import {
  IchabodActivateEvent,
  IchabodBeforeActivateEvent,
  IchabodBeforeDeactivateEvent,
  IchabodDeactivateEvent
} from '../../events/activate.js';
import hostStyles from '../../styles/host.styles.js';
import { animateWithClass } from '../../utilities/animate.js';
import { Localize } from '../../utilities/localize.js';
import { IchabodElement } from '../../utilities/ichabod-element.js';
import { lockScrolling, unlockScrolling } from '../../utilities/scroll.js';
import '../spinner/spinner.js';
import styles from './veil.styles.js';

/**
 * <ichabod-veil>
 *
 * @summary Covers elements visually and disables interaction during important states such as submitting or loading.
 * @documentation https://ichabodui.org/docs/components/veil
 * @status stable
 * @since 1.0
 *
 * @dependency ichabod-spinner
 *
 * @slot - The content to be covered when the veil state is active.
 * @slot front - Content to show in front of the veil, such as a custom loading indicator or message.
 *
 * @event ichabod-before-activate - Emitted when the veil will activate. Calling `event.preventDefault()` will prevent
 *  the activation from occurring.
 * @event ichabod-activate - Emitted immediately after the veil is activated.
 * @event ichabod-before-deactivate - Emitted when the veil will deactivate. Calling `event.preventDefault()` will
 *  prevent the deactivation from occurring.
 * @event ichabod-deactivate - Emitted immediately after the veil is deactivated.
 *
 * @cssproperty [--blur=3px] - The amount of blur to apply to the veil when active.
 * @cssproperty [--show-duration=300] - The duration of the show/hide animation.
 *
 * @cssstate active - Applied when the veil is active.
 */
@customElement('ichabod-veil')
export class IchabodVeil extends IchabodElement {
  static styles: CSSResultGroup = [hostStyles, styles];

  private isFirstUpdate = true;
  private localize = new Localize(this);

  @query('#front') front: HTMLDivElement;
  @query('dialog') dialog: HTMLDialogElement;

  /** The label for screen readers when veil is active. */
  @property({ type: String, attribute: 'label' }) label = '';

  /** Description of the property. */
  @property({ type: Boolean, reflect: true }) active = false;

  /** Set to true to show the veil over the entire viewport instead of the content inside of it. */
  @property({ type: Boolean, reflect: true }) fullscreen = false;

  firstUpdated() {
    // Prevent the veil from animating when active initially
    requestAnimationFrame(() => (this.isFirstUpdate = false));
  }

  updated(changedProperties: PropertyValues<this>) {
    // Activate or deactivate the veil
    if (changedProperties.has('active')) {
      if (this.active) {
        this.activate();
      } else if (!this.active) {
        this.deactivate();
      }
    }

    // Toggle fullscreen
    if (changedProperties.has('fullscreen')) {
      if (!this.active) return;

      if (this.fullscreen) {
        lockScrolling(this);
        this.dialog.showModal();
      } else {
        unlockScrolling(this);
        this.dialog?.close();
      }
    }
  }

  /** Activates the veil. */
  private async activate() {
    const beforeActivateEvent = new IchabodBeforeActivateEvent();

    this.dispatchEvent(beforeActivateEvent);
    if (beforeActivateEvent.defaultPrevented) {
      this.active = false;
      return;
    }

    this.customStates.set('active', true);
    document.addEventListener('keydown', this.handleDocumentKeyDown);

    if (this.fullscreen) {
      lockScrolling(this);
      this.dialog.showModal();
    }

    if (!this.isFirstUpdate) {
      await animateWithClass(this.front, 'show');
    }

    this.dispatchEvent(new IchabodActivateEvent());
  }

  /** Deactivates the veil. */
  private async deactivate() {
    const beforeDeactivateEvent = new IchabodBeforeDeactivateEvent();

    this.dispatchEvent(beforeDeactivateEvent);
    if (beforeDeactivateEvent.defaultPrevented) {
      this.active = true;
      return;
    }

    await animateWithClass(this.front, 'hide');

    this.customStates.set('active', false);
    document.removeEventListener('keydown', this.handleDocumentKeyDown);

    unlockScrolling(this);
    this.dialog?.close();

    this.dispatchEvent(new IchabodDeactivateEvent());
  }

  private handleDialogCancel(event: Event) {
    // Prevents the escape key from closing the dialog
    event.preventDefault();
  }

  private handleDocumentKeyDown = (event: KeyboardEvent) => {
    // Prevent escape from closing the dialog
    if (event.key === 'Escape' && this.fullscreen) {
      event.preventDefault();
    }
  };

  render() {
    const label = this.label || this.localize.term('loading');
    return html`
      ${this.fullscreen
        ? // fullscreen view
          html`
            <dialog id="front" @cancel=${this.handleDialogCancel}>
              <slot name="front">
                <ichabod-spinner label=${label}></ichabod-spinner>
              </slot>
            </dialog>
          `
        : // contained view
          html`
            <div id="front" role="status" aria-live="polite" aria-label=${label}>
              <slot name="front">
                <ichabod-spinner></ichabod-spinner>
              </slot>
            </div>

            <slot ?inert=${this.active}></slot>
          `}
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'ichabod-veil': IchabodVeil;
  }
}
