/**
 * Event emitted when an item changes, e.g. a carousel item.
 */
export class IchabodItemChangeEvent extends Event {
  readonly detail: IchabodItemChangeEventDetail;

  constructor(detail: IchabodItemChangeEventDetail) {
    super('ichabod-item-change', {
      bubbles: true,
      composed: true
    });
    this.detail = detail;
  }
}

interface IchabodItemChangeEventDetail {
  /** The index of the item that changed. */
  index?: number;
}

declare global {
  interface HTMLElementEventMap {
    'ichabod-item-change': IchabodItemChangeEvent;
  }
}
