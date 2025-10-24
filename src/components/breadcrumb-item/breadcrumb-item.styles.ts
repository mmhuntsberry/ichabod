import { css } from 'lit';

export default css`
  :host {
    display: inline-flex;
    flex: 0 0 auto;
    align-items: center;
    gap: var(--item-spacing);
  }

  #label {
    display: inline-flex;
    align-items: center;
    gap: calc(var(--item-spacing) / 2);
    color: var(--ichabod-primary-text-colorful);
    font-weight: var(--ichabod-font-weight-semibold);
    font-size: 0.9375em;
    text-decoration: inherit;

    &:focus {
      outline: none;
    }

    &:focus-visible {
      outline: var(--ichabod-focus-ring);
      outline-offset: var(--ichabod-focus-offset);
    }

    ::slotted(ichabod-icon) {
      font-size: 1.25em;
    }
  }

  :host([current]) #label {
    color: var(--ichabod-text-muted);
  }

  #separator {
    display: flex;
    align-items: center;
    color: var(--ichabod-text-muted);
    text-align: center;
    user-select: none;
    -webkit-user-select: none;

    /* Slotted text such as a slash will look condensed, so this makes sure there's decent spacing out of the box */
    ::slotted(*) {
      min-width: 1em;
    }

    /* Default separators and slotted custom separators should be 1.25em */
    ichabod-icon,
    ::slotted(ichabod-icon) {
      font-size: 1.25em !important;
    }

    /* Flip separator icons when RTL */
    &:dir(rtl) ichabod-icon,
    &:dir(rtl) ::slotted(ichabod-icon) {
      transform: rotateY(180deg);
    }
  }

  /* Hide the last separator */
  :host(:last-of-type) #separator {
    display: none;
  }
`;
