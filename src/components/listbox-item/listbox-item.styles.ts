import { css } from 'lit';

export default css`
  :host {
    display: block;
    padding: 0.5em 0.9375em;
    /* Use a border instead of gap to prevent dead zones when clicking in the listbox */
    border-bottom: var(--ichabod-border-width) var(--ichabod-border-style) var(--ichabod-paper-color);
    border-radius: var(--ichabod-border-radius-sm);
    background-color: var(--ichabod-paper-color);
    color: var(--ichabod-text-body);
    cursor: pointer;
    user-select: none;
    -webkit-user-select: none;
  }

  :host(:last-of-type) {
    border-bottom: none;
  }

  :host(:focus) {
    outline: none;
  }

  /* All selected items when listbox is focused - using the listbox-focused state */
  :host(:state(controller-focused):state(selected)) {
    background-color: var(--ichabod-primary-fill-soft);
    color: var(--ichabod-primary-text-on-soft);
  }

  /* All selected items when listbox is not focused */
  :host(:state(selected):not(:state(controller-focused))) {
    background-color: var(--ichabod-neutral-fill-soft);
    color: var(--ichabod-neutral-text-on-soft);
  }

  /* Show the current active item for keyboard users when the listbox is focused and the item isn't selected */
  :host([aria-current='true']:state(controller-focused):not(:state(selected), :state(controller-readonly))) {
    background-color: var(--ichabod-neutral-fill-softer);
    color: var(--ichabod-neutral-text-on-soft);
  }

  /* Hover state */
  @media (hover: hover) {
    :host(:not(:state(selected), :state(controller-disabled), :state(controller-readonly)):hover) {
      background-color: var(--ichabod-neutral-fill-softer);
      color: var(--ichabod-neutral-text-on-soft);
    }
  }

  /* Readonly state */
  :host(:state(controller-readonly)) {
    cursor: default;
  }

  /* Disabled state */
  :host(:state(disabled)) {
    cursor: not-allowed;
    opacity: 0.5;
  }
`;
