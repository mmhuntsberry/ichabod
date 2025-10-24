/** Emitted when a resize occurs. */
export class IchabodResizeEvent extends Event {
  readonly detail?: IchabodResizeEventDetail;

  constructor(detail?: IchabodResizeEventDetail) {
    super('ichabod-resize', { bubbles: false, cancelable: false, composed: true });
    this.detail = detail;
  }
}

interface IchabodResizeEventDetail {
  entry?: ResizeObserverEntry;
}

declare global {
  interface GlobalEventHandlersEventMap {
    'ichabod-resize': IchabodResizeEvent;
  }
}
