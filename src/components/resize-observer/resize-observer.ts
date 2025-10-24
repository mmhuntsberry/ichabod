import type { CSSResultGroup, PropertyValues } from 'lit';
import { html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { IchabodResizeEvent } from '../../events/resize.js';
import hostStyles from '../../styles/host.styles.js';
import { IchabodElement } from '../../utilities/ichabod-element.js';
import styles from './resize-observer.styles.js';

/**
 * <ichabod-resize-observer>
 *
 * @summary Watches child elements and dispatches an event when they resize.
 * @documentation https://ichabodui.org/docs/components/resize
 * @status stable
 * @since 1.0
 *
 * @slot - The elements to observe. All direct children of the host element are observed, but not nested elements.
 *
 * @event ichabod-resize - Emitted when a slotted element is resized. Like `ResizeObserver`, this event is also dispatched
 *  when each element is first observed. The `event.detail.entry` property contains a
 *  [`ResizeObserverEntry`](https://developer.mozilla.org/en-US/docs/Web/API/ResizeObserverEntry) with information about
 *  the element's dimensions.
 */
@customElement('ichabod-resize-observer')
export class IchabodResizeObserver extends IchabodElement {
  static styles: CSSResultGroup = [hostStyles, styles];

  private hasInitialized = false;
  private resizeObserver: ResizeObserver | null = null;

  /** Disables the resize observer. */
  @property({ type: Boolean, reflect: true }) disabled = false;

  /** Sets which box model the observer will observe changes to. */
  @property() box: 'content-box' | 'border-box' | 'device-pixel-content-box' = 'content-box';

  connectedCallback() {
    super.connectedCallback();
    this.startObserver();

    // Add an init flag to prevent the observers from mounting multiple times on first load
    requestAnimationFrame(() => {
      this.hasInitialized = true;
    });
  }

  /** Component lifecycle method that runs when the element disconnects from the DOM */
  disconnectedCallback() {
    this.stopObserver();
    super.disconnectedCallback();
  }

  /** Component lifecycle method that runs when properties change */
  updated(changedProperties: PropertyValues<this>) {
    super.updated(changedProperties);

    // Toggle the disabled state
    if (changedProperties.has('disabled') && this.hasInitialized) {
      if (this.disabled) {
        this.stopObserver();
      } else if (!this.resizeObserver) {
        this.startObserver();
      }
    }

    // Handle box changes
    if (changedProperties.has('box') && this.hasInitialized) {
      this.startObserver();
    }
  }

  private handleSlotChange() {
    if (this.hasInitialized) {
      this.startObserver();
    }
  }

  /** Starts or restarts the resize observer. */
  private startObserver() {
    this.stopObserver();

    // Don't set up new observer if disabled
    if (this.disabled) return;

    // Create a single observer for all children
    this.resizeObserver = new ResizeObserver(entries => {
      entries.forEach(entry => {
        const resizeEvent = new IchabodResizeEvent({ entry });
        this.dispatchEvent(resizeEvent);
      });
    });

    // Observe direct children
    [...this.children].forEach(child => {
      this.resizeObserver?.observe(child, { box: this.box });
    });
  }

  /** Stops the resize observer. */
  private stopObserver() {
    this.resizeObserver?.disconnect();
    this.resizeObserver = null;
  }

  render() {
    return html`<slot @slotchange=${this.handleSlotChange}></slot>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'ichabod-resize-observer': IchabodResizeObserver;
  }
}
