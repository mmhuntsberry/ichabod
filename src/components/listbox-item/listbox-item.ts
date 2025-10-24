import type { CSSResultGroup, PropertyValues } from 'lit';
import { html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import hostStyles from '../../styles/host.styles.js';
import { IchabodElement } from '../../utilities/ichabod-element.js';
import '../icon/icon.js';
import styles from './listbox-item.styles.js';

/**
 * <ichabod-listbox-item>
 *
 * @summary Represents individual choices within a listbox.
 * @documentation https://ichabodui.org/docs/components/listbox-item
 * @status stable
 * @since 1.0
 *
 * @dependency ichabod-icon
 *
 * @slot - The listbox item's label. For plain-text labels, you can use the `label` attribute instead.
 *
 * @cssstate selected - Applied when the listbox item is selected.
 * @cssstate disabled - Applied when the listbox item is disabled.
 * @cssstate controller-disabled - Applied when the listbox controller is disabled.
 * @cssstate controller-focused - Applied when the listbox controller focused.
 * @cssstate controller-readonly - Applied when the listbox controller is readonly.
 */
@customElement('ichabod-listbox-item')
export class IchabodListboxItem extends IchabodElement {
  static styles: CSSResultGroup = [hostStyles, styles];

  /**
   * The listbox item's label. If you need to provide HTML in the label, use the `label` slot instead.
   */
  @property() label: string;

  /**
   * The listbox item's description. If you need to provide HTML in the description, use the `description` slot instead.
   */
  @property() description: string;

  /** The listbox item's value. */
  @property() value = '';

  /** The listbox item's selected state. */
  @property({ type: Boolean }) selected = false;

  /** Disables the listbox item. */
  @property({ type: Boolean, reflect: true }) disabled = false;

  firstUpdated() {
    this.setAttribute('role', 'option');
  }

  updated(changedProperties: PropertyValues<this>) {
    // Handle selected
    if (changedProperties.has('selected')) {
      this.setAttribute('aria-selected', this.selected ? 'true' : 'false');
      this.customStates.set('selected', this.selected);
    }

    // Handle disabled
    if (changedProperties.has('disabled')) {
      this.setAttribute('aria-disabled', this.disabled ? 'true' : 'false');
      this.customStates.set('disabled', this.disabled);

      // Tell the controller to reset the roving tab index if a selected listbox becomes disabled
      if (this.selected && this.disabled) {
        this.closest('ichabod-listbox')?.resetRovingTabIndex();
      }
    }
  }

  render() {
    return html`<slot></slot>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'ichabod-listbox-item': IchabodListboxItem;
  }
}
