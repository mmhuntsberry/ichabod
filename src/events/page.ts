/**
 * Emitted when the page is going to change, e.g. in a pagination component. Calling `event.preventDefault` will prevent
 * the page from changing.
 */
export class IchabodBeforePageChangeEvent extends Event {
  readonly detail: IchabodBeforePageChangeEventDetail;

  constructor(detail: IchabodBeforePageChangeEventDetail) {
    super('ichabod-before-page-change', { bubbles: false, cancelable: true, composed: true });
    this.detail = detail;
  }
}

interface IchabodBeforePageChangeEventDetail {
  currentPage: number;
  requestedPage: number;
}

/** Emitted after the page has changed. */
export class IchabodPageChangeEvent extends Event {
  constructor() {
    super('ichabod-page-change', { bubbles: false, cancelable: false, composed: true });
  }
}

declare global {
  interface GlobalEventHandlersEventMap {
    'ichabod-before-page-change': IchabodBeforePageChangeEvent;
    'ichabod-page-change': IchabodPageChangeEvent;
  }
}
