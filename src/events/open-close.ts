/** Emitted when the element is opened. Calling `event.preventDefault` will prevent the element from opening. */
export class IchabodBeforeOpenEvent extends Event {
  constructor(options = { cancelable: true }) {
    super('ichabod-before-open', { bubbles: true, cancelable: options.cancelable, composed: true });
  }
}

/** Emitted after the element is opened and applicable animations have completed. */
export class IchabodOpenEvent extends Event {
  constructor() {
    super('ichabod-open', { bubbles: true, cancelable: false, composed: true });
  }
}

/**
 * Emitted when the element is told to dismiss. Calling `event.preventDefault` will prevent the element from closing.
 * You can inspect `event.detail.source` to see which element triggered dismissal.
 */
export class IchabodBeforeCloseEvent extends Event {
  readonly detail: IchabodBeforeCloseEventDetails;

  constructor(detail: IchabodBeforeCloseEventDetails, options = { cancelable: true }) {
    super('ichabod-before-close', { bubbles: true, cancelable: options.cancelable, composed: true });
    this.detail = detail;
  }
}

interface IchabodBeforeCloseEventDetails {
  /** The element that triggered the close action, if available. */
  source: Element | null;
}

/** Emitted after the element is closed and applicable animations have completed. */
export class IchabodCloseEvent extends Event {
  constructor() {
    super('ichabod-close', { bubbles: true, cancelable: false, composed: true });
  }
}

declare global {
  interface GlobalEventHandlersEventMap {
    'ichabod-before-open': IchabodBeforeOpenEvent;
    'ichabod-open': IchabodOpenEvent;
    'ichabod-before-close': IchabodBeforeCloseEvent;
    'ichabod-close': IchabodCloseEvent;
  }
}
