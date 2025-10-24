/** Emitted when a task has finished running. */
export class IchabodFinishedEvent extends Event {
  constructor() {
    super('ichabod-finished', { bubbles: true, cancelable: false, composed: true });
  }
}

/** Emitted when a timer has updated at a specific interval */
export class IchabodTickEvent extends Event {
  constructor() {
    super('ichabod-tick', { bubbles: true, cancelable: false, composed: true });
  }
}

declare global {
  interface GlobalEventHandlersEventMap {
    'ichabod-finished': IchabodFinishedEvent;
    'ichabod-tick': IchabodTickEvent;
  }
}
