/** Emitted when an activation occurs. Canceling the event will prevent activation. */
export class IchabodBeforeActivateEvent extends Event {
  constructor() {
    super('ichabod-before-activate', { bubbles: false, cancelable: true, composed: true });
  }
}

/** Emitted immediately after an activation occurs. */
export class IchabodActivateEvent extends Event {
  constructor() {
    super('ichabod-activate', { bubbles: false, cancelable: false, composed: true });
  }
}

/** Emitted when a deactivation occurs. Canceling the event will prevent deactivation. */
export class IchabodBeforeDeactivateEvent extends Event {
  constructor() {
    super('ichabod-before-deactivate', { bubbles: false, cancelable: true, composed: true });
  }
}

/** Emitted immediately after an activation occurs. */
export class IchabodDeactivateEvent extends Event {
  constructor() {
    super('ichabod-deactivate', { bubbles: false, cancelable: false, composed: true });
  }
}

declare global {
  interface GlobalEventHandlersEventMap {
    'ichabod-before-activate': IchabodBeforeActivateEvent;
    'ichabod-activate': IchabodActivateEvent;
    'ichabod-before-deactivate': IchabodBeforeActivateEvent;
    'ichabod-deactivate': IchabodDeactivateEvent;
  }
}
