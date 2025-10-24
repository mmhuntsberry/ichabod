/** Emitted when the content of the target node has mutated. */
export class IchabodContentChangedEvent extends Event {
  readonly detail: IchabodContentChangedEventDetail;

  constructor(detail: IchabodContentChangedEventDetail) {
    super('ichabod-content-changed', { bubbles: true, cancelable: false, composed: true });
    this.detail = detail;
  }
}

interface IchabodContentChangedEventDetail {
  mutations: MutationRecord[];
}

declare global {
  interface GlobalEventHandlersEventMap {
    'ichabod-content-changed': IchabodContentChangedEvent;
  }
}
