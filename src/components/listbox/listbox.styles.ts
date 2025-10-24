import { css } from 'lit';

export default css`
  #listbox {
    display: flex;
    flex-direction: column;
    height: 12.125em;
    padding: 0.25em 0;
    padding: 0.25em;
    overflow: auto;
    border: var(--ichabod-border-style) var(--ichabod-border-width) var(--ichabod-neutral-stroke-soft);
    border-radius: var(--ichabod-border-radius-md);
    background-color: var(--ichabod-paper-color);
    scrollbar-color: var(--ichabod-neutral-fill-mid) transparent;
    scrollbar-width: thin;
  }

  /* Focus state for the listbox */
  :host(:state(focused)) #listbox {
    outline: var(--ichabod-border-style) calc(var(--ichabod-border-width) + 1px) var(--ichabod-focus-color);
    outline-offset: calc(-1 * var(--ichabod-border-width));
  }

  :host(:state(disabled)),
  :host(:state(disabled)) ::slotted(ichabod-listbox-item) {
    cursor: not-allowed;
    opacity: 0.5;
  }

  .readonly ::slotted(ichabod-listbox-item) {
    cursor: default;
  }
`;
