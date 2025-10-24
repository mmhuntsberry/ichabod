/** Emitted when one or more elements are selected. */
export class IchabodSelectEvent extends Event {
  readonly detail: IchabodSelectEventDetail;

  constructor(detail: IchabodSelectEventDetail) {
    super('ichabod-select', { bubbles: true, cancelable: true, composed: true });
    this.detail = detail;
  }
}

interface IchabodSelectEventDetail {
  /** An item or array of items that were selected. */
  item: Element | Element[];
}

declare global {
  interface GlobalEventHandlersEventMap {
    'ichabod-select': IchabodSelectEvent;
  }
}
