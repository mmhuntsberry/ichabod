/** Emitted immediately before a card is flipped. */
export class IchabodBeforeFlipEvent extends Event {
  constructor() {
    super('ichabod-before-flip', { bubbles: true, cancelable: true, composed: true });
  }
}

/** Emitted when one or more elements are selected. */
export class IchabodFlipEvent extends Event {
  constructor() {
    super('ichabod-flip', { bubbles: true, cancelable: false, composed: true });
  }
}

declare global {
  interface GlobalEventHandlersEventMap {
    'ichabod-before-flip': IchabodBeforeFlipEvent;
    'ichabod-flip': IchabodBeforeFlipEvent;
  }
}
