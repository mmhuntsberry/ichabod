import type { CSSResultGroup, PropertyValues } from 'lit';
import { html } from 'lit';
import { customElement, property, query } from 'lit/decorators.js';
import { IchabodTabHiddenEvent, IchabodTabShownEvent } from '../../events/tabs.js';
import hostStyles from '../../styles/host.styles.js';
import { Localize } from '../../utilities/localize.js';
import { createId } from '../../utilities/math.js';
import { IchabodElement } from '../../utilities/ichabod-element.js';
import '../scroller/scroller.js';
import '../tab-panel/tab-panel.js';
import type { IchabodTabPanel } from '../tab-panel/tab-panel.js';
import '../tab/tab.js';
import type { IchabodTab } from '../tab/tab.js';
import styles from './tab-list.styles.js';

interface GetTabsOptions {
  includeDisabled: boolean;
}

/**
 * <ichabod-tab-list>
 *
 * @summary Allows users to switch between different sections of content without leaving the page, providing a clean and
 *  organized interface.
 * @documentation https://ichabodui.org/docs/components/tab-list
 * @status stable
 * @since 1.0
 *
 * @dependency ichabod-scroller
 * @dependency ichabod-tab
 * @dependency ichabod-tab-panel
 *
 * @slot - One or more `<ichabod-tab-panel>` elements, each with a `name` attribute unique to the tab list.
 * @slot tab - One or more `<ichabod-tab>` elements, each with a `panel` attribute linked to the `name` of a tab panel.
 *  Note that tabs will automatically apply this slot to themselves, so you can safely omit `slot="tab"` in your markup.
 *  Also useful for adding close buttons to tabs.
 *
 * @event ichabod-tab-shown - Emitted after a tab is shown. The event will include a `detail` object with `tab` and
 *  `panel`properties that reference the respective tab and panel elements.
 * @event ichabod-tab-hidden - Emitted after a tab is hidden. The event will include a `detail` object with `tab` and
 *  `panel` properties that reference the respective tab and panel elements.
 *
 * @csspart tabs - The container that holds all of the tabs, a `<ichabod-scroller>` element.
 * @csspart tabs-content - The scroller's `content` part.
 * @csspart panels - The container that holds all of the tab panels.
 */
@customElement('ichabod-tab-list')
export class IchabodTabList extends IchabodElement {
  static styles: CSSResultGroup = [hostStyles, styles];

  private localize = new Localize(this);

  @query('#tabs > slot') private tabSlot: HTMLSlotElement;
  @query('#panels > slot') private panelSlot: HTMLSlotElement;

  /**
   * An accessible label for the tab list. This won't be visible, but it will be read to assistive devices so you should
   * always include one.
   */
  @property() label: string;

  /** The name of the tab panel that's currently active. */
  @property({ reflect: true }) tab: string;

  /** The placement of tab controls. */
  @property({ reflect: true }) placement: 'top' | 'bottom' | 'start' | 'end' = 'top';

  updated(changedProperties: PropertyValues<this>) {
    // Set the label
    if (changedProperties.has('label')) {
      this.setAttribute('aria-label', this.label ?? '');
    }

    // Set the active tab
    if (changedProperties.has('tab')) {
      this.setActiveTab(this.tab);
    }

    // Set orientation
    if (changedProperties.has('placement')) {
      const orientation = ['top', 'bottom'].includes(this.placement) ? 'horizontal' : 'vertical';
      this.setAttribute('aria-orientation', orientation);
    }
  }

  /** Gets an array of tabs slotted into the tab list. */
  private getTabs(options?: Partial<GetTabsOptions>) {
    const tabs = this.tabSlot.assignedElements({ flatten: true }) as IchabodTab[];

    if (options?.includeDisabled) {
      return tabs.filter(tab => tab.localName === 'ichabod-tab');
    } else {
      return tabs.filter(tab => tab.localName === 'ichabod-tab' && !tab.disabled);
    }
  }

  private getPanels() {
    const panels = this.panelSlot.assignedElements({ flatten: true }) as IchabodTabPanel[];
    return panels.filter(panel => panel.localName === 'ichabod-tab-panel');
  }

