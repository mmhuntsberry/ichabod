/** Emitted when a mutation event occurs. */
export class IchabodMutationEvent extends Event {
  readonly detail?: IchabodMutationEventDetail;

  constructor(detail: IchabodMutationEventDetail) {
    super('ichabod-mutation', { bubbles: false, cancelable: false, composed: true });
    this.detail = detail;
  }
}

interface IchabodMutationEventDetail {
  record: MutationRecord;
}

declare global {
  interface HTMLElementEventMap {
    'ichabod-mutation': IchabodMutationEvent;
  }
}
