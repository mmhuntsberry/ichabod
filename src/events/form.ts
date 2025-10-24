/** Emitted when the element loses focus. */
export class IchabodBlurEvent extends Event {
  constructor() {
    super('ichabod-blur', { bubbles: false, cancelable: false, composed: true });
  }
}

/** Emitted when the element's value changes. */
export class IchabodChangeEvent extends Event {
  constructor() {
    super('ichabod-change', { bubbles: true, cancelable: false, composed: true });
  }
}

/** Emitted when the element receives focus. */
export class IchabodFocusEvent extends Event {
  constructor() {
    super('ichabod-focus', { bubbles: false, cancelable: false, composed: true });
  }
}

/** Emitted when the element receives input. */
export class IchabodInputEvent extends Event {
  constructor() {
    super('ichabod-input', { bubbles: true, cancelable: false, composed: true });
  }
}

/** Emitted when a fixed-length input is completely filled out. */
export class IchabodInputCompleteEvent extends Event {
  constructor() {
    super('ichabod-input-complete', { bubbles: true, cancelable: false, composed: true });
  }
}

declare global {
  interface GlobalEventHandlersEventMap {
    'ichabod-blur': IchabodBlurEvent;
    'ichabod-change': IchabodChangeEvent;
    'ichabod-focus': IchabodFocusEvent;
    'ichabod-input': IchabodInputEvent;
  }
}
