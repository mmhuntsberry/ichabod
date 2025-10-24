/** Emitted when an animation such as typing or ticking completes. */
export class IchabodAnimationComplete extends Event {
  constructor() {
    super('ichabod-animation-complete', { bubbles: true, cancelable: false, composed: true });
  }
}

declare global {
  interface GlobalEventHandlersEventMap {
    'ichabod-animation-complete': IchabodAnimationComplete;
  }
}
