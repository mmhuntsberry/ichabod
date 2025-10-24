/** Emitted when loading has completed. */
export class IchabodLoadedEvent extends Event {
  constructor() {
    super('ichabod-loaded', { bubbles: false, cancelable: false, composed: true });
  }
}

/** Emitted when an error occurred during the loading operation. */
export class IchabodLoadErrorEvent extends Event {
  readonly detail: IchabodLoadErrorEventDetail;

  constructor(detail: IchabodLoadErrorEventDetail) {
    super('ichabod-load-error', { bubbles: false, cancelable: false, composed: true });
    this.detail = detail;
  }
}

interface IchabodLoadErrorEventDetail {
  /** The error that occurred while loading. */
  error: Error;
}

declare global {
  interface GlobalEventHandlersEventMap {
    'ichabod-loaded': IchabodLoadedEvent;
    'ichabod-load-error': IchabodLoadErrorEvent;
  }
}

/** Emitted when scrolling has reached the threshold and more items should be loaded. */
export class IchabodLoadMoreEvent extends Event {
  constructor() {
    super('ichabod-load-more', {
      bubbles: true,
      cancelable: false,
      composed: true
    });
  }
}
