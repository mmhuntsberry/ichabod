import type { CSSResultGroup } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import hostStyles from '../../styles/host.styles.js';
import { Localize } from '../../utilities/localize.js';
import { IchabodElement } from '../../utilities/ichabod-element.js';
import styles from './bytes.styles.js';

/**
 * <ichabod-bytes>
 *
 * @summary Formats an arbitrary number of bytes or bits into a human-readable size.
 * @documentation https://ichabodui.org/docs/components/bytes
 * @status stable
 * @since 1.0
 */
@customElement('ichabod-bytes')
export class IchabodBytes extends IchabodElement {
  static styles: CSSResultGroup = [hostStyles, styles];

  private localize = new Localize(this);

  /** The number of bytes to format. */
  @property({ type: Number }) value = 0;

  /** The unit to display. */
  @property() unit: 'byte' | 'bit' = 'byte';

  /** How to display the bytes, e.g. "100 bytes", "100 b", or "100b". */
  @property() display: 'long' | 'short' | 'narrow' = 'narrow';

  render() {
    if (isNaN(this.value)) {
      return '';
    }

    const byteUnits = ['', 'kilo', 'mega', 'giga', 'tera', 'peta'];
    const bitUnits = ['', 'kilo', 'mega', 'giga', 'tera'];
    const prefix = this.unit === 'byte' ? byteUnits : bitUnits;
    const index = Math.max(0, Math.min(Math.floor(Math.log10(this.value) / 3), prefix.length - 1));
    const unit = prefix[index] + this.unit;
    const unitDisplay = this.display;
    const value = parseFloat((this.value / Math.pow(1000, index)).toPrecision(3));

    return this.localize.number(value, { style: 'unit', unit, unitDisplay });
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'ichabod-bytes': IchabodBytes;
  }
}
