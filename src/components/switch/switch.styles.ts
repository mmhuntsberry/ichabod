import { css } from 'lit';

export default css`
  :host {
    display: inline-flex;
  }

  /* The switch's label */
  label {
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

  :host(:state(disabled)) label {
    cursor: not-allowed;
  }

  #visual-box {
    --height: 1.5em;
    --width: calc(var(--height) * 2);
    --thumb-size: calc(var(--height) - 0.25em);
    --thumb-padding: calc((var(--height) - var(--thumb-size)) / 2);
    display: flex;
    position: relative;
    align-items: center;
    width: var(--width);
    height: var(--height);
    border-radius: var(--ichabod-border-radius-pill);
    background-color: var(--ichabod-neutral-fill-soft);
    transition:
      100ms background-color ease,
      100ms border-color ease;

    &.checked {
      border-color: transparent;
      background-color: var(--ichabod-primary-fill-mid);
    }

    &:has(:focus-visible) {
      outline: var(--ichabod-border-style) calc(var(--ichabod-border-width) + 1px) var(--ichabod-focus-color);
      outline-offset: var(--ichabod-border-width);
    }

    /* Thumb */
    #thumb {
      position: absolute;
      top: calc(50% - (var(--thumb-size) / 2));
      width: var(--thumb-size);
      height: var(--thumb-size);
      border-radius: var(--ichabod-border-radius-pill);
      background-color: var(--ichabod-primary-text-on-mid); /* always white, same as checkbox icons */
      transition:
        100ms width ease,
        100ms left ease,
        100ms right ease;

      &:dir(ltr) {
        left: var(--thumb-padding);
      }

      &:dir(rtl) {
        right: var(--thumb-padding);
      }
    }

    &.checked #thumb {
      &:dir(ltr) {
        left: calc(100% - var(--thumb-size) - var(--thumb-padding));
      }

      &:dir(rtl) {
        right: calc(100% - var(--thumb-size) - var(--thumb-padding));
      }
    }

    /* Stretch the thumb when active */
    &:active:not(.disabled) #thumb {
      width: calc(var(--thumb-size) * 1.25);
    }

    &.checked:not(.disabled):active #thumb {
      &:dir(ltr) {
        left: calc(100% - calc(var(--thumb-size) * 1.25) - var(--thumb-padding));
      }

      &:dir(rtl) {
        right: calc(100% - calc(var(--thumb-size) * 1.25) - var(--thumb-padding));
      }
    }

    /* Inner labels */
    #on-label,
    #off-label {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 50%;
      overflow: hidden;
      font-weight: var(--ichabod-font-weight-semibold);
      font-size: 0.625em;
      text-transform: uppercase;
      white-space: nowrap;
      transition:
        100ms opacity ease,
        100ms translate ease;

      ::slotted(ichabod-icon) {
        font-size: 1.75em;
      }
    }

    #on-label {
      margin-inline-start: calc(var(--thumb-padding) * 2);
      color: var(--ichabod-primary-text-on-mid);
    }

    #off-label {
      margin-inline-end: calc(var(--thumb-padding) * 2);
      color: var(--ichabod-primary-text-on-soft);
    }

    &:not(.checked) #on-label {
      opacity: 0;

      &:dir(ltr) {
        translate: 50%;
      }

      &:dir(rtl) {
        translate: -50%;
      }
    }

    &.checked #off-label {
      opacity: 0;

      &:dir(ltr) {
        translate: -50%;
      }

      &:dir(rtl) {
        translate: 50%;
      }
    }

    /* The actual checkbox control */
    #switch {
      appearance: none;
      z-index: 1000;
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
