import type { CSSResultGroup, PropertyValues } from 'lit';
import { html } from 'lit';
import { customElement, property, query } from 'lit/decorators.js';
import {
  IchabodBeforeCollapseEvent,
  IchabodBeforeExpandEvent,
  IchabodCollapseEvent,
  IchabodExpandEvent
} from '../../events/expand-collapse.js';
import hostStyles from '../../styles/host.styles.js';
import { IchabodElement } from '../../utilities/ichabod-element.js';
import '../accordion-item/accordion-item.js';
import type { IchabodAccordionItem } from '../accordion-item/accordion-item.js';
import styles from './accordion.styles.js';

/**
 * <ichabod-accordion>
 *
 * @summary A container for content that expands and collapses when selected.
 * @documentation https://ichabodui.org/docs/components/accordion
 * @status stable
 * @since 1.0
 *
 * @dependency ichabod-accordion-item
 *
 * @slot - One or more `<ichabod-accordion-item>` elements to place in the accordion.
 *
 * @event ichabod-before-expand - Emitted when an accordion item is instructed to expand but before it is shown. Calling
 *  `event.preventDefault()` will prevent the item from expanding. `event.detail.item` will contain the expanding item.
 * @event ichabod-expand - Emitted after an accordion item has been expanded. `event.detail.item` will contain the
 *  expanded item.
 * @event ichabod-before-collapse - Emitted when an accordion item is instructed to collapse but before it is hidden.
 *  Calling `event.preventDefault()` will prevent the item from collapsing. `event.detail.item` will contain the
 *  collapsing item.
 * @event ichabod-collapse - Emitted after an accordion item has been collapsed. `event.detail.item` will contain the
 *  collapsed item.
 *
 * @cssproperty [--duration=200ms] - The expand and collapse duration.
 * @cssproperty [--easing=ease] - The expand and collapse easing.
 * @cssproperty [--border-color=var(--ichabod-neutral-stroke-softer)] - The accordion's border color.
 * @cssproperty [--border-width=var(--ichabod-border-width)] - The accordion's border width.
 * @cssproperty [--border-style=var(--ichabod-border-style)] - The accordion's border style.
 * @cssproperty [--border-radius=var(--ichabod-border-radius-md)] - The border radius to apply to rounded edges.
 */
@customElement('ichabod-accordion')
export class IchabodAccordion extends IchabodElement {
  static styles: CSSResultGroup = [hostStyles, styles];

  @query('slot:not([name])') private defaultSlot: HTMLSlotElement;

  /** When set, selecting an accordion item will automatically collapse the others. */
  @property({ attribute: 'auto-collapse', type: Boolean }) autoCollapse = false;

  /** Determines the accordion's appearance. */
  @property({ reflect: true }) appearance: 'normal' | 'contained' | 'separated' | 'unstyled' = 'normal';

  /** Determines which side of the accordion item the expand/collapse icon shows. */
  @property({ attribute: 'icon-placement', reflect: true }) iconPlacement: 'start' | 'end' = 'end';

  connectedCallback() {
    super.connectedCallback();
    this.addEventListener('click', this.handleClick);
    this.addEventListener('keydown', this.handleKeyDown);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.removeEventListener('click', this.handleClick);
    this.removeEventListener('keydown', this.handleKeyDown);
  }

  updated(changedProperties: PropertyValues<this>) {
    if (changedProperties.has('appearance') || changedProperties.has('iconPlacement')) {
      this.syncItemProperties();
    }
  }

  /** Get accordion items from the default slot */
  private getItems(): IchabodAccordionItem[] {
    return this.defaultSlot
      .assignedElements()
      .filter(el => el.tagName.toLowerCase() === 'ichabod-accordion-item') as IchabodAccordionItem[];
  }

  /** Get enabled (non-disabled) accordion items */
  private getEnabledItems(): IchabodAccordionItem[] {
    return this.getItems().filter(item => !item.disabled);
  }

  /** Focus the next enabled accordion item */
  private focusNextItem(currentItem: IchabodAccordionItem) {
    const enabledItems = this.getEnabledItems();
    const currentIndex = enabledItems.indexOf(currentItem);
    if (currentIndex < enabledItems.length - 1) {
      enabledItems[currentIndex + 1].focus();
    }
  }

  /** Focus the previous enabled accordion item */
  private focusPreviousItem(currentItem: IchabodAccordionItem) {
    const enabledItems = this.getEnabledItems();
    const currentIndex = enabledItems.indexOf(currentItem);
    if (currentIndex > 0) {
      enabledItems[currentIndex - 1].focus();
    }
  }

