import { css } from 'lit';

export default css`
  :host {
    display: flex;
    position: relative;
    flex-direction: column;
    width: 100%;
    max-height: 25rem;
    overflow-y: auto;
    gap: 0;
    border: var(--ichabod-border-style) var(--ichabod-border-width) var(--ichabod-neutral-stroke-softer);
    border-radius: var(--ichabod-border-radius-md);
    background-color: var(--ichabod-paper-color);
    box-shadow: var(--ichabod-shadow-softer);
    scrollbar-color: var(--ichabod-neutral-fill-mid) transparent;
    scrollbar-width: thin;
    -webkit-overflow-scrolling: touch;
  }

  ichabod-spinner {
    margin-inline: auto;
    margin-block: 1rem;
  }

  ::slotted(*:focus) {
    outline: none;
  }

  ::slotted(*:focus-visible) {
    outline: var(--ichabod-focus-ring);
    outline-offset: calc(-1 * var(--ichabod-focus-width));
  }
`;