  private handleTabsClick(event: MouseEvent) {
    const target = event.target as HTMLElement;
    const tab = target.closest<IchabodTab>('ichabod-tab');

    if (tab?.panel && !tab.disabled) {
      this.tab = tab.panel || '';
    }
  }

  private handleTabsKeyDown(event: KeyboardEvent) {
    const tabs = this.getTabs();
    const activeTab = tabs.find(tab => tab.panel === this.tab);
    const activeTabIndex = activeTab ? tabs.indexOf(activeTab) : 0;
    const isRtl = this.localize.dir() === 'rtl';
    const isVertical = ['start', 'end'].includes(this.placement);
    let targetTab: IchabodTab | undefined;

    // Previous tab
    if (
      (isVertical && event.key === 'ArrowUp') ||
      (!isVertical && event.key === (isRtl ? 'ArrowRight' : 'ArrowLeft'))
    ) {
      const prevIndex = activeTabIndex === 0 ? tabs.length - 1 : activeTabIndex - 1;
      targetTab = tabs[prevIndex];
    }

    // Next tab
    if (
      (isVertical && event.key === 'ArrowDown') ||
      (!isVertical && event.key === (isRtl ? 'ArrowLeft' : 'ArrowRight'))
    ) {
      const nextIndex = activeTabIndex === tabs.length - 1 ? 0 : activeTabIndex + 1;
      targetTab = tabs[nextIndex];
    }

    // Home + end
    if (event.key === 'Home' || event.key === 'End') {
      targetTab = event.key === 'Home' ? tabs[0] : tabs.slice(-1)[0];
    }

    // Prevent space from scrolling the page
    if (event.key === ' ') {
      event.preventDefault();
    }

    // Update the roving tab index and move focus to the target tab
    if (targetTab) {
      event.preventDefault();
      event.stopPropagation();
      this.tab = targetTab.panel || '';
      targetTab.focus();
    }
  }

  private handleSlotChange() {
    const tabs = this.getTabs();
    const panels = this.getPanels();

    // Ensure tabs and panels have IDs
    tabs.forEach(tab => (tab.id = tab.id || createId('ichabod-tab-')));
    panels.forEach(panel => (panel.id = panel.id || createId('ichabod-tab-panel-')));

    // Link tabs and panels
    tabs.forEach(tab => {
      const name = tab.panel;
      if (!name) return;

      const panel = panels.find(p => p.name === name);
      if (!panel) return;

      tab.setAttribute('aria-controls', panel.id);
      panel.setAttribute('aria-describedby', tab.id);
    });

    this.resetRovingTabIndex();
  }

  /** Sets the active tab + panel. */
  private setActiveTab(name: string | undefined) {
    const tabs = this.getTabs({ includeDisabled: true });
    const panels = this.getPanels();

    if (!name) return;

    this.tab = name;

    // Update the tab
    for (const tab of tabs) {
      tab.active = tab.panel === name && !tab.disabled;
    }

    // Show the active panel
    for (const panel of panels) {
      const linkedTab = tabs.find(tab => tab.panel === panel.name);

      if (panel.name === name && linkedTab && !linkedTab.disabled) {
        panel.visible = true;
        this.dispatchEvent(new IchabodTabShownEvent({ tab: linkedTab, panel }));
      } else if (linkedTab && panel.visible) {
        panel.visible = false;
        this.dispatchEvent(new IchabodTabHiddenEvent({ tab: linkedTab, panel }));
      }
    }
  }

  /** @internal Makes only the active tab tabbable. If no tab is active, the first non-disabled tab will be tabbable. */
  public resetRovingTabIndex() {
    const tabs = this.getTabs();
    const activeTab = tabs.find(tab => tab.active);
    const targetTab = activeTab || tabs[0];

    if (targetTab) {
      this.setActiveTab(targetTab.panel);
    }
  }

  render() {
    return html`
      <ichabod-scroller
        id="tabs"
        part="tabs"
        exportparts="content:tabs-content"
        role="tablist"
        @click=${this.handleTabsClick}
        @keydown=${this.handleTabsKeyDown}
      >
        <slot name="tab" @slotchange=${this.handleSlotChange}></slot>
      </ichabod-scroller>

      <div id="panels" part="panels">
        <slot @slotchange=${this.handleSlotChange}></slot>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'ichabod-tab-list': IchabodTabList;
  }
}
