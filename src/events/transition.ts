/** Emitted when a custom transition finishes. */
export class IchabodTransitionEndEvent extends Event {
  constructor() {
    super('ichabod-transition-end', { bubbles: true, cancelable: false, composed: true });
  }
}

declare global {
  interface GlobalEventHandlersEventMap {
    'ichabod-transition-end': IchabodTransitionEndEvent;
  }
}
