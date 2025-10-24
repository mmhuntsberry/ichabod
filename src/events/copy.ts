/** Emitted when copying has completed. */
export class IchabodCopyEvent extends Event {
  readonly detail: IchabodCopyEventDetail;

  constructor(detail: IchabodCopyEventDetail) {
    super('ichabod-copy', { bubbles: false, cancelable: false, composed: true });
    this.detail = detail;
  }
}

interface IchabodCopyEventDetail {
  data: string | ClipboardItem[];
}

/** Emitted when an error occurred during the copying operation. */
export class IchabodCopyErrorEvent extends Event {
  readonly detail: IchabodCopyErrorEventDetail;

  constructor(detail: IchabodCopyErrorEventDetail) {
    super('ichabod-copy-error', { bubbles: false, cancelable: false, composed: true });
    this.detail = detail;
  }
}

interface IchabodCopyErrorEventDetail {
  /** The error that occurred while copying. */
  error: Error;
}

declare global {
  interface GlobalEventHandlersEventMap {
    'ichabod-copy': IchabodCopyEvent;
    'ichabod-copy-error': IchabodCopyErrorEvent;
  }
}
