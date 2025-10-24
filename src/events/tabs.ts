import type { IchabodTabPanel } from '../components/tab-panel/tab-panel.js';
import type { IchabodTab } from '../components/tab/tab.js';

/**
 * Emitted after a tab is shown. The event will include a `detail` object with `tab` and `panel`properties that
 * reference the respective tab and panel elements.
 */
export class IchabodTabShownEvent extends Event {
  readonly detail: IchabodTabShownEventDetail;

  constructor(detail: IchabodTabShownEventDetail) {
    super('ichabod-tab-shown', { bubbles: true, cancelable: false, composed: true });
    this.detail = detail;
  }
}

interface IchabodTabShownEventDetail {
  tab: IchabodTab;
  panel: IchabodTabPanel;
}

/**
 * Emitted after a tab is hidden. The event will include a `detail` object with `tab` and `panel` properties that
 * reference the respective tab and panel elements.
 */
export class IchabodTabHiddenEvent extends Event {
  readonly detail: IchabodTabHiddenEventDetail;
  constructor(detail: IchabodTabHiddenEventDetail) {
    super('ichabod-tab-hidden', { bubbles: true, cancelable: false, composed: true });
    this.detail = detail;
  }
}

interface IchabodTabHiddenEventDetail {
  tab: IchabodTab;
  panel: IchabodTabPanel;
}

declare global {
  interface GlobalEventHandlersEventMap {
    'ichabod-tab-shown': IchabodTabShownEvent;
    'ichabod-tab-hidden': IchabodTabHiddenEvent;
  }
}
