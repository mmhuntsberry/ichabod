import type { CSSResultGroup } from 'lit';
import { html } from 'lit';
import { customElement } from 'lit/decorators.js';
import hostStyles from '../../styles/host.styles.js';
import { Localize } from '../../utilities/localize.js';
import { IchabodElement } from '../../utilities/ichabod-element.js';
import styles from './breadcrumb.styles.js';

/**
 * <ichabod-breadcrumb>
 *
 * @summary Offers a trail of links that correspond to an app or website's hierarchy, making navigation more predictable
 *  for users.
 * @documentation https://ichabodui.org/docs/components/breadcrumb
 * @status stable
 * @since 1.0
 *
 * @slot - The default slot containing one or more breadcrumb items.
 *
 * @cssproperty [--item-spacing=0.5em] - The amount of spacing to use between breadcrumb items.
 */
@customElement('ichabod-breadcrumb')
export class IchabodBreadcrumb extends IchabodElement {
  static styles: CSSResultGroup = [hostStyles, styles];

  private localize = new Localize(this);

  firstUpdated() {
    this.setAttribute('role', 'list');
    this.setAttribute('aria-label', this.localize.term('breadcrumbs'));
  }

  render() {
    return html`<slot></slot>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'ichabod-breadcrumb': IchabodBreadcrumb;
  }
}
