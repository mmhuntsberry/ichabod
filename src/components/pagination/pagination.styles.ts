import { css } from 'lit';

export default css`
  :host {
    display: inline-flex;
  }

  ul {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: start;
    margin: 0;
    padding: 0;
    gap: 0.25em;
    list-style: none;
  }

  li {
    display: flex;
  }

  [part~='button'] {
    display: flex;
    align-items: center;
    justify-content: center;
    min-width: 2.25em;
    min-height: 2.25em;
    border-radius: var(--ichabod-border-radius-md);
    color: var(--ichabod-text-body);
    font: inherit;
    line-height: 1;
    font-family: inherit;
    font-variant-numeric: tabular-nums;
    text-align: center;
    text-decoration: none;
    cursor: pointer;
    transition:
      100ms color ease,
      100ms border-color ease,
      100ms background-color ease,
      100ms translate ease;

    user-select: none;
    -webkit-user-select: none;

    &:active:not(.disabled, .current) {
      translate: 0 var(--ichabod-button-active-offset);
    }

    &:focus-visible {
      outline: var(--ichabod-focus-ring);
      outline-offset: var(--ichabod-focus-offset);
    }

    /* Current page */
    &.current:not(.disabled) {
      font-weight: var(--ichabod-font-weight-semibold);
      cursor: default;
    }

    /* Disabled buttons */
    &.disabled {
      box-shadow: none;
      cursor: not-allowed;
      opacity: 0.5;
    }
  }

  /* Normal */
  :host([appearance='normal']) [part~='button'] {
    border: var(--ichabod-border-style) var(--ichabod-border-width) var(--ichabod-neutral-stroke-softer);
    background-color: var(--ichabod-paper-color);

    @media (hover: hover) {
      &:hover:not(.disabled, .current) {
        border-color: color-mix(in oklab, var(--ichabod-neutral-stroke-softer), var(--ichabod-strident) 5%);
        background-color: var(--ichabod-neutral-fill-softer);
      }
    }

    &.current:not(.disabled) {
      border-color: var(--ichabod-primary-fill-mid);
      background-color: var(--ichabod-primary-fill-mid);
      color: var(--ichabod-primary-text-on-mid);
    }
  }

  /* Filled */
  :host([appearance='filled']) [part~='button'] {
    border: none;
    background-color: var(--ichabod-neutral-fill-softer);

    @media (hover: hover) {
      &:hover:not(.disabled, .current) {
        background-color: var(--ichabod-neutral-fill-soft);
      }
    }

    &.current:not(.disabled) {
      background-color: var(--ichabod-primary-fill-mid);
      color: var(--ichabod-primary-text-on-mid);
    }
  }

  /* Unstyled */
  :host([appearance='unstyled']) [part~='button'] {
    border: none;
    background-color: transparent;

    &.current:not(.disabled) {
      background-color: var(--ichabod-primary-fill-mid);
      color: var(--ichabod-primary-text-on-mid);
    }
  }

  /* Icons */
  ichabod-icon,
  ::slotted(ichabod-icon) {
    font-size: 1.25em;
  }

  /* Disabled */
  :host(:state(disabled)) {
    cursor: not-allowed;
    opacity: 0.5;
  }

  /* Compact format */
  :host([format='compact']) #list {
    display: flex;
    align-items: center;
  }

  #range {
    margin-inline: 0.5em;
    font-variant-numeric: tabular-nums;
  }
`;