  /** Focus the first enabled accordion item */
  private focusFirstItem() {
    const enabledItems = this.getEnabledItems();
    if (enabledItems.length > 0) {
      enabledItems[0].focus();
    }
  }

  /** Focus the last enabled accordion item */
  private focusLastItem() {
    const enabledItems = this.getEnabledItems();
    if (enabledItems.length > 0) {
      enabledItems[enabledItems.length - 1].focus();
    }
  }

  private handleClick = (event: MouseEvent) => {
    const path = event.composedPath();

    // Find the accordion item in the event path
    const item = path.find(
      el => el instanceof HTMLElement && el.localName === 'ichabod-accordion-item'
    ) as IchabodAccordionItem;

    if (item && !item.disabled) {
      const header = item.header;
      if (header && path.includes(header)) {
        this.handleItemToggle(item);
      }
    }
  };

  /** @internal Handles accordion item toggle requests */
  public async handleItemToggle(item: IchabodAccordionItem): Promise<boolean> {
    const targetExpanded = !item.expanded;

    if (targetExpanded) {
      // Expanding
      const beforeExpandEvent = new IchabodBeforeExpandEvent(item);
      this.dispatchEvent(beforeExpandEvent);

      if (beforeExpandEvent.defaultPrevented) {
        return false;
      }

      // If auto-collapse is enabled, collapse other items
      const itemsToCollapse: IchabodAccordionItem[] = [];
      if (this.autoCollapse) {
        const items = this.getItems();
        for (const otherItem of items) {
          if (otherItem !== item && otherItem.expanded) {
            const beforeCollapseEvent = new IchabodBeforeCollapseEvent(otherItem);
            this.dispatchEvent(beforeCollapseEvent);

            if (!beforeCollapseEvent.defaultPrevented) {
              otherItem.expanded = false;
              itemsToCollapse.push(otherItem);
            }
          }
        }
      }

      // Set expanded state and run all animations simultaneously
      item.expanded = true;

      // Create animation promises
      const animations: Promise<void>[] = [item.animateExpand()];
      for (const collapsingItem of itemsToCollapse) {
        animations.push(collapsingItem.animateCollapse());
      }

      // Wait for all animations to complete
      await Promise.allSettled(animations);

      // Dispatch events after all animations complete
      this.dispatchEvent(new IchabodExpandEvent(item));
      for (const collapsedItem of itemsToCollapse) {
        this.dispatchEvent(new IchabodCollapseEvent(collapsedItem));
      }

      return true;
    } else {
      // Collapsing
      const beforeCollapseEvent = new IchabodBeforeCollapseEvent(item);
      this.dispatchEvent(beforeCollapseEvent);

      if (beforeCollapseEvent.defaultPrevented) {
        return false;
      }

      item.expanded = false;
      await item.animateCollapse();
      this.dispatchEvent(new IchabodCollapseEvent(item));
      return true;
    }
  }

  private handleKeyDown = (event: KeyboardEvent) => {
    const path = event.composedPath();
    const target = path[0] as HTMLElement;

    if (target.getAttribute('part') === 'header') {
      const shadowRoot = target.getRootNode() as ShadowRoot;
      const item = shadowRoot.host as IchabodAccordionItem;
      if (item && !item.disabled) {
        switch (event.key) {
          case 'Enter':
          case ' ':
            event.preventDefault();
            this.handleItemToggle(item);
            break;
          case 'ArrowUp':
            event.preventDefault();
            this.focusPreviousItem(item);
            break;
          case 'ArrowDown':
            event.preventDefault();
            this.focusNextItem(item);
            break;
          case 'Home':
            event.preventDefault();
            this.focusFirstItem();
            break;
          case 'End':
            event.preventDefault();
            this.focusLastItem();
            break;
        }
      }
    }
  };

  private handleSlotChange() {
    this.syncItemProperties();
  }

  /** Sync appearance and iconPlacement to accordion items */
  private syncItemProperties() {
    const items = this.getItems();

    items.forEach((item, index) => {
      item.appearance = this.appearance;
      item.iconPlacement = this.iconPlacement;

      // Use toggleAttribute to conditionally set position attributes
      const isFirst = index === 0;
      const isLast = index === items.length - 1;
      const isMiddle = items.length > 2 && !isFirst && !isLast;

      item.toggleAttribute('data-accordion-item-first', isFirst);
      item.toggleAttribute('data-accordion-item-middle', isMiddle);
      item.toggleAttribute('data-accordion-item-last', isLast);
    });
  }

  render() {
    return html`<slot @slotchange=${this.handleSlotChange}></slot>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'ichabod-accordion': IchabodAccordion;
  }
}
