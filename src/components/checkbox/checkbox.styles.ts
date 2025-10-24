import { css } from 'lit';

export default css`
  :host {
    display: inline-flex;
  }

  /* The checkbox's label */
  #label {
    display: inline-flex;
    align-items: center;
    gap: 0.5em;
    cursor: pointer;

    &:has(.xs) {
      font-size: var(--ichabod-form-control-font-size-xs);
    }

    &:has(.sm) {
      font-size: var(--ichabod-form-control-font-size-sm);
    }

    &:has(.md) {
      font-size: var(--ichabod-form-control-font-size-md);
    }

    &:has(.lg) {
      font-size: var(--ichabod-form-control-font-size-lg);
    }

    &:has(.xl) {
      font-size: var(--ichabod-form-control-font-size-xl);
    }
  }

  :host(:state(disabled)) #label {
    cursor: not-allowed;
  }

  #visual-box {
    display: flex;
    position: relative;
    width: 1.125em;
    height: 1.125em;
    border-radius: var(--ichabod-border-radius-sm);
    transition:
      100ms background-color ease,
      100ms border-color ease;

    &:has(:focus-visible) {
      outline: var(--ichabod-border-style) calc(var(--ichabod-border-width) + 1px) var(--ichabod-focus-color);
      outline-offset: var(--ichabod-border-width);
    }

    /* Normal */
    &.normal {
      border: var(--ichabod-border-style) var(--ichabod-border-width) var(--ichabod-neutral-stroke-soft);
      background-color: var(--ichabod-paper-color);
      color: var(--ichabod-primary-text-on-mid);

      &.checked,
      &.indeterminate {
        border-color: var(--ichabod-primary-fill-mid);
        background-color: var(--ichabod-primary-fill-mid);
      }
    }

    /* Filled */
    &.filled {
      border: var(--ichabod-border-style) var(--ichabod-border-width) var(--ichabod-neutral-fill-soft);
      background-color: var(--ichabod-neutral-fill-soft);
      color: var(--ichabod-primary-text-on-mid);

      &.checked,
      &.indeterminate {
        border-color: var(--ichabod-primary-fill-mid);
        background-color: var(--ichabod-primary-fill-mid);
      }
    }

    /* Check + indeterminate icons */
    #check-icon,
    #indeterminate-icon {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      scale: 0;
      font-size: 1.25em;
      opacity: 0;
      stroke-width: 0.125em;
      transition:
        100ms opacity ease,
        100ms scale ease;
      will-change: opacity; /* prevents the icon from shifting slightly in Safari when checked */
    }

    /* Fix check alignment */
    #check-icon {
      margin-inline: -0.5px;
    }

    &.checked:not(.indeterminate) #check-icon,
    &.indeterminate #indeterminate-icon {
      scale: 1;
      opacity: 1;
    }

    /* The actual checkbox control */
    #checkbox {
      appearance: none;
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      margin: 0;
      padding: 0;
      border: none;
      background: none;
      cursor: inherit;

      &:focus {
        outline: none;
      }
    }
  }

  :host(:state(disabled)) {
    cursor: not-allowed;
    opacity: 0.5;
  }
`;
