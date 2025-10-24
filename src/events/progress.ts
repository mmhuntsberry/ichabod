/** Emitted when an action has progressed. */
export class IchabodProgressEvent extends Event {
  readonly detail: IchabodProgressDetail;

  constructor(detail: IchabodProgressDetail) {
    super('ichabod-progress', { bubbles: false, cancelable: false, composed: true });
    this.detail = detail;
  }
}

interface IchabodProgressDetail {
  /* The percentage of completion from 0 to 1. */
  percent: number;
}

declare global {
  interface GlobalEventHandlersEventMap {
    'ichabod-progress': IchabodProgressEvent;
  }
}
