import { css } from 'lit';

export default css`
  :host {
    --size: 7rem;
    --thumb-size: 2.5rem;

    display: flex;
    position: relative;
    align-items: center;
    justify-content: center;
    aspect-ratio: 1;
    width: var(--size);
    height: var(--size);
    border-radius: var(--ichabod-border-radius-circle);
    background: var(--ichabod-neutral-fill-softer);
    box-shadow: var(--ichabod-inset-shadow-soft);
    cursor: grab;
    touch-action: none;
  }

  :host(:active) {
    cursor: grabbing;
  }

  :host(:state(disabled)) {
    cursor: not-allowed;
    opacity: 0.5;
  }

  :host(:focus) {
    outline: none;
  }

  :host(:focus-visible) {
    outline: var(--ichabod-focus-ring);
    outline-offset: var(--ichabod-focus-offset);
  }

  #thumb {
    display: flex;
    position: absolute;
    align-items: center;
    justify-content: center;
    width: var(--thumb-size);
    height: var(--thumb-size);
    border-radius: var(--ichabod-border-radius-circle);
    background-color: var(--ichabod-neutral-fill-mid);
    color: var(--ichabod-neutral-text-on-mid);
    transition: transform 75ms ease-out;
    will-change: transform;

    ::slotted(ichabod-icon) {
      font-size: 1.5rem;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    #thumb {
      transition: none;
    }
  }
`;
