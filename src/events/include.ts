/** Emitted when loading has completed. */
export class IchabodIncludedEvent extends Event {
  readonly detail: IchabodIncludedEventDetail;

  constructor(detail: IchabodIncludedEventDetail) {
    super('ichabod-included', { bubbles: false, cancelable: false, composed: true });
    this.detail = detail;
  }
}

interface IchabodIncludedEventDetail {
  /** The HTTP status code returned from the request. */
  status: number;
}

/** Emitted when a network error occurs or when the request returns an HTTP status code outside of the 200 range. */
export class IchabodIncludeErrorEvent extends Event {
  readonly detail: IchabodIncludeErrorEventDetail;

  constructor(detail: IchabodIncludeErrorEventDetail) {
    super('ichabod-include-error', { bubbles: false, cancelable: false, composed: true });
    this.detail = detail;
  }
}

interface IchabodIncludeErrorEventDetail {
  /** The error received from the network request. */
  error: Error;
  /** The HTTP status code returned from the request. */
  status?: number;
}

declare global {
  interface GlobalEventHandlersEventMap {
    'ichabod-included': IchabodIncludedEvent;
    'ichabod-include-error': IchabodIncludeErrorEvent;
  }
}
