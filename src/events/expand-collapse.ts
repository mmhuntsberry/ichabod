interface IchabodExpandCollapseEventDetails {
  /** The accordion item element being expanded or collapsed. */
  item: HTMLElement;
}

/** Emitted when an accordion item is about to expand. Calling `event.preventDefault` will prevent expansion. */
export class IchabodBeforeExpandEvent extends Event {
  readonly detail: IchabodExpandCollapseEventDetails;

  constructor(item: HTMLElement, options = { cancelable: true }) {
    super('ichabod-before-expand', { bubbles: true, cancelable: options.cancelable, composed: true });
    this.detail = { item };
  }
}

/** Emitted after an accordion item has expanded and applicable animations have completed. */
export class IchabodExpandEvent extends Event {
  readonly detail: IchabodExpandCollapseEventDetails;

  constructor(item: HTMLElement) {
    super('ichabod-expand', { bubbles: true, composed: true });
    this.detail = { item };
  }
}

/** Emitted when an accordion item is about to collapse. Calling `event.preventDefault` will prevent collapse. */
export class IchabodBeforeCollapseEvent extends Event {
  readonly detail: IchabodExpandCollapseEventDetails;

  constructor(item: HTMLElement, options = { cancelable: true }) {
    super('ichabod-before-collapse', { bubbles: true, cancelable: options.cancelable, composed: true });
    this.detail = { item };
  }
}

/** Emitted after an accordion item has collapsed and applicable animations have completed. */
export class IchabodCollapseEvent extends Event {
  readonly detail: IchabodExpandCollapseEventDetails;

  constructor(item: HTMLElement) {
    super('ichabod-collapse', { bubbles: true, composed: true });
    this.detail = { item };
  }
}

declare global {
  interface GlobalEventHandlersEventMap {
    'ichabod-before-expand': IchabodBeforeExpandEvent;
    'ichabod-expand': IchabodExpandEvent;
    'ichabod-before-collapse': IchabodBeforeCollapseEvent;
    'ichabod-collapse': IchabodCollapseEvent;
  }
}
