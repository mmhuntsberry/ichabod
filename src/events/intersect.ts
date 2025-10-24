/** Emitted when an element's intersection state changes. */
export class IchabodIntersectEvent extends Event {
  readonly detail?: IchabodIntersectEventDetail;

  constructor(detail?: IchabodIntersectEventDetail) {
    super('ichabod-intersect', { bubbles: false, cancelable: false, composed: true });
    this.detail = detail;
  }
}

interface IchabodIntersectEventDetail {
  entry?: IntersectionObserverEntry;
}

declare global {
  interface GlobalEventHandlersEventMap {
    'ichabod-intersect': IchabodIntersectEvent;
  }
}
