import { css } from 'lit';

export default css`
  :host {
    --accent-line-width: 0.33em;

    display: flex;
    position: relative;
    flex-wrap: nowrap;
    width: 100%;
    padding-inline-start: calc(1.5em + var(--accent-line-width));
    border: var(--ichabod-border-style) var(--ichabod-border-width) var(--ichabod-neutral-stroke-soft);
    border-radius: var(--ichabod-border-radius-md);
    background-color: var(--ichabod-paper-color);
    box-shadow: var(--ichabod-shadow-loud);
    color: var(--ichabod-text-body);
    line-height: 1.25;
    cursor: default;
    pointer-events: all;
    user-select: none;
  }

  :host([variant='neutral']) {
    --accent-color: var(--ichabod-neutral-fill-mid);
  }

  :host([variant='primary']) {
    --accent-color: var(--ichabod-primary-fill-mid);
  }

  :host([variant='constructive']) {
    --accent-color: var(--ichabod-constructive-fill-mid);
  }

  :host([variant='destructive']) {
    --accent-color: var(--ichabod-destructive-fill-mid);
  }

  /** Accent line */
  :host::after {
    position: absolute;
    --inset: var(--accent-line-width);
    top: var(--inset);
    bottom: var(--inset);
    left: var(--accent-line-width);
    width: var(--accent-line-width);
    border-radius: var(--ichabod-border-radius-pill);
    background-color: var(--accent-color);
    content: '';
  }

  &:has(#close-button) {
    padding-inline-end: 0;
  }

  #icon {
    display: flex;
    flex: 0 0 auto;
    align-items: center;
    justify-content: center;
    margin-inline-end: 1em;
    color: var(--accent-color);

    ::slotted(ichabod-icon) {
      font-size: 2em;
      stroke-width: 1.25px;
    }
  }

  #content {
    flex: 1 1 auto;
    padding-block: 1.5em;

    &:last-child {
      padding-inline-end: 1em;
    }
  }

  #close-button {
    display: flex;
    appearance: none;
    align-items: center;
    align-self: stretch;
    justify-content: center;
    margin: 0;
    padding: 0;
    padding-inline: 1.25em;
    border: none;
    background: none;
    color: inherit;
    font: inherit;
    cursor: pointer;

    &:active {
      translate: 0 var(--ichabod-button-active-offset);
    }

    &:focus {
      outline: none;
    }

    &:focus-visible {
      outline: var(--ichabod-focus-ring);
      outline-offset: var(--ichabod-focus-offset);
    }

    ichabod-progress {
      --diameter: 2.25em;
      --track-size: 0.125em;
      --indicator-color: var(--accent-color);
      font-size: inherit;
    }

    ichabod-icon {
      font-size: 1.25em;
    }
  }
`;
